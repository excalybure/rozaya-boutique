# Search and Google Surfaces

Search-style traffic converts best because people are already looking for
jewelry. These surfaces cost nothing and compound over time.

## Google Merchant Center (free listings)

- Feed: `https://rozaya-boutique.com/feeds/google.xml`
- Rules and condition mapping: [docs/merchant-center.md](../../docs/merchant-center.md)
- Weekly: record eligible vs not approved items, impressions, clicks, and top
  products.
- Fix feed issues before posting more content, since a product that is not
  approved earns no free-listing traffic.

### Free-listings rollout scorecard

**Release checkpoint (owner approval required).** Capture the last known-good
feed version and pre-release snapshot, complete the [feed checks and review queues](../../docs/merchant-center.md#phase-5-catalog-review-workflow), and confirm the candidate has no unexplained eligibility loss on the same catalog input. Agree which unresolved catalog exceptions can remain provisional. The owner approves release separately from catalog corrections. No new import, schedule, tracking, paid ads, or account configuration changes are part of this rollout.

**Catalog correction checkpoint (separate owner approval).** Record the handle,
current value, proposed value, source evidence, and expected effect on checkout,
landing page and feed. Keep corrections out of the release comparison; record
their dates and affected items if approved later. A recommendation or discovered
URL is not authorization to add a product.

**After release.** Compare public XML and diagnostics with the candidate after
the first Merchant Center fetch. If the feed fails to fetch or parse, mismatches
landing pages, or loses eligible items for an unexplained reason, pause rollout
and related corrections and have the owner restore the last known-good feed
version (not old inventory data). Verify the restored XML and next processing
result; record dates, affected IDs, cause and disposition before restarting.
Check sales, new listings and channel changes before treating count differences
as regressions. Do not wait until day 7 to act on a failure.

#### Where to collect the numbers

In [Merchant Center](https://merchants.google.com/), select the same account,
US market, free-listings destination, and intended feed throughout. Record
the account reporting time zone, filters, capture date and processing state.

1. **Data sources** (under Settings & tools): open the XML source and record last
   successful fetch, processing state, submitted/processed count and errors.
   Record RSS items, exclusions and provisional weights from the feed separately.
2. **Products → All products / Needs attention:** snapshot approved, limited,
   not approved and pending counts (record the displayed labels). Log item and
   account-level warnings/disapprovals and stock/addition/removal differences. A
   submitted item is not necessarily approved; counts here are point-in-time.
3. **Analytics → Products:** use product impressions and product clicks for the
   selected dates and scope. **Analytics → Summary:** separately record store
   clicks and its displayed scope. Do not add these to product clicks or use them
   as the product CTR numerator. If the views offer different filters, record
   that difference and compare each metric only within its own unchanged view.

Historical reference only (prior 28 days; not a refreshed baseline): **344
approved at snapshot, 24 product impressions, 0 product clicks, 31 store
clicks**. Refresh the snapshot and all three lookbacks at release. Day 0 is the
release day in the reporting time zone; exclude that partial day. At each
checkpoint use complete days and wait for reporting lag to clear (record any
pending figures as pending, not zero).

| Checkpoint | Equal pre → post periods | RSS and Products snapshots (release → checkpoint) | Products: impressions / clicks / CTR (pre → post; Δ) | Summary: store clicks (pre → post; Δ) | Inventory and diagnostics notes |
| ---------- | ------------------------ | ------------------------------------------------- | ---------------------------------------------------- | ------------------------------------- | ------------------------------- |
| Day 7      | −7…−1 → +1…+7            | —                                                 | —                                                    | —                                     | —                               |
| Day 14     | −14…−1 → +1…+14          | —                                                 | —                                                    | —                                     | —                               |
| Day 28     | −28…−1 → +1…+28          | —                                                 | —                                                    | —                                     | —                               |

Write absolute dates beside each window. Report absolute count changes as
post minus pre. Product CTR is product clicks ÷ product impressions × 100;
report its change in percentage points, or N/A if either denominator is zero
or unavailable. For inventory, record additions/removals/stock changes and, if
the same IDs are available in both reports, note a like-for-like comparison
separately. Do not attribute changes to the rollout from small counts alone.

Calculation fixture (not observed performance): pre 24 impressions, 0 product
clicks, 31 store clicks; post 40 impressions, 2 product clicks, 29 store clicks.
Deltas are +16, +2, and −2 respectively; product CTR is 0% → 5% (+5 percentage
points). A 0-impression baseline has N/A CTR and N/A CTR change.

**Manual checks:** at release and the checkpoints, review account-level issues
and open support cases, confirm the posted returns policy is accessible and
matches Merchant Center settings, and validate customer support contact details
and delivery. Check purchase tracking separately via the [measurement playbook](../measurement/README.md):
verify a consented test purchase event against a test order only in an approved
test environment; otherwise record it as unverified. Store clicks are not
orders, and storefront GA4 does not by itself prove hosted checkout tracking.
This procedure records future observations; it makes no performance claim.

## Google Search Console

- Weekly: record indexed pages and non-brand queries (exclude "rozaya").
- Use non-brand queries to pick which collections and listing titles deserve
  upgraded copy or a matching Pin board.

## Google Images

- Alt text on cover and hallmark photos is a known gap
  ([open blockers](../../docs/growth-and-conversion.md#4-open-blockers--gaps)).
  Improving it on the launch set helps Google Images and accessibility.

## Google Business Profile

Only consider this if Google's eligibility rules for the business are met.
Check the current guidelines before creating a profile; do not publish a
location or service area that is not accurate.

## Bing

- Bing Webmaster Tools is already set up from Search Console.
- Microsoft Merchant Center downloads `/feeds/bing.xml` daily. This is separate
  from organic indexing and the IndexNow job below.

### IndexNow (one runner only)

The [GitHub workflow](../../.github/workflows/indexnow.yml) compares public
product and named collection sitemap URLs and `lastmod`, including removals.
It cannot detect edits without a timestamp change. `/indexnow.txt` is public
ownership proof, not a place for credentials. No Shopify token or PAT is needed.

1. Before release, confirm `INDEXNOW_ENABLED` is absent or false in Actions
   variables (including inherited variables). Verify that Actions can write
   `indexnow-state` with `GITHUB_TOKEN` and Vercel will not deploy that branch.
   Do not relax protections on `main`.
2. After approval, in Actions → IndexNow → Run workflow on `main`, choose
   `baseline` once. It creates an independent public `indexnow-state` branch
   with only `catalog.json` (URLs and timestamps). It never submits inventory
   or overwrites existing state. Confirm the count and check Vercel activity.
3. Run `preview` on `main`. Expect `changed` and `removed` arrays; investigate
   unexpected URLs. `wouldBaseline` means no state exists. Preview never writes
   or submits. Neither manual mode can send, even after activation.
4. Only with separate owner approval, set the repository Actions variable
   `INDEXNOW_ENABLED` to `true`. Scheduled jobs otherwise skip. Runs serialize
   at minute 17 hourly UTC (best effort), with a five-minute timeout. To pause,
   remove the variable and cancel any active run. Monitor Actions failures and
   check periodically for inactive schedules.

HTTP 200/202 means received, not indexed. Unchanged runs make no commit.
Failed submissions leave the last snapshot for retry. If acceptance occurs
before a timeout or failed Git push, the next run may repeat that batch.
Pause and inspect branch permissions, inventory and sitemap health on repeated
failures or large removals. Never delete state to bypass a warning.

Local `node scripts/indexnow.mjs preview` (Node 22.18+) uses a **separate**
`.indexnow/catalog.json`. Do not run a parallel local sender.

## Listing Quality That Supports Search

Follow the publishing checklist in
[docs/catalog-and-operations.md](../../docs/catalog-and-operations.md) and the
top-20 upgrade guidance in the growth playbook: search-friendly title with
hallmark, full specs, verified weight, clear photos.
