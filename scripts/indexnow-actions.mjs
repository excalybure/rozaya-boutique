import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { run } from "./indexnow.mjs";

const ref = "refs/heads/indexnow-state";

export function selectMode({ GITHUB_EVENT_NAME: event, MODE, ENABLED }) {
  if (event === "schedule" && ENABLED === "true") return "send";
  if (event === "workflow_dispatch" && ["preview", "baseline"].includes(MODE))
    return MODE;
  throw new Error("IndexNow run not enabled");
}

export async function sync(mode, cwd, request = fetch) {
  function git(args, input) {
    return execFileSync("git", args, {
      cwd,
      input,
      encoding: "utf8",
      maxBuffer: 16 * 1024 * 1024,
    }).trim();
  }

  const exists = git(["ls-remote", "origin", ref]);
  if (exists && mode === "baseline") throw new Error("Baseline already exists");
  if (!exists && mode === "send") throw new Error("Missing remote baseline");

  const path = await mkdtemp(`${cwd}/.indexnow-run-`);
  const dir = pathToFileURL(path + "/");
  const file = new URL("catalog.json", dir);
  try {
    let parent;
    if (exists) {
      git(["fetch", "--quiet", "--no-tags", "origin", ref]);
      parent = git(["rev-parse", "FETCH_HEAD"]);
      if (git(["ls-tree", "--name-only", parent]) !== "catalog.json")
        throw new Error("Unexpected state branch contents");
      await writeFile(file, git(["show", `${parent}:catalog.json`]));
    }
    const result = await run(mode, dir, request);
    if (mode === "preview" || result.submitted === 0) return result;

    // Build a snapshot-only tree without checking out state or touching the index.
    const blob = git(["hash-object", "-w", "--stdin"], await readFile(file));
    const tree = git(["mktree"], `100644 blob ${blob}\tcatalog.json\n`);
    const commit = git([
      "-c",
      "user.name=github-actions[bot]",
      "-c",
      "user.email=41898282+github-actions[bot]@users.noreply.github.com",
      "commit-tree",
      tree,
      ...(parent ? ["-p", parent] : []),
      "-m",
      "Update IndexNow catalog",
    ]);
    git([
      "push",
      "--quiet",
      `--force-with-lease=${ref}:${parent ?? ""}`,
      "origin",
      `${commit}:${ref}`,
    ]);
    return result;
  } finally {
    await rm(path, { recursive: true, force: true });
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const result = await sync(selectMode(process.env), process.cwd());
  console.log(JSON.stringify(result));
}
