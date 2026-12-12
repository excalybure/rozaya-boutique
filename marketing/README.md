# Rozaya Boutique Marketing Hub

This folder is the orchestration plan for bringing qualified visitors to
`https://rozaya-boutique.com`. It complements
[docs/growth-and-conversion.md](../docs/growth-and-conversion.md), which holds
the measurement baseline and completed SEO/CRO work.

## Goal (current phase)

**Drive qualified traffic to the storefront.** Success is measured in GA4 as
sessions by source/campaign, engaged sessions, product/collection views, and
add-to-carts, not likes or followers.

Email campaigns are deferred: there is no subscriber list yet. Instead, the
on-site signup (slide-in, footer band, sold-item signup) and its collector
discount code are treated as the **list-building** step. Each visitor we bring
in is a chance to start that list. See the trigger in
[roadmap.md](roadmap.md#email-deferred).

## The Orchestration Model

One content pipeline feeds several channels, and every channel sends people to
the same small set of landing pages.

```text
 Product photos (Shopify catalog)
            │
            ▼
   Content engine  ──►  Pins, Reels, Shorts, TikToks, posts
   (content/)           (one asset, adapted per channel)
            │
            ▼
  UTM-tagged links  ──►  Collection pages / standout pieces
   (measurement/)             │
            │                 ▼
            │         Signup (discount code) + checkout
            ▼
   GA4 weekly review  ──►  Double down on what sends engaged traffic
```

Three types of channels, each with a different job:

| Type                      | Channels                                        | Job                                                                           |
| ------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------- |
| **Search-style (intent)** | Google Search/Merchant Center/Images, Pinterest | People looking for jewelry. Highest-converting; compounds over months.        |
| **Discovery (video)**     | YouTube Shorts, TikTok, Instagram Reels         | Reach new people and build recognition. Lower intent; needs a steady cadence. |
| **Community**             | Facebook Page/Groups, Instagram, Reddit         | Trust, conversation, collectors who share and recommend.                      |

Marketplaces (Etsy, eBay, Poshmark, and others) are **sales channels, not traffic
sources**. See [marketplaces/](marketplaces/README.md).

## Folder Map

| Path                                                                                  | Purpose                                                                           |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| [roadmap.md](roadmap.md)                                                              | Phased plan, weekly cadence, decision rules, and what is deferred                 |
| [content/](content/README.md)                                                         | Content engine: formats, AI rules, batch workflow, brand voice, disclosures       |
| [measurement/](measurement/README.md)                                                 | UTM convention, landing-page list, weekly metrics review                          |
| [search/](search/README.md)                                                           | Google Merchant Center, Search Console, Images, Bing                              |
| [social-media/](social-media/README.md)                                               | Overview of the social channels and shared rules                                  |
| [social-media/pinterest/](social-media/pinterest/README.md)                           | Pinterest: first priority social channel                                          |
| [social-media/instagram/](social-media/instagram/README.md)                           | Instagram: profile, Reels, Stories                                                |
| [social-media/facebook/](social-media/facebook/README.md)                             | Facebook Page revival, Reels, Groups                                              |
| [social-media/youtube-shorts/](social-media/youtube-shorts/README.md)                 | YouTube channel and Shorts                                                        |
| [social-media/tiktok/](social-media/tiktok/README.md)                                 | TikTok                                                                            |
| [social-media/reddit-and-communities/](social-media/reddit-and-communities/README.md) | Reddit, collector groups, forums                                                  |
| [marketplaces/](marketplaces/README.md)                                               | Etsy, eBay, Poshmark, Mercari, Depop, Vinted, Whatnot: what is and is not allowed |

## Rules That Apply Everywhere

These come from [AGENTS.md](../AGENTS.md) and the privacy architecture.

1. **No invented facts.** Do not state metal purity, gemstone identity, maker,
   era, weight, or provenance unless the Shopify listing already states it.
2. **AI must not alter the piece.** AI may add motion, background, music,
   captions, or voiceover. It must not generate, restyle, or "improve" the
   jewelry itself, and must not show a generated model wearing it as if it were
   the real item. See [content/](content/README.md#ai-rules).
3. **Label realistic AI-generated or altered content** using each platform's
   disclosure setting.
4. **No advertising pixels** (Meta, TikTok, Pinterest tag, and similar) without
   owner approval and an update to the privacy disclosures. GA4 stays
   consent-gated. Organic posting with UTM links needs no pixel.
5. **No off-platform steering on marketplaces.** Do not put the website URL or a
   QR code in marketplace listings, messages, or live shows.
6. **Customer-facing claims match store policy.** No change-of-mind returns,
   7-day issue reporting, and the 30-day independent-appraisal guarantee. Do
   not promise anything else.
7. **Do not publish, post, or change live accounts or products without owner
   confirmation.** Drafts live in this folder; posting is a manual step.

## Who Does What

| Task                                                    | Owner                                                       |
| ------------------------------------------------------- | ----------------------------------------------------------- |
| Create accounts, post content, reply to comments        | Owner                                                       |
| Draft captions, Pin copy, scripts, UTM links, calendars | Assistant (in this repo)                                    |
| Generate/edit videos from product photos                | Owner using Zeely or CapCut, or assistant with local ffmpeg |
| Weekly GA4 / Search Console / Merchant Center review    | Owner, with assistant summaries of exported data            |
