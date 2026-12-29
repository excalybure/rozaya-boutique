import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from "node:crypto";
import { DatabaseSync } from "node:sqlite";

const day = 86_400_000;
const nonce = () => randomBytes(32).toString("base64url");
const digest = (text: string) =>
  createHash("sha256").update(text).digest("hex");
const usd = (cents: number) => `$${(cents / 100).toFixed(2)}`;
const positive = (value: number) => Number.isSafeInteger(value) && value > 0;

export type Variant = {
  id: string;
  title: string;
  available: boolean;
  currency: string;
  price: number;
  floor?: number;
};
export type Catalog = (id: string) => Promise<Variant | null>;
export type Submission = {
  variantId: string;
  email: string;
  amountCents: number;
  currency: "USD";
};
type Status =
  | "pending"
  | "quoted"
  | "declined"
  | "expired"
  | "unavailable"
  | "paid";
type Offer = {
  ref: string;
  variant: string;
  title: string;
  email: string;
  price: number;
  currency: "USD";
  amount: number;
  created: number;
  updated: number;
  status: Status;
  counters: number;
  quote: number | null;
  expires: number | null;
  checkout: string | null;
};
export type Mail = {
  to: string;
  subject: string;
  text: string;
  token?: string;
};
type Envelope = { id: number; ref: string; body: Uint8Array; sent: number };

export class OfferError extends Error {
  status: number;
  constructor(message: string, status = 409) {
    super(message);
    this.status = status;
  }
}

// Local only. No async work inside a SQLite transaction. Re-read the offer after
// every catalog lookup: another operator may have acted during the network call.
export class OfferStore {
  private db: DatabaseSync;
  private key: Buffer;
  private catalog: Catalog;
  private clock: () => number;
  constructor(path: string, key: Buffer, catalog: Catalog, clock = Date.now) {
    if (key.length !== 32) throw new Error("Invalid recorder key");
    this.key = key;
    this.catalog = catalog;
    this.clock = clock;
    this.db = new DatabaseSync(path);
    this.db.exec(`PRAGMA busy_timeout=5000;
      CREATE TABLE IF NOT EXISTS offers (
        ref TEXT PRIMARY KEY, variant TEXT NOT NULL, title TEXT NOT NULL, email TEXT NOT NULL,
        price INTEGER NOT NULL, currency TEXT NOT NULL, amount INTEGER NOT NULL,
        created INTEGER NOT NULL, updated INTEGER NOT NULL, status TEXT NOT NULL,
        counters INTEGER NOT NULL DEFAULT 0, quote INTEGER, expires INTEGER,
        token TEXT UNIQUE, checkout TEXT UNIQUE, request TEXT UNIQUE NOT NULL, fingerprint TEXT NOT NULL
      );
      CREATE UNIQUE INDEX IF NOT EXISTS active ON offers(variant) WHERE status='quoted';
      CREATE TABLE IF NOT EXISTS history (ref TEXT, at INTEGER, action TEXT, cents INTEGER);
      CREATE TABLE IF NOT EXISTS mail (id INTEGER PRIMARY KEY, ref TEXT, body BLOB, sent INTEGER DEFAULT 0);
      CREATE TABLE IF NOT EXISTS attempts (bucket TEXT, at INTEGER);
      CREATE TABLE IF NOT EXISTS sold (variant TEXT PRIMARY KEY);`);
  }
  close() {
    this.db.close();
  }

  private atomic<T>(fn: (now: number) => T): T {
    this.db.exec("BEGIN IMMEDIATE");
    try {
      const now = this.clock();
      this.db
        .prepare(
          `UPDATE offers SET status='expired',updated=? WHERE status='quoted' AND expires<=?`,
        )
        .run(now, now);
      const result = fn(now);
      this.db.exec("COMMIT");
      return result;
    } catch (error) {
      this.db.exec("ROLLBACK");
      throw error;
    }
  }

  private record(
    ref: string,
    now: number,
    action: string,
    cents: number | null = null,
  ) {
    this.db
      .prepare("INSERT INTO history VALUES (?,?,?,?)")
      .run(ref, now, action, cents);
  }

  // Both queued mail and the local mailbox remain sealed at rest. The separate
  // recorder key stays in the operator's private directory, never in SQLite.
  private queue(ref: string, mail: Mail) {
    const iv = randomBytes(12);
    const cipher = createCipheriv("aes-256-gcm", this.key, iv);
    cipher.setAAD(Buffer.from(ref));
    const message = Buffer.concat([
      cipher.update(JSON.stringify(mail), "utf8"),
      cipher.final(),
    ]);
    this.db
      .prepare("INSERT INTO mail(ref,body) VALUES(?,?)")
      .run(ref, Buffer.concat([iv, cipher.getAuthTag(), message]));
  }
  private read(row: Envelope): Mail {
    const bytes = Buffer.from(row.body);
    const cipher = createDecipheriv(
      "aes-256-gcm",
      this.key,
      bytes.subarray(0, 12),
    );
    cipher.setAAD(Buffer.from(row.ref));
    cipher.setAuthTag(bytes.subarray(12, 28));
    return JSON.parse(
      Buffer.concat([
        cipher.update(bytes.subarray(28)),
        cipher.final(),
      ]).toString("utf8"),
    );
  }
  // This recorder is the only delivery provider. Moving mail to its inbox is
  // atomic; a failed recording leaves that envelope available for retry.
  deliver(recorder: (message: Mail) => void = () => {}) {
    return this.atomic(() => {
      let failed = 0;
      for (const row of this.db
        .prepare("SELECT * FROM mail WHERE sent=0 ORDER BY id")
        .all() as Envelope[]) {
        try {
          recorder(this.read(row));
        } catch {
          failed++;
          continue;
        }
        this.db.prepare("UPDATE mail SET sent=1 WHERE id=?").run(row.id);
      }
      return failed;
    });
  }
  inbox(ref: string) {
    return (
      this.db
        .prepare("SELECT * FROM mail WHERE ref=? AND sent=1 ORDER BY id")
        .all(ref) as Envelope[]
    ).map((row) => this.read(row));
  }
  throttle(key: string, max: number) {
    const bucket = digest(key);
    const blocked = this.atomic((now) => {
      this.db.prepare("DELETE FROM attempts WHERE at<=?").run(now - 600000);
      const row = this.db
        .prepare("SELECT COUNT(*) AS n FROM attempts WHERE bucket=?")
        .get(bucket) as { n: number };
      if (Number(row.n) >= max) return true;
      this.db.prepare("INSERT INTO attempts VALUES(?,?)").run(bucket, now);
      return false;
    });
    if (blocked) throw new OfferError("Too many requests", 429);
  }
  private find(id: string, byToken = false) {
    const row = this.db
      .prepare(
        `SELECT ref,variant,title,email,price,currency,amount,created,updated,status,counters,quote,expires,checkout FROM offers WHERE ${byToken ? "token" : "ref"}=?`,
      )
      .get(byToken ? digest(id) : id) as Offer | undefined;
    if (!row) throw new OfferError("No matching offer");
    return row;
  }
  private available(item: Variant | null, id: string): item is Variant {
    return (
      !!item &&
      item.id === id &&
      item.available === true &&
      item.currency === "USD" &&
      positive(item.price) &&
      !this.db.prepare("SELECT 1 FROM sold WHERE variant=?").get(id)
    );
  }
  async submit(input: Submission, key: string, verify: () => Promise<void>) {
    const request = digest(key);
    const fingerprint = digest(
      JSON.stringify([
        input.email,
        input.variantId,
        input.amountCents,
        input.currency,
      ]),
    );
    const replay = () => {
      const old = this.db
        .prepare("SELECT ref,fingerprint FROM offers WHERE request=?")
        .get(request) as { ref: string; fingerprint: string } | undefined;
      if (old && old.fingerprint !== fingerprint)
        throw new OfferError("Conflicting retry");
      return old?.ref as string | undefined;
    };
    const previous = replay();
    if (previous) return previous;
    await verify();
    const { variantId, email, amountCents } = input;
    const item = await this.catalog(variantId);
    return this.atomic((now) => {
      const prior = replay();
      if (prior) return prior;
      if (!this.available(item, variantId)) throw new OfferError("Unavailable");
      if (!positive(amountCents) || amountCents >= item.price)
        throw new OfferError("Invalid price", 400);
      const bucket = digest(`recipient:${email}`);
      const count = this.db
        .prepare("SELECT COUNT(*) AS n FROM attempts WHERE bucket=? AND at>?")
        .get(bucket, now - 600000) as { n: number };
      if (Number(count.n) >= 5) throw new OfferError("Too many offers", 429);
      this.db.prepare("INSERT INTO attempts VALUES(?,?)").run(bucket, now);
      const ref = randomBytes(16).toString("hex");
      this.db
        .prepare(
          `INSERT INTO offers(ref,variant,title,email,price,currency,amount,created,updated,status,request,fingerprint) VALUES(?,?,?,?,?,'USD',?,?,?,'pending',?,?)`,
        )
        .run(
          ref,
          variantId,
          item.title,
          email,
          item.price,
          amountCents,
          now,
          now,
          request,
          fingerprint,
        );
      this.record(ref, now, "submitted", amountCents);
      this.notify(ref, email, item.title, amountCents);
      return ref;
    });
  }
  private notify(ref: string, email: string, title: string, amount: number) {
    this.queue(ref, {
      to: email,
      subject: "Offer received",
      text: `Thank you for offering ${usd(amount)} for ${title}. We’ll review it personally. No hold or obligation. Reference: ${ref}`,
    });
    this.queue(ref, {
      to: "owner@example.invalid",
      subject: "Offer pending",
      text: `Review ${ref} in the local owner tool.`,
    });
  }
  pending(overdue = false) {
    return this.atomic((now) =>
      this.db
        .prepare(
          `SELECT ref,title,amount,counters,updated FROM offers WHERE status='pending' AND updated<=? ORDER BY updated`,
        )
        .all(now - (overdue ? day : 0)),
    );
  }
  async inspect(ref: string) {
    const item = await this.catalog(this.find(ref).variant);
    return this.atomic(() => ({
      ...this.find(ref),
      item,
      history: this.db
        .prepare(
          "SELECT at,action,cents FROM history WHERE ref=? ORDER BY rowid",
        )
        .all(ref),
    }));
  }
  async decide(
    ref: string,
    round: number,
    action: "accept" | "counter" | "decline",
    cents?: number,
  ) {
    const item =
      action === "decline" ? null : await this.catalog(this.find(ref).variant);
    return this.atomic((now) => {
      const o = this.find(ref);
      if (o.status !== "pending" || round !== o.counters)
        throw new OfferError("Not the current pending round");
      if (action === "decline") {
        this.db
          .prepare("UPDATE offers SET status='declined',updated=? WHERE ref=?")
          .run(now, ref);
        this.record(ref, now, action);
        this.queue(ref, {
          to: o.email,
          subject: "Thank you for asking",
          text: `We’re unable to accept your offer for ${o.title}. No further action is needed.`,
        });
        return;
      }
      if (
        !this.available(item, o.variant) ||
        item.price !== o.price ||
        !item.floor ||
        !positive(item.floor)
      )
        throw new OfferError("Review stock, list price and private minimum");
      const counter = action === "counter";
      const price = counter ? cents : o.amount;
      if (
        !price ||
        !positive(price) ||
        price < item.floor ||
        price >= item.price ||
        (counter &&
          (o.counters >= 3 ||
            price <= o.amount ||
            price >= (o.quote ?? item.price)))
      )
        throw new OfferError("Outside permitted price range");
      if (
        this.db
          .prepare("SELECT 1 FROM offers WHERE variant=? AND status='quoted'")
          .get(o.variant)
      )
        throw new OfferError("Another quote is active");
      const token = nonce();
      this.db
        .prepare(
          `UPDATE offers SET status='quoted',updated=?,quote=?,expires=?,token=?,counters=counters+? WHERE ref=?`,
        )
        .run(now, price, now + day, digest(token), Number(counter), ref);
      this.record(ref, now, action, price);
      this.queue(ref, {
        to: o.email,
        subject: counter ? "A private counteroffer" : "Offer accepted",
        text: `${o.title}: ${usd(price)} until ${new Date(now + day).toISOString()}, subject to availability. No hold. Shipping and tax are separate. No additional discounts. Keep this link private.`,
        token,
      });
    });
  }
  async respond(
    token: string,
    action: "view" | "raise" | "redeem",
    amount?: number,
  ) {
    const before = this.find(token, true);
    const item =
      before.status === "quoted" &&
      before.expires &&
      before.expires > this.clock()
        ? await this.catalog(before.variant)
        : null;
    return this.atomic((now) => {
      const o = this.find(token, true);
      if (o.status !== "quoted" || !o.quote || !o.expires)
        return { status: o.status };
      if (
        !this.available(item, o.variant) ||
        item.price !== o.price ||
        !item.floor ||
        !positive(item.floor) ||
        o.quote < item.floor
      ) {
        this.db
          .prepare(
            "UPDATE offers SET status='unavailable',updated=? WHERE ref=?",
          )
          .run(now, o.ref);
        this.record(o.ref, now, "unavailable");
        return { status: "unavailable" };
      }
      const canRaise = !o.checkout && o.counters < 3 && o.quote - o.amount > 1;
      if (action === "raise") {
        if (
          !canRaise ||
          !amount ||
          !positive(amount) ||
          amount <= o.amount ||
          amount >= o.quote
        )
          throw new OfferError("Invalid revision");
        this.db
          .prepare(
            `UPDATE offers SET status='pending',updated=?,amount=?,expires=NULL,token=NULL WHERE ref=?`,
          )
          .run(now, amount, o.ref);
        this.record(o.ref, now, "revised", amount);
        this.notify(o.ref, o.email, o.title, amount);
        return { status: "pending" };
      }
      if (action === "redeem") {
        if (!o.checkout) {
          this.db
            .prepare("UPDATE offers SET checkout=? WHERE ref=?")
            .run(nonce(), o.ref);
          this.record(o.ref, now, "checkout", o.quote);
        }
        // A relative, local simulation only. Never release a Shopify invoice.
        return { status: "quoted", checkoutUrl: `/offers/checkout#${token}` };
      }
      return {
        status: "quoted",
        title: o.title,
        amountCents: o.amount,
        quoteCents: o.quote,
        expires: o.expires,
        counters: o.counters,
        canRaise,
        checkoutStarted: !!o.checkout,
      };
    });
  }
  // Operator-only fixture events; never exposed as HTTP payment callbacks.
  async simulateSale(ref: string, fullPrice: boolean) {
    const item = await this.catalog(this.find(ref).variant);
    this.atomic((now) => {
      const o = this.find(ref);
      if (!this.available(item, o.variant)) throw new OfferError("Unavailable");
      if (!fullPrice) {
        if (
          o.status !== "quoted" ||
          !o.checkout ||
          !o.quote ||
          item.price !== o.price ||
          !item.floor ||
          !positive(item.floor) ||
          o.quote < item.floor
        )
          throw new OfferError("Not a payable checkout");
        this.db
          .prepare("UPDATE offers SET status='paid',updated=? WHERE ref=?")
          .run(now, ref);
        this.record(ref, now, "paid", o.quote);
      }
      this.db.prepare("INSERT INTO sold VALUES(?)").run(o.variant);
      const closed = this.db
        .prepare(
          "UPDATE offers SET status='unavailable',updated=? WHERE variant=? AND status IN ('pending','quoted') RETURNING ref",
        )
        .all(now, o.variant) as { ref: string }[];
      for (const row of closed) this.record(row.ref, now, "unavailable");
    });
  }
}
