import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { parseEnv } from "node:util";
import { offerCatalogConfig, offerOrigin } from "../lib/offers/config.ts";
import { OfferStore, OfferError } from "../lib/offers/store.ts";
import { localCatalog, fixtures } from "../lib/offers/catalog.ts";

const dir = ".offers-local";
const [cmd, ref, round, cents, ...extras] = process.argv.slice(2);
const origin = offerOrigin();
function usage() {
  throw new OfferError(
    `Usage: node scripts/offers.mjs init | list [overdue] | inspect REF | inbox REF | accept REF ROUND | counter REF ROUND CENTS | decline REF ROUND | retry | simulate-paid REF | simulate-sold REF`,
  );
}
async function run() {
  if (!origin)
    throw new OfferError(
      "Set OFFERS_LOCAL_ORIGIN to http://localhost:PORT for local development.",
    );
  if (cmd === "init" && !ref) {
    mkdirSync(dir, { mode: 0o700, recursive: true });
    const save = (name, value) =>
      writeFileSync(`${dir}/${name}`, value, { mode: 0o600, flag: "wx" });
    save("recorder.key", randomBytes(32));
    save("fixtures.json", JSON.stringify(fixtures, null, 2));
    save("floors.json", "{}");
    console.log("Created local fixtures and recorder key.");
    return;
  }
  // Next loads .env.local automatically; the standalone CLI only needs its public domain.
  const domain =
    process.env.SHOPIFY_STORE_DOMAIN ??
    (existsSync(".env.local")
      ? parseEnv(readFileSync(".env.local", "utf8")).SHOPIFY_STORE_DOMAIN
      : undefined);
  const catalog = localCatalog(dir, offerCatalogConfig(domain));
  const store = new OfferStore(
    `${dir}/offers.sqlite`,
    readFileSync(`${dir}/recorder.key`),
    catalog,
  );
  try {
    if (cmd === "list" && (!ref || ref === "overdue") && !round) {
      console.table(store.pending(!!ref));
      return;
    }
    if (cmd === "retry" && !ref) {
      console.log("Still queued:", store.deliver());
      return;
    }
    if (!ref || !/^[a-f0-9]{32}$/.test(ref) || extras.length) usage();
    if (cmd === "inspect" && !round) {
      const { email, checkout, ...details } = await store.inspect(ref);
      console.dir({ ...details, checkoutStarted: !!checkout }, { depth: 4 });
      return;
    }
    if (cmd === "inbox" && !round) {
      if (!process.stdout.isTTY)
        throw new OfferError(
          "Open the simulated mailbox in a private terminal only.",
        );
      for (const mail of store.inbox(ref)) {
        console.log(mail.subject, mail.text);
        if (mail.token) console.log(`${origin}/offers/private#${mail.token}`);
      }
      return;
    }
    if (["simulate-paid", "simulate-sold"].includes(cmd) && !round) {
      await store.simulateSale(ref, cmd === "simulate-sold");
      console.log("Recorded fixture sale.");
      return;
    }
    if (
      !["accept", "counter", "decline"].includes(cmd) ||
      !round ||
      !/^\d$/.test(round) ||
      (cmd === "counter" ? !cents || !/^\d+$/.test(cents) : cents !== undefined)
    )
      usage();
    await store.decide(
      ref,
      Number(round),
      cmd,
      cents ? Number(cents) : undefined,
    );
    console.log("Decision saved.");
    try {
      console.log("Mail still queued:", store.deliver());
    } catch {
      console.warn("Mailbox unavailable. Run the local retry command.");
    }
  } finally {
    store.close();
  }
}
run().catch((error) => {
  console.error(
    error instanceof OfferError
      ? error.message
      : "Local operation failed. Check initialization, catalog configuration and database access.",
  );
  process.exitCode = 1;
});
