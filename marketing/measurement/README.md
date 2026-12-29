# Measurement: UTM Links and Weekly Review

Every link we control carries UTM parameters so GA4 can attribute sessions to a
channel, a campaign, and a piece of content. GA4 only records visitors who
accepted analytics consent, so treat the numbers as a trend, not a census.

## UTM Convention

Use lowercase, hyphens, and no spaces.

| Parameter      | Value                                                      | Example                                                             |
| -------------- | ---------------------------------------------------------- | ------------------------------------------------------------------- |
| `utm_source`   | Platform                                                   | `pinterest`, `instagram`, `facebook`, `tiktok`, `youtube`, `reddit` |
| `utm_medium`   | `social` for organic posts; `referral` for community links | `social`                                                            |
| `utm_campaign` | The collection or theme                                    | `signed-costume`                                                    |
| `utm_content`  | The format and item or date                                | `pin-brooch-0412`, `reel-hallmark-w15`, `bio`                       |

Example:

```text
https://rozaya-boutique.com/search/signed-costume-jewelry?utm_source=pinterest&utm_medium=social&utm_campaign=signed-costume&utm_content=pin-brooch-0412
```

Rules:

- Do not put UTM parameters on links inside the website, only on inbound links.
- Do not use UTM parameters on marketplace listings (links are not allowed
  there anyway).
- Keep a log of campaign names in a single place so spelling stays consistent;
  `Pinterest` and `pinterest` appear as two sources in GA4.

## Landing Pages

Send most traffic to collections, because one-of-a-kind items sell out. Use a
specific piece only for a standout item or a time-limited "new" post.

| Page                                                  | Theme                     |
| ----------------------------------------------------- | ------------------------- |
| `/search/signed-costume-jewelry`                      | Signed costume jewelry    |
| `/search/semi-precious-gemstones`                     | Semi-precious gemstones   |
| `/search/vintage-bakelite`                            | Vintage Bakelite          |
| `/search/art-deco`                                    | Art Deco                  |
| `/search/victorian`                                   | Victorian                 |
| `/search/under-100`                                   | Gift-friendly price point |
| `/search/jewelry-sets`                                | Sets                      |
| `/search/rings`, `necklaces`, `bracelets`, `earrings` | Category searches         |

The authoritative handle map is in
[docs/brand-and-storefront.md](../../docs/brand-and-storefront.md).

## Social Profile Links

Bio links go to the home page or one collection with
`utm_content=bio`, for example `utm_source=instagram&utm_medium=social&utm_campaign=profile&utm_content=bio`.
If a platform allows only one link, use the home page, which has the collection
grid and signup.

## Weekly Review

Spend 15 minutes on Monday. Record the numbers in a running log (a simple table
per week is enough).

**GA4 → Reports → Acquisition → Traffic acquisition** (filter to source/medium)

| Metric                                 | Why                                  |
| -------------------------------------- | ------------------------------------ |
| Sessions by `source / medium`          | Which channels send visitors         |
| Engaged sessions and engagement rate   | Whether the traffic is real interest |
| Landing pages by source                | Which collections attract            |
| Key events: product views, add to cart | Whether visitors act                 |

**Other places**

- Pinterest Analytics: impressions, saves, outbound clicks per pin.
- Instagram, TikTok, YouTube, Facebook: views, watch time, profile and link taps.
- Search Console and Merchant Center: see [search/](../search/README.md).

Ignore overlaps: platform "link clicks" and GA4 sessions will not match
(in-app browsers, consent declines, bot filtering).

## Shopping events

| GA4 event        | Sent when                                                       |
| ---------------- | --------------------------------------------------------------- |
| `view_item`      | A product page opens, including sold pieces                     |
| `add_to_cart`    | Shopify accepts a piece from the product page's Add To Cart     |
| `begin_checkout` | The shopper selects **Proceed to Checkout**                     |
| `generate_lead`  | An email signup is accepted; `lead_source` is the form location |

- Item IDs match the Merchant Center feed (`shopify_<variant ID>`).
- Quantity changes and removals inside the cart are not reported.
- `generate_lead` can include someone who was already subscribed. Use Shopify
  Customers for the subscriber count.
- Completed purchases happen on Shopify's checkout and are not reported here.
- After the events first appear, mark `add_to_cart`, `begin_checkout` and
  `generate_lead` as key events in GA4 Admin.

## Local GA4 report

From PowerShell at the repository root, report the top 100 source, medium, and
campaign combinations by engaged sessions. The default window is the last seven
complete days in the property's time zone. This is a processed acquisition
report, not Realtime; recent data can still change.

**One-time setup:**

1. In GA4 Admin → Property details, copy the numeric **Property ID**, not the
   `G-…` measurement ID. Use a Google account with Viewer access to the property.
2. In your Google Cloud project, enable the **Google Analytics Data API**
   (`analyticsdata.googleapis.com`). Your account needs Service Usage Consumer
   on the project used for quota. Install the [Google Cloud CLI](https://cloud.google.com/sdk/docs/install).
3. Configure the project's OAuth consent screen for the Analytics read-only
   scope (add yourself as a test user if applicable). Create an OAuth client of
   type **Desktop app** and download its JSON **outside this repository**.
4. Sign in locally with that client. This sets the active application-default
   credentials for your local user, replacing any previous ADC login:

   ```powershell
   gcloud auth application-default login --client-id-file="C:\private\desktop-client.json" --scopes="https://www.googleapis.com/auth/analytics.readonly" --disable-quota-project
   ```

**Run the report** (replace both example IDs; use `-Days 28` for four weeks):

```powershell
.\scripts\ga4-report.ps1 -PropertyId 123456789 -QuotaProject 'your-cloud-project-id' | Format-Table -AutoSize
```

The script sends aggregate report requests only. No credentials or reports go
into the storefront, Vercel, or the repo. For a `403`, check the Analytics scope,
property access, enabled API, and quota project permissions. To remove the local
login, run `gcloud auth application-default revoke`.

## What To Do With The Numbers

- Note the **top 3 posts by sessions** and **top 3 by engaged sessions**.
- Make more of the format that appears in both lists.
- If a channel has views but few sessions, the call to action or link is the
  problem. Make "link in bio" explicit and put the link first in the profile.
- If sessions are high but engagement is low, the landing page does not match
  the content. Link the exact collection shown in the post.
- Checkout is not covered by the storefront GA4 tag; purchase attribution must
  be verified separately (see open blockers).
