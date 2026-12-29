import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { SaxesParser } from "saxes";
import { CANONICAL_ORIGIN as origin } from "../lib/seo.ts";

const state = new URL("../.indexnow/", import.meta.url);
const keyLocation = `${origin}/indexnow.txt`;

function validate(url, stamp) {
  const parsed = new URL(url);
  if (url !== origin + parsed.pathname || !Number.isFinite(Date.parse(stamp))) {
    throw new Error("Invalid catalog URL or lastmod");
  }
}

export function catalog(xml) {
  const pages = new Map();
  const parser = new SaxesParser();
  let entry, text;
  parser.on("doctype", () => {
    throw new Error("Unexpected doctype");
  });
  parser.on("opentag", ({ name }) => {
    if (name === "url") entry = {};
    text = "";
  });
  parser.on("text", (value) => {
    text += value;
  });
  parser.on("closetag", ({ name }) => {
    if (name === "loc" || name === "lastmod") entry[name] = text.trim();
    if (name !== "url") return;
    const { loc, lastmod } = entry;
    validate(loc, lastmod);
    // /, /about and /search get request-time timestamps, not content dates.
    if (!/^\/(product|search)\/[^/]+$/.test(new URL(loc).pathname)) return;
    if (pages.has(loc)) throw new Error("Duplicate catalog URL");
    pages.set(loc, lastmod);
  });
  parser.write(xml).close();
  for (const path of ["product", "search"]) {
    if (
      ![...pages.keys()].some((url) => url.startsWith(`${origin}/${path}/`))
    ) {
      throw new Error(`Missing ${path} URLs`);
    }
  }
  return pages;
}

async function getText(request, url) {
  const response = await request(url, {
    redirect: "error",
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error(`GET ${url}: ${response.status}`);
  return response.text();
}

export async function run(mode, dir = state, request = fetch) {
  if (!["preview", "baseline", "send"].includes(mode))
    throw new Error("Unknown mode");
  const file = new URL("catalog.json", dir);
  const current = catalog(await getText(request, `${origin}/sitemap.xml`));
  const snapshot = JSON.stringify(Object.fromEntries(current));
  if (mode === "baseline") {
    await mkdir(dir, { recursive: true });
    await writeFile(file, snapshot, { flag: "wx" });
    return { baseline: current.size };
  }
  let previous;
  try {
    previous = new Map(
      Object.entries(JSON.parse(await readFile(file, "utf8"))),
    );
  } catch (error) {
    if (error.code === "ENOENT" && mode === "preview")
      return { wouldBaseline: current.size };
    throw error;
  }
  if (!previous.size) throw new Error("Empty baseline");
  for (const [url, stamp] of previous) validate(url, stamp);
  const removed = [...previous.keys()].filter((url) => !current.has(url));
  const changed = [...current.keys()].filter(
    (url) => current.get(url) !== previous.get(url),
  );
  const urlList = [...changed, ...removed];
  if (mode === "preview") return { changed, removed };
  if (!urlList.length) return { submitted: 0 };
  if (
    removed.length > Math.max(1, previous.size * 0.1) ||
    urlList.length > 10000
  ) {
    throw new Error(
      "Unexpected catalog churn; review preview before continuing",
    );
  }
  const key = (
    await readFile(new URL("../public/indexnow.txt", import.meta.url), "utf8")
  ).trim();
  if (
    !/^[a-zA-Z0-9-]{8,128}$/.test(key) ||
    (await getText(request, keyLocation)).trim() !== key
  ) {
    throw new Error("IndexNow ownership file not verified");
  }
  const { status } = await request("https://api.indexnow.org/indexnow", {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(30000),
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(origin).host,
      key,
      keyLocation,
      urlList,
    }),
  });
  if (status !== 200 && status !== 202)
    throw new Error(`IndexNow HTTP ${status}; baseline retained`);
  const next = new URL("next.json", dir);
  await writeFile(next, snapshot);
  await rename(next, file);
  return { submitted: urlList.length, status };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    console.log(await run(process.argv[2] ?? "preview"));
  } catch (error) {
    console.error("IndexNow:", error.message);
    process.exitCode = 1;
  }
}
