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

## What To Do With The Numbers

- Note the **top 3 posts by sessions** and **top 3 by engaged sessions**.
- Make more of the format that appears in both lists.
- If a channel has views but few sessions, the call to action or link is the
  problem. Make "link in bio" explicit and put the link first in the profile.
- If sessions are high but engagement is low, the landing page does not match
  the content. Link the exact collection shown in the post.
- Checkout is not covered by the storefront GA4 tag; purchase attribution must
  be verified separately (see open blockers).
