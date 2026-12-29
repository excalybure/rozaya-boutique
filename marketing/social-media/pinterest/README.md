# Pinterest

**Priority 1.** People search Pinterest for jewelry ideas and gifts, and pins keep
sending traffic long after they are posted. Each pin links directly to the
website.

## Setup

- [x] Create a **business** account. Pinterest settings show the business type
      as online retail or marketplace.
- [x] **Claim `rozaya-boutique.com`.** Pinterest Settings → Link to Pinterest
      lists the domain with an **Unclaim** control; the live homepage also serves
      the Pinterest verification meta tag.
- [x] Set the profile picture, display name, bio, and website. The current name
      is `Rozaya Boutique`; it does not include a jewelry keyword, although the
      bio mentions vintage and estate jewelry.
- **Pinterest tag:** No tag script was found in the storefront code or in the
  live Vercel homepage, product page, or Shopify storefront page checked on
  2026-12-18. Pinterest settings show the Shopify integration connected, which
  can install the tag; its status on Shopify-managed surfaces is not confirmed.
  Do not enable or remove it without owner approval and a privacy review.
- **Pinterest catalog:** An optional, separate decision. The Shopify integration
  is connected, but whether a catalog is linked has not been verified.

## Progress

- **Pin ledger:** The available Pin 001, Batch 2, and Batch 3 records are
  consolidated in the [Pinterest Pin Ledger](pins/README.md).
- **Published:** The ledger records 147 of 171 Batch 3 variants with Pinterest
  IDs. On 2026-12-18, five variants were published: all three for Batch 3 #8,
  #47 footer-price, and #48 no-footer. Five more variants for #48 and #49 were
  published on 2026-12-28. See the ledger for IDs and read-back details.
- **Authorized Batch 3 posting:** The former Batch 3 queue file was retired;
  the ledger is the source of truth. The owner authorized all 29 variants after
  a 2026-12-18 preflight. On 2026-12-28, all ten product pages were rechecked
  with `InStock` status and prices matching the prepared assets, and the saved
  #48 footer draft was read back. Five variants published without another limit
  warning; 24 remain. The ongoing weekly cadence remains paused. See the ledger
  for details.

## Boards

One board per collection, plus two or three themed boards:

- Signed Costume Jewelry
- Semi-Precious Gemstones
- Vintage Bakelite
- Art Deco Jewelry
- Victorian Jewelry
- Jewelry Under $100
- Jewelry Sets
- Rings, Necklaces, Bracelets, Earrings
- Themed: Gift Ideas, Collector's Guide (hallmarks and how-to)

Give each board a keyword-rich description. Fill each with 10 to 20 pins before
promoting it.

## Pin Types

1. **Product pin.** Cover photo, 2:3 ratio (1000x1500), link to the product or
   collection.
2. **Video pin.** The 9:16 clip from the content engine.
3. **Collage pin.** 3 to 4 pieces from one collection, linking to that
   collection.
4. **Collector's guide pin.** A hallmark or tip graphic.

Use the Pin template in [content/](../../content/README.md#pin-template).
Always use a UTM link
([measurement/](../../measurement/README.md#utm-convention)).

## Pin Inventory

Use the [Pinterest Pin Ledger](pins/README.md) as the single source of truth for product and pin status, publication IDs, pin copy, and change history. Image files remain separate linked assets; update the ledger when pins or products are added, edited, or removed.

## Cadence and Metrics

- 5 to 10 new pins per week. Fresh pins matter more than repeated ones.
- Weekly: impressions, saves, outbound clicks; GA4 sessions from
  `pinterest / social`.
- Judge after 6 to 8 weeks: Pinterest is slow to start.

## Boundaries

- Pinterest's rules apply to claims and AI-generated imagery; label AI content
  only where Pinterest requires it, and keep the real item visible.
