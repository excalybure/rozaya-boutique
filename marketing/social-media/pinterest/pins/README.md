# Pinterest Pin Ledger

**Single source of truth** for Pinterest product and pin history documented in this repository. Images remain separate files and are linked from the records.

**Scope:** Consolidates the available Batch 2 pin records, Batch 3 candidate/queue records, and the Pin 001 pilot brief. This is a migration of local records, not a fresh export or audit of the Pinterest account; older account pins absent from those sources are not represented here.

**Last consolidated:** 2026-12-28. Treat product price, inventory, and copy as dated snapshots—not live Shopify data. Recheck the current listing before publishing or reposting.

## How to maintain this ledger

- Keep one product section per Shopify product URL/handle. Existing batch numbers are historical labels; do not renumber old records when products are added or removed.
- Keep one record per Pinterest pin/version, including its current state, Pinterest ID (if published), board, topics, image, alt text, and exact destination URL.
- Use these states: **Published** (publication recorded; preserve the ID if captured and say when it was last checked), **Pinterest draft saved** (draft card actually observed), **Prepared / unpublished** (local copy or assets only), and **Removed / deleted** (retain the ID and date; do not erase history). A historical “Published” record is not a fresh check that the pin is still live.
- When a pin is edited, update its current fields and add a dated entry to the change log. Do not overwrite or reuse a previous pin ID. When a product is removed or relisted, preserve the old record and add the new URL/record.
- Record the publication date and public read-back when known. If a date or check was not in the source records, say so instead of inferring it.
- Keep this ledger authoritative. Do not create a second batch queue or tracker; add new products and pins here.

## At a glance

| Record set         | Products | Pin records | Latest documented state                                                                                 |
| ------------------ | -------: | ----------: | ------------------------------------------------------------------------------------------------------- |
| Pin 001 pilot      |        1 |           1 | Draft brief; not posted                                                                                 |
| Batch 2 board-fill |       40 |         120 | Footer experiment reported complete for entries 1–40; some IDs and one initial status remain incomplete |
| Batch 3 candidates |       57 |         171 | 147 published with IDs; 24 prepared/unpublished; 5 of 29 authorized variants published 2026-12-28       |

The former Batch 3 source queue marked `verified: false` for all 171 rows. That file was retired during migration; the ledger is the sole tracker. On 2026-12-18, the owner authorized all 29 unpublished variants after preflight. Pinterest's same-day limit response said “Try again tomorrow”; no retry was attempted that day. On 2026-12-28, all ten product pages were rechecked as `InStock` at prepared prices, all 29 image references were present, and the saved #48 footer draft was read back. Five variants have since published successfully without another limit warning; 24 remain.

## Change log

| Date       | Product / pin                                                           | Change and evidence                                                                                                                                                                                                                                                                                                                          |
| ---------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-17 | Batch 2                                                                 | Final progress note reports the footer experiment posted for entries 1–40. Entry 4’s link/image version mismatch was corrected; see its per-entry history below.                                                                                                                                                                             |
| 2026-12-18 | Batch 3 #8                                                              | Corrected “enamel” to **black onyx** across the pin copy/assets and published all three variants. Public HTML checks passed for link, description, board, and alt text; the price-footer screenshot showed $281 and “Black onyx necklace.”                                                                                                   |
| 2026-12-18 | Batch 3 #47, footer-price                                               | Published to Vintage & Collectible Earrings with topic `Silver Jewelry`; ID `1044553707346999475`. Public HTML checks passed for link, description, board, and alt text.                                                                                                                                                                     |
| 2026-12-18 | Batch 3 #48, no-footer                                                  | Published to Vintage & Collectible Necklaces with topic `Necklace`; ID `1044553707346999516`. Corrected the existing pin’s alt-text hyphen to an em dash; final public read-back confirmed the exact text.                                                                                                                                   |
| 2026-12-18 | Batch 3 #48, footer                                                     | Publish was blocked by Pinterest’s daily limit. The Store draft action left a draft card visible; its fields were not reread at the initial stop. A later draft read-back is recorded below. No live pin ID.                                                                                                                                 |
| 2026-12-18 | Batch 3 #48, footer-price; #49–57                                       | Not published at the initial stop. The former source queue marked #48 footer-price as draft, but no separate Pinterest draft was confirmed; #49–57 were prepared locally. The owner later authorized all 29 variants, pending the limit reset.                                                                                               |
| 2026-12-18 | Batch 3 #48–57 preflight                                                | All ten product pages returned HTTP 200 with JSON-LD `InStock`; current prices matched the prepared assets, and all 29 unpublished image files exist. The #48 footer draft fields were read back, but its topic label was not exposed. Pinterest’s latest same-day limit response said “Try again tomorrow”; no publish retry was attempted. |
| 2026-12-28 | Batch 3 #48 footer, #48 footer-price, #49 no-footer/footer/footer-price | Refreshed all ten listings and read back the #48 footer draft; published five variants successfully. Pin IDs and page read-backs are recorded under each variant. No limit warning recurred.                                                                                                                                                 |

## Pin 001 — Pilot draft

The following pilot brief was not posted.

### Pin 001: Signed Filigree Statement Ring (Size 8)

Status: **draft, not posted**. First pin; used to test the full flow
(pin → UTM link → GA4).

#### Source Product

- Page: https://rozaya-boutique.com/product/antique-diamonds-gold-over-925-silver-statement-ring-size-8-designer-signed
- Price: $385 USD, in stock, used condition (from the page's structured data at
  the time of drafting).
- Facts taken from the listing: gold-plated 925 sterling silver; rectangular
  openwork filigree face; pavé-set stones described in the listing as diamonds;
  8 mm polished gold-tone band; face 30 mm × 16 mm; 15.5 g; size 8; interior
  hallmarked `925` and a monogram, signed `JF`.

#### Open Check Before Posting

- [x] **Stones are diamonds.** Confirmed by the owner; the listing is correct.
- [x] The URL handle contains "antique" but the listing does not claim an era.
      The pin leaves it out, as the owner confirmed.
- [x] Ring is in stock (confirmed by the owner when drafting).
- [ ] Re-check it is still in stock at posting time.

#### Pin Image

- **Branded 2:3 version (1000×1500):** `001-pin.png`, built from your photo
  (`assets/001-source.jpg`) with
  [`tools/make_pin.py`](../tools/make_pin.py). The photo is only cropped and
  scaled; the panel text ("Diamond Filigree Statement Ring", "Gold-plated
  sterling, signed JF", "$385 · One only") comes from the listing. The price
  is baked into the image, so re-check it against the listing before posting
  and rebuild the image if it changes.
- Main: `…-front.webp` (1600×1600) from the listing. Pinterest favors tall
  images, 2:3 (for example 1000×1500). A square works but shows smaller in the
  feed. A 2:3 version needs a simple canvas with the unaltered photo on a plain
  or brand-colored background and no text covering the ring.
- Alternative: a 9:16 slow-zoom video pin from the front photo, then the
  hallmark detail photo (video format "Hallmark spotted"). Do the static pin
  first.
- Do not retouch the ring itself.
- Detail photos available on the listing: `detail-02` through `detail-08`.
  Check which one shows the `925` and `JF` hallmark before using it as a second
  pin.

#### Pin Copy

**Title** (79 characters):

```text
Signed 925 Sterling Silver Statement Ring, Gold-Plated Diamond Filigree, Size 8
```

**Description:**

```text
Gold-plated 925 sterling silver statement ring with a large rectangular openwork filigree face, pavé-set with diamonds. Wide polished gold-tone band, stamped 925 and signed JF inside. Face 30 mm x 16 mm, band 8 mm, size 8, 15.5 g. Pre-owned, one of a kind, and photographed as it is. Find more signed sterling and statement rings at Rozaya Boutique, an independent San Diego vintage and fine jewelry shop.
```

(405 characters; limit 500)

**Alt text:**

```text
Large rectangular gold-plated sterling silver ring with looping openwork filigree and rows of pavé-set stones around the edges
```

**Board:** Rings (create it first; see [Pinterest setup](../README.md))

**Destination link** (product page, tagged):

```text
https://rozaya-boutique.com/product/antique-diamonds-gold-over-925-silver-statement-ring-size-8-designer-signed?utm_source=pinterest&utm_medium=social&utm_campaign=rings&utm_content=pin-001-jf-filigree-ring
```

Because this is a one-of-a-kind piece, the link stops being useful once it
sells (the page stays up with a **Sold** badge). For later pins in this
series, link to `/search/rings` and mention the piece in the pin as an example.

#### After Posting

- [ ] Open the tagged link in a private window, accept analytics, and confirm
      the session appears in GA4 Realtime as `pinterest / social`.
- [ ] After 7 days, record impressions, saves, and outbound clicks in the
      weekly log.

#### Not Done On Purpose

- No claim about the maker behind the `JF` monogram, the age or era, or the
  gold content beyond "gold-plated".
- No Pinterest tag on the site.

## Batch 2 — Board-fill pins (40 product records)

The former tracker’s initial status snapshot (2026-12-15) is retained here as history: entries 1–22 were on Pinterest with UTM links; 14 were new pins for thin boards and 8 were originals rebuilt after deletion. Their listing facts were collected on 2026-12-12 (entries 1–14) and 2026-12-13 (entries 15–22); all showed `InStock` and used condition. The price was baked into those images, so recheck it before reposting. Entries 23–32 were also live and used plain listing photos. Entries 33–40 were drafts on 2026-12-15; the later 2026-12-17 progress note below supersedes that status.

This section preserves the per-product copy, assets, boards, UTM links, and recorded pin IDs from the former Batch 2 tracker. Some legacy IDs are intentionally truncated in that source. Prices and stock snapshots are historical; recheck before reposting.

Twenty-nine legacy image filenames below refer to files that are not present in this checkout; they are retained as non-clickable notes rather than broken links or guessed replacements.

### Per-pin inventory

The former tracker describes three versions for each of the 40 products. This table makes each version individually trackable. Full IDs were not captured for most Batch 2 posts; truncated IDs are left as-is and missing IDs are labeled rather than reconstructed. The 2026-12-17 progress note reports 68 new pins for entries 7–40 and says those were read back for board, description, image, and alt text. The initial 2026-12-15 note said entries 33–40 were drafts; later notes list an original footer pin and report the campaign complete, so verify those original pins in Pinterest before editing or reposting.

| Entry                   | Product                                                                                    | Pin version          | Recorded state                                                                                                       | Pinterest ID | Read-back / source note                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------ | -------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------ | -------------------------------------------------------------------------------------------- |
| [1](#batch-2-entry-1)   | Art Deco Sterling Silver Amethyst and Marcasite Pendant Necklace                           | No footer            | Published (2026-12-15)                                                                                               | `…900540`    | Posted line records a truncated ID.                                                          |
| [1](#batch-2-entry-1)   | Art Deco Sterling Silver Amethyst and Marcasite Pendant Necklace                           | Footer               | Published (2026-12-15)                                                                                               | `…900587`    | Posted line records a truncated ID.                                                          |
| [1](#batch-2-entry-1)   | Art Deco Sterling Silver Amethyst and Marcasite Pendant Necklace                           | Footer with price    | Published (2026-12-15)                                                                                               | `…842349`    | Posted line records a truncated ID.                                                          |
| [2](#batch-2-entry-2)   | Art Deco Sterling Silver Onyx                                                              | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [2](#batch-2-entry-2)   | Art Deco Sterling Silver Onyx                                                              | No footer            | Published before 2026-12-17; exact date not recorded.                                                                | Not recorded | No per-pin public read-back recorded.                                                        |
| [2](#batch-2-entry-2)   | Art Deco Sterling Silver Onyx                                                              | Footer               | Published before 2026-12-17; exact date not recorded.                                                                | Not recorded | No per-pin public read-back recorded.                                                        |
| [3](#batch-2-entry-3)   | Vintage PJP Art Deco Geometric Pendant Necklace with Black Onyx                            | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [3](#batch-2-entry-3)   | Vintage PJP Art Deco Geometric Pendant Necklace with Black Onyx                            | No footer            | Published before 2026-12-17; exact date not recorded.                                                                | Not recorded | No per-pin public read-back recorded.                                                        |
| [3](#batch-2-entry-3)   | Vintage PJP Art Deco Geometric Pendant Necklace with Black Onyx                            | Footer               | Published before 2026-12-17; exact date not recorded.                                                                | Not recorded | No per-pin public read-back recorded.                                                        |
| [4](#batch-2-entry-4)   | Lapis Lazuli Statement Bib Necklace                                                        | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [4](#batch-2-entry-4)   | Lapis Lazuli Statement Bib Necklace                                                        | No footer            | Published before 2026-12-17; exact date not recorded.                                                                | Not recorded | No per-pin public read-back recorded.                                                        |
| [4](#batch-2-entry-4)   | Lapis Lazuli Statement Bib Necklace                                                        | Footer               | Published before 2026-12-17; exact date not recorded.                                                                | Not recorded | No per-pin public read-back recorded.                                                        |
| [5](#batch-2-entry-5)   | 14K Yellow Gold and Amethyst Beaded Bracelet                                               | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [5](#batch-2-entry-5)   | 14K Yellow Gold and Amethyst Beaded Bracelet                                               | No footer            | Published before 2026-12-17; exact date not recorded.                                                                | Not recorded | No per-pin public read-back recorded.                                                        |
| [5](#batch-2-entry-5)   | 14K Yellow Gold and Amethyst Beaded Bracelet                                               | Footer               | Published before 2026-12-17; exact date not recorded.                                                                | Not recorded | No per-pin public read-back recorded.                                                        |
| [6](#batch-2-entry-6)   | Vintage Navajo Handmade Turquoise Chip Necklace with Sterling Silver                       | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [6](#batch-2-entry-6)   | Vintage Navajo Handmade Turquoise Chip Necklace with Sterling Silver                       | No footer            | Published before 2026-12-17; exact date not recorded.                                                                | Not recorded | No per-pin public read-back recorded.                                                        |
| [6](#batch-2-entry-6)   | Vintage Navajo Handmade Turquoise Chip Necklace with Sterling Silver                       | Footer               | Published before 2026-12-17; exact date not recorded.                                                                | Not recorded | No per-pin public read-back recorded.                                                        |
| [7](#batch-2-entry-7)   | Vintage 14K Yellow Gold and Black Onyx Triple Strand Beaded Bracelet                       | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [7](#batch-2-entry-7)   | Vintage 14K Yellow Gold and Black Onyx Triple Strand Beaded Bracelet                       | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [7](#batch-2-entry-7)   | Vintage 14K Yellow Gold and Black Onyx Triple Strand Beaded Bracelet                       | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [8](#batch-2-entry-8)   | Ballou Sterling Silver Dogwood Earrings and Brooch Set with 18K Gold Centers               | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [8](#batch-2-entry-8)   | Ballou Sterling Silver Dogwood Earrings and Brooch Set with 18K Gold Centers               | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [8](#batch-2-entry-8)   | Ballou Sterling Silver Dogwood Earrings and Brooch Set with 18K Gold Centers               | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [9](#batch-2-entry-9)   | Larimar 925 Sterling Silver Pendant and Earrings Set                                       | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [9](#batch-2-entry-9)   | Larimar 925 Sterling Silver Pendant and Earrings Set                                       | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [9](#batch-2-entry-9)   | Larimar 925 Sterling Silver Pendant and Earrings Set                                       | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [10](#batch-2-entry-10) | Blue Cubic Zirconia Flower Necklace and Earrings Set                                       | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [10](#batch-2-entry-10) | Blue Cubic Zirconia Flower Necklace and Earrings Set                                       | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [10](#batch-2-entry-10) | Blue Cubic Zirconia Flower Necklace and Earrings Set                                       | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [11](#batch-2-entry-11) | 950 Sterling Silver Tiger's Eye Necklace and Earrings Set                                  | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [11](#batch-2-entry-11) | 950 Sterling Silver Tiger's Eye Necklace and Earrings Set                                  | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [11](#batch-2-entry-11) | 950 Sterling Silver Tiger's Eye Necklace and Earrings Set                                  | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [12](#batch-2-entry-12) | Vintage Christian Dior Gold-Plated Pave Crystal Triangle Clip-On Earrings                  | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [12](#batch-2-entry-12) | Vintage Christian Dior Gold-Plated Pave Crystal Triangle Clip-On Earrings                  | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [12](#batch-2-entry-12) | Vintage Christian Dior Gold-Plated Pave Crystal Triangle Clip-On Earrings                  | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [13](#batch-2-entry-13) | Vintage Ellen Designs Runway Gold-Tone Triple Heart Drop Clip-On Earrings                  | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [13](#batch-2-entry-13) | Vintage Ellen Designs Runway Gold-Tone Triple Heart Drop Clip-On Earrings                  | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [13](#batch-2-entry-13) | Vintage Ellen Designs Runway Gold-Tone Triple Heart Drop Clip-On Earrings                  | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [14](#batch-2-entry-14) | Vintage Les Bernard Cleopatra-Style Enamel Cuff Bracelet                                   | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [14](#batch-2-entry-14) | Vintage Les Bernard Cleopatra-Style Enamel Cuff Bracelet                                   | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [14](#batch-2-entry-14) | Vintage Les Bernard Cleopatra-Style Enamel Cuff Bracelet                                   | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [15](#batch-2-entry-15) | Signed 925 Sterling Silver Statement Ring, Gold-Plated Diamond Filigree, Size 8            | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [15](#batch-2-entry-15) | Signed 925 Sterling Silver Statement Ring, Gold-Plated Diamond Filigree, Size 8            | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [15](#batch-2-entry-15) | Signed 925 Sterling Silver Statement Ring, Gold-Plated Diamond Filigree, Size 8            | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [16](#batch-2-entry-16) | Les Nereides Cherry Blossom Ring, Hand-Enameled Gold-Plated Adjustable, Retired            | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [16](#batch-2-entry-16) | Les Nereides Cherry Blossom Ring, Hand-Enameled Gold-Plated Adjustable, Retired            | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [16](#batch-2-entry-16) | Les Nereides Cherry Blossom Ring, Hand-Enameled Gold-Plated Adjustable, Retired            | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [17](#batch-2-entry-17) | Zuni Sterling Silver Turquoise and Black Onyx Swirl Inlay Pendant Necklace, Marked YLR     | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [17](#batch-2-entry-17) | Zuni Sterling Silver Turquoise and Black Onyx Swirl Inlay Pendant Necklace, Marked YLR     | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [17](#batch-2-entry-17) | Zuni Sterling Silver Turquoise and Black Onyx Swirl Inlay Pendant Necklace, Marked YLR     | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [18](#batch-2-entry-18) | Vintage Malachite Ball Drop Earrings, Solid 14K Gold, Stamped 14KP                         | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [18](#batch-2-entry-18) | Vintage Malachite Ball Drop Earrings, Solid 14K Gold, Stamped 14KP                         | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [18](#batch-2-entry-18) | Vintage Malachite Ball Drop Earrings, Solid 14K Gold, Stamped 14KP                         | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [19](#batch-2-entry-19) | Sterling Silver 925 Wide Braided Rope Edge Cuff Bracelet, 18.7 g                           | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [19](#batch-2-entry-19) | Sterling Silver 925 Wide Braided Rope Edge Cuff Bracelet, 18.7 g                           | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [19](#batch-2-entry-19) | Sterling Silver 925 Wide Braided Rope Edge Cuff Bracelet, 18.7 g                           | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [20](#batch-2-entry-20) | Vintage T. Sardelli & Sons 14K Gold Black Onyx Teardrop Earrings, Convertible 2-Way, 35 mm | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [20](#batch-2-entry-20) | Vintage T. Sardelli & Sons 14K Gold Black Onyx Teardrop Earrings, Convertible 2-Way, 35 mm | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [20](#batch-2-entry-20) | Vintage T. Sardelli & Sons 14K Gold Black Onyx Teardrop Earrings, Convertible 2-Way, 35 mm | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [21](#batch-2-entry-21) | Miriam Haskell Vintage Purple Glass Seed Bead Torsade Necklace, Gilt Grape Leaf, Signed    | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [21](#batch-2-entry-21) | Miriam Haskell Vintage Purple Glass Seed Bead Torsade Necklace, Gilt Grape Leaf, Signed    | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [21](#batch-2-entry-21) | Miriam Haskell Vintage Purple Glass Seed Bead Torsade Necklace, Gilt Grape Leaf, Signed    | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [22](#batch-2-entry-22) | Julie Vos SoHo Link Necklace, 24K Gold Plate, Hammered Studded Links, Retired, 18 Inch     | Original baked-price | Published; live in the 2026-12-15 profile snapshot                                                                   | Not recorded | No per-pin public read-back recorded.                                                        |
| [22](#batch-2-entry-22) | Julie Vos SoHo Link Necklace, 24K Gold Plate, Hammered Studded Links, Retired, 18 Inch     | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [22](#batch-2-entry-22) | Julie Vos SoHo Link Necklace, 24K Gold Plate, Hammered Studded Links, Retired, 18 Inch     | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [23](#batch-2-entry-23) | Vintage 14K Yellow Gold Diamond-Cut Hoop Earrings, Made in Italy, 30 mm                    | Original photo       | Published; live in the 2026-12-15 profile snapshot                                                                   | `…887117`    | No per-pin public read-back recorded.                                                        |
| [23](#batch-2-entry-23) | Vintage 14K Yellow Gold Diamond-Cut Hoop Earrings, Made in Italy, 30 mm                    | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [23](#batch-2-entry-23) | Vintage 14K Yellow Gold Diamond-Cut Hoop Earrings, Made in Italy, 30 mm                    | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [24](#batch-2-entry-24) | Heavy Sterling Silver Byzantine King's Braid Cuff Bracelet, 60 g                           | Original photo       | Published; live in the 2026-12-15 profile snapshot                                                                   | `…887096`    | No per-pin public read-back recorded.                                                        |
| [24](#batch-2-entry-24) | Heavy Sterling Silver Byzantine King's Braid Cuff Bracelet, 60 g                           | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [24](#batch-2-entry-24) | Heavy Sterling Silver Byzantine King's Braid Cuff Bracelet, 60 g                           | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [25](#batch-2-entry-25) | Vintage 14K Gold Rhodochrosite, Pearl and Cloisonne Bead Necklace, Estate, 585 Stamped     | Original photo       | Published; live in the 2026-12-15 profile snapshot                                                                   | `…887076`    | No per-pin public read-back recorded.                                                        |
| [25](#batch-2-entry-25) | Vintage 14K Gold Rhodochrosite, Pearl and Cloisonne Bead Necklace, Estate, 585 Stamped     | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [25](#batch-2-entry-25) | Vintage 14K Gold Rhodochrosite, Pearl and Cloisonne Bead Necklace, Estate, 585 Stamped     | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [26](#batch-2-entry-26) | Vintage Amethyst 14K Gold Heart Pendant Necklace, Faceted Bead, Designer Signed SF         | Original photo       | Published; live in the 2026-12-15 profile snapshot                                                                   | `…887031`    | No per-pin public read-back recorded.                                                        |
| [26](#batch-2-entry-26) | Vintage Amethyst 14K Gold Heart Pendant Necklace, Faceted Bead, Designer Signed SF         | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [26](#batch-2-entry-26) | Vintage Amethyst 14K Gold Heart Pendant Necklace, Faceted Bead, Designer Signed SF         | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [27](#batch-2-entry-27) | Samuel Benham Handcrafted Silver and 18K Gold Gemstone Necklace, 90 g                      | Original photo       | Published; live in the 2026-12-15 profile snapshot                                                                   | `…886975`    | No per-pin public read-back recorded.                                                        |
| [27](#batch-2-entry-27) | Samuel Benham Handcrafted Silver and 18K Gold Gemstone Necklace, 90 g                      | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [27](#batch-2-entry-27) | Samuel Benham Handcrafted Silver and 18K Gold Gemstone Necklace, 90 g                      | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [28](#batch-2-entry-28) | Vintage 1980s 14K Yellow Gold Multi-Gemstone Swirl Ring, Size 8.75                         | Original photo       | Published; live in the 2026-12-15 profile snapshot                                                                   | `…886944`    | No per-pin public read-back recorded.                                                        |
| [28](#batch-2-entry-28) | Vintage 1980s 14K Yellow Gold Multi-Gemstone Swirl Ring, Size 8.75                         | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [28](#batch-2-entry-28) | Vintage 1980s 14K Yellow Gold Multi-Gemstone Swirl Ring, Size 8.75                         | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [29](#batch-2-entry-29) | Vintage Graduated Black Onyx Bead Necklace, Solid 14K Gold Spacers, 25 Inch                | Original photo       | Published; live in the 2026-12-15 profile snapshot                                                                   | `…886923`    | No per-pin public read-back recorded.                                                        |
| [29](#batch-2-entry-29) | Vintage Graduated Black Onyx Bead Necklace, Solid 14K Gold Spacers, 25 Inch                | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [29](#batch-2-entry-29) | Vintage Graduated Black Onyx Bead Necklace, Solid 14K Gold Spacers, 25 Inch                | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [30](#batch-2-entry-30) | Vintage 14K Gold Filigree Post Earrings, Wavy Square Diamond-Cut Floral, 25 mm             | Original photo       | Published; live in the 2026-12-15 profile snapshot                                                                   | `…886899`    | No per-pin public read-back recorded.                                                        |
| [30](#batch-2-entry-30) | Vintage 14K Gold Filigree Post Earrings, Wavy Square Diamond-Cut Floral, 25 mm             | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [30](#batch-2-entry-30) | Vintage 14K Gold Filigree Post Earrings, Wavy Square Diamond-Cut Floral, 25 mm             | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [31](#batch-2-entry-31) | Jacmel JCM 14K Yellow Gold Enamel Ladybug Bracelet, Multicolor, 7.25 Inches                | Original photo       | Published; live in the 2026-12-15 profile snapshot                                                                   | `…899050`    | No per-pin public read-back recorded.                                                        |
| [31](#batch-2-entry-31) | Jacmel JCM 14K Yellow Gold Enamel Ladybug Bracelet, Multicolor, 7.25 Inches                | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [31](#batch-2-entry-31) | Jacmel JCM 14K Yellow Gold Enamel Ladybug Bracelet, Multicolor, 7.25 Inches                | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [32](#batch-2-entry-32) | HJ Italy 18K Two-Tone Gold 4 mm Sparkle Chain Necklace, 750, 9.13 g                        | Original photo       | Published; live in the 2026-12-15 profile snapshot                                                                   | `…899139`    | No per-pin public read-back recorded.                                                        |
| [32](#batch-2-entry-32) | HJ Italy 18K Two-Tone Gold 4 mm Sparkle Chain Necklace, 750, 9.13 g                        | Footer               | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [32](#batch-2-entry-32) | HJ Italy 18K Two-Tone Gold 4 mm Sparkle Chain Necklace, 750, 9.13 g                        | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [33](#batch-2-entry-33) | Authentic Vintage Effy Sterling Silver 18K Gold Diamond Half-Hoop Earrings                 | Original footer      | Listed as the original footer pin in later notes; initial 2026-12-15 snapshot said not posted. Verify before acting. | Not recorded | The source has conflicting dated status notes; no pin ID or exact publish date recorded.     |
| [33](#batch-2-entry-33) | Authentic Vintage Effy Sterling Silver 18K Gold Diamond Half-Hoop Earrings                 | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [33](#batch-2-entry-33) | Authentic Vintage Effy Sterling Silver 18K Gold Diamond Half-Hoop Earrings                 | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [34](#batch-2-entry-34) | Vintage Akoya Keshi Pearl Five-Strand Necklace, 14/20 Gold-Filled Clasp, 8 Inch Drop       | Original footer      | Listed as the original footer pin in later notes; initial 2026-12-15 snapshot said not posted. Verify before acting. | Not recorded | The source has conflicting dated status notes; no pin ID or exact publish date recorded.     |
| [34](#batch-2-entry-34) | Vintage Akoya Keshi Pearl Five-Strand Necklace, 14/20 Gold-Filled Clasp, 8 Inch Drop       | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [34](#batch-2-entry-34) | Vintage Akoya Keshi Pearl Five-Strand Necklace, 14/20 Gold-Filled Clasp, 8 Inch Drop       | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [35](#batch-2-entry-35) | Vintage World Travelers Silver Charm Bracelet, 55 g, London, Las Vegas and Munich Charms   | Original footer      | Listed as the original footer pin in later notes; initial 2026-12-15 snapshot said not posted. Verify before acting. | Not recorded | The source has conflicting dated status notes; no pin ID or exact publish date recorded.     |
| [35](#batch-2-entry-35) | Vintage World Travelers Silver Charm Bracelet, 55 g, London, Las Vegas and Munich Charms   | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [35](#batch-2-entry-35) | Vintage World Travelers Silver Charm Bracelet, 55 g, London, Las Vegas and Munich Charms   | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [36](#batch-2-entry-36) | Italian Lapis Lazuli 14K Gold Necklace, 16 Inch Chain                                      | Original footer      | Listed as the original footer pin in later notes; initial 2026-12-15 snapshot said not posted. Verify before acting. | Not recorded | The source has conflicting dated status notes; no pin ID or exact publish date recorded.     |
| [36](#batch-2-entry-36) | Italian Lapis Lazuli 14K Gold Necklace, 16 Inch Chain                                      | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [36](#batch-2-entry-36) | Italian Lapis Lazuli 14K Gold Necklace, 16 Inch Chain                                      | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [37](#batch-2-entry-37) | Sterling Silver and 18K Gold Heart Amethyst and Pink Sapphire Dangle Earrings, Signed      | Original footer      | Listed as the original footer pin in later notes; initial 2026-12-15 snapshot said not posted. Verify before acting. | Not recorded | The source has conflicting dated status notes; no pin ID or exact publish date recorded.     |
| [37](#batch-2-entry-37) | Sterling Silver and 18K Gold Heart Amethyst and Pink Sapphire Dangle Earrings, Signed      | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [37](#batch-2-entry-37) | Sterling Silver and 18K Gold Heart Amethyst and Pink Sapphire Dangle Earrings, Signed      | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [38](#batch-2-entry-38) | Lagos Sterling Silver Green Malachite Caviar Beaded Drop Earrings, 925                     | Original footer      | Listed as the original footer pin in later notes; initial 2026-12-15 snapshot said not posted. Verify before acting. | Not recorded | The source has conflicting dated status notes; no pin ID or exact publish date recorded.     |
| [38](#batch-2-entry-38) | Lagos Sterling Silver Green Malachite Caviar Beaded Drop Earrings, 925                     | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [38](#batch-2-entry-38) | Lagos Sterling Silver Green Malachite Caviar Beaded Drop Earrings, 925                     | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [39](#batch-2-entry-39) | Rare Handmade Sterling Silver Dogwood Cuff Bracelet, Signed Mountain Makers Asheville      | Original footer      | Listed as the original footer pin in later notes; initial 2026-12-15 snapshot said not posted. Verify before acting. | Not recorded | The source has conflicting dated status notes; no pin ID or exact publish date recorded.     |
| [39](#batch-2-entry-39) | Rare Handmade Sterling Silver Dogwood Cuff Bracelet, Signed Mountain Makers Asheville      | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [39](#batch-2-entry-39) | Rare Handmade Sterling Silver Dogwood Cuff Bracelet, Signed Mountain Makers Asheville      | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [40](#batch-2-entry-40) | Genuine Aquamarine Gold-Plated Bezel Faceted Stone Statement Necklace, 36 Inch             | Original footer      | Listed as the original footer pin in later notes; initial 2026-12-15 snapshot said not posted. Verify before acting. | Not recorded | The source has conflicting dated status notes; no pin ID or exact publish date recorded.     |
| [40](#batch-2-entry-40) | Genuine Aquamarine Gold-Plated Bezel Faceted Stone Statement Necklace, 36 Inch             | No footer            | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |
| [40](#batch-2-entry-40) | Genuine Aquamarine Gold-Plated Bezel Faceted Stone Statement Necklace, 36 Inch             | Footer with price    | Published (2026-12-17 campaign note).                                                                                | Not recorded | Campaign-level note says board, description, image, and alt text were read back and matched. |

### Footer experiment (three versions of each product)

Each product gets three pins that differ only in the image, to see whether the footer makes a difference. Title, description, alt text, tags, board and link are identical except for `utm_content`, which ends in the version so GA4 can tell them apart.

| Version     | Image file                | `utm_content` ends in                 |
| ----------- | ------------------------- | ------------------------------------- |
| No footer   | `<name>-no-footer.png`    | `-no-footer`                          |
| Footer only | `<name>-footer.png`       | `-footer`                             |
| With price  | `<name>-footer-price.png` | nothing added (the original pin link) |

Make the images with `tools/make_pin.py`: `--no-footer` for the photo-only pin, no `--price` for the footer without a price, `--price` for the footer with a price.

Pinterest's topic-tag box only accepts its own suggestions. A phrase it does not know is replaced by an unrelated topic when you press Enter (it turned "vintage jewelry" into "Vintage Wallpaper"), so pick the matching suggestion from the list and check the final tags before publishing.

Progress (2026-12-17): the footer experiment is posted for entries 1 to 40. Entry 1 went live on 2026-12-15. Entries 2 to 6 were posted one at a time earlier. The remaining queue (entries 7 to 40, 68 pins) was posted on 2026-12-17 after re-checking every listing (all `InStock`, prices unchanged from the 2026-12-14 check). Each new pin was read back from the public widget for board, description and image, and from its pin page for alt text, and all matched.

- Entries 2 to 22 have the original baked-price pin plus new `-no-footer` and `-footer` pins. Entries 23 to 32 have the original photo pin plus new `-footer` and `-footer-price` pins. Entries 33 to 40 have the original footer pin plus new `-no-footer` and `-footer-price` pins.
- Topic tags were not added to any pin. See [`../tags.md`](../tags.md) for the topics Pinterest accepts.
- Entry 4: the two early pins had their images swapped relative to their links. On 2026-12-17 the links were swapped to match (the pin showing the footer image now ends `-footer`, the square one ends `-no-footer`). Pinterest warned that editing a link resets that pin's Pinterest engagement metrics.
- Open: the older live pins for entries 36, 37, 39 and 40 sit on a different board from the one named in the sheet; the new pins use the sheet's board.

### How to post

These steps are retained from the campaign brief. Use the per-pin inventory above for recorded status, and recheck the listing and asset before any repost.

1. Pick the pin's **Board** below, upload the PNG from [`pins/`](.), and paste the title, description, alt text and link. Add the **Tags** as topic tags: Pinterest allows up to 10, so type each comma-separated phrase and press Enter, with no `#`.
2. Use the tagged link exactly as given. If Pinterest rejects a long link, paste it again or use the plain product URL.
3. After posting, **save** the pin to the board listed under _Also save to_ (Pinterest saves keep the same link).
4. Pins 15 to 22 are the original pins that were deleted from Pinterest and rebuilt, so post them like the rest. Their prices and stock were re-checked on 2026-12-13 (all `InStock`).
5. Pins 33 to 40 have no price on the image. Re-check that each listing is still in stock first.

### Pins

<a id="batch-2-entry-1"></a>

#### 1. Art Deco Sterling Silver Amethyst and Marcasite Pendant Necklace

- **Images:** no footer [`art-deco-amethyst-marcasite-silver-pendant-necklace-no-footer.png`](art-deco-amethyst-marcasite-silver-pendant-necklace-no-footer.png) | footer, no price [`art-deco-amethyst-marcasite-silver-pendant-necklace-footer.png`](art-deco-amethyst-marcasite-silver-pendant-necklace-footer.png) | footer with price ($75) [`art-deco-amethyst-marcasite-silver-pendant-necklace-footer-price.png`](art-deco-amethyst-marcasite-silver-pendant-necklace-footer-price.png)
- **Board:** Art Deco Jewelry | **Also save to:** Necklaces
- **Posted (2026-12-15):** no footer `…900540`, footer `…900587`, footer with price `…842349`

**Title:**

```text
Art Deco Sterling Silver Amethyst and Marcasite Pendant Necklace
```

**Description:**

```text
Art Deco sterling silver pendant necklace with a large emerald-cut amethyst in an open quatrefoil frame set with marcasites, on a sterling silver box chain with a spring-ring clasp. Chain tag stamped 925 and Italy; stamped marks on the reverse of the pendant. Pre-owned and one of a kind. More Art Deco jewelry at Rozaya Boutique, an independent San Diego vintage and fine jewelry shop.
```

**Alt text:**

```text
Silver pendant with a large rectangular purple amethyst in a frame of small dark marcasite stones, hanging on a long silver box chain over cream satin
```

**Tags:**

```text
art deco jewelry, art deco necklace, amethyst necklace, marcasite jewelry, sterling silver necklace, purple gemstone jewelry, silver pendant necklace, vintage jewelry
```

Tags actually applied to the two new pins (the only ones Pinterest accepted as real topics): Art Deco Jewelry, Amethyst, Silver Pendant.

**Link (footer with price, the original pin):**

```text
https://rozaya-boutique.com/product/artisan-art-deco-silver-large-amethyst-pendant-with-chain-signed?utm_source=pinterest&utm_medium=social&utm_campaign=art-deco&utm_content=pin-art-deco-amethyst-marcasite-silver-pendant-necklace
```

**Link (no footer):**

```text
https://rozaya-boutique.com/product/artisan-art-deco-silver-large-amethyst-pendant-with-chain-signed?utm_source=pinterest&utm_medium=social&utm_campaign=art-deco&utm_content=pin-art-deco-amethyst-marcasite-silver-pendant-necklace-no-footer
```

**Link (footer, no price):**

```text
https://rozaya-boutique.com/product/artisan-art-deco-silver-large-amethyst-pendant-with-chain-signed?utm_source=pinterest&utm_medium=social&utm_campaign=art-deco&utm_content=pin-art-deco-amethyst-marcasite-silver-pendant-necklace-footer
```

<a id="batch-2-entry-2"></a>

#### 2. Art Deco Sterling Silver Onyx

- **Image:** `pins/art-deco-onyx-marcasite-clip-on-earrings.png` (linked file `art-deco-onyx-marcasite-clip-on-earrings.png` is not present in this checkout as of 2026-12-18) ($196)
- **Board:** Art Deco Jewelry | **Also save to:** Earrings

**Title:**

```text
Art Deco Sterling Silver Onyx, Mother of Pearl and Marcasite Clip-On Earrings
```

**Description:**

```text
Art Deco-style sterling silver clip-on earrings in a bold geometric fan shape: black onyx and iridescent mother of pearl inlays, a row of marcasite stones, and a square-cut amethyst at the base. 1.5 inches long, 18.3 g. Pre-owned, one pair. More Art Deco jewelry at Rozaya Boutique, an independent San Diego vintage and fine jewelry shop.
```

**Alt text:**

```text
Pair of fan-shaped clip-on earrings with black onyx, pale mother of pearl, marcasite edging and a small purple stone, displayed on a cream fabric stand
```

**Tags:**

```text
art deco earrings, clip on earrings, onyx earrings, marcasite jewelry, sterling silver earrings, mother of pearl jewelry, amethyst earrings, vintage jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-art-deco-sterling-silver-925-onyx-amethyst-marcasite-clip-on-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=art-deco&utm_content=pin-art-deco-onyx-marcasite-clip-on-earrings
```

<a id="batch-2-entry-3"></a>

#### 3. Vintage PJP Art Deco Geometric Pendant Necklace with Black Onyx

- **Image:** `pins/pjp-art-deco-onyx-geometric-pendant-necklace.png` (linked file `pjp-art-deco-onyx-geometric-pendant-necklace.png` is not present in this checkout as of 2026-12-18) ($145)
- **Board:** Art Deco Jewelry | **Also save to:** Necklaces

**Title:**

```text
Vintage PJP Art Deco Geometric Pendant Necklace with Black Onyx, Sterling Chain
```

**Description:**

```text
Modernized Art Deco pendant with a semi-circular silver-tone base layered with a gold-tone triangle and bar, centered by a polished black onyx cabochon. Pendant 1.75 x 1.25 inches on an 18 inch rope chain with a spring-ring clasp. Pendant stamped GF and PJP; chain tag marked 925. Pre-owned and one of a kind. More Art Deco jewelry at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Geometric pendant with a half-circle silver-tone base, a gold-tone triangle and a round black onyx stone, on a thin chain over cream satin
```

**Tags:**

```text
art deco jewelry, art deco necklace, onyx necklace, black onyx pendant, geometric jewelry, pendant necklace, gold and silver jewelry, vintage jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-pjp-art-deco-geometric-pendant-sterling-silver-gold-plated-onyx?utm_source=pinterest&utm_medium=social&utm_campaign=art-deco&utm_content=pin-pjp-art-deco-onyx-geometric-pendant-necklace
```

<a id="batch-2-entry-4"></a>

#### 4. Lapis Lazuli Statement Bib Necklace

- **Image:** `pins/lapis-lazuli-fan-bib-statement-necklace.png` (linked file `lapis-lazuli-fan-bib-statement-necklace.png` is not present in this checkout as of 2026-12-18) ($245)
- **Board:** Semi-Precious Gemstone Jewelry | **Also save to:** Necklaces

**Title:**

```text
Lapis Lazuli Statement Bib Necklace, Fan-Shaped Handmade Pendant, 18 Inch
```

**Description:**

```text
Natural lapis lazuli statement necklace with five large polished teardrop and wing-shaped stones in a fan-shaped bib, showing golden pyrite inclusions and deep blue color. Strung on round lapis beads with silver-tone spacers and a lobster claw clasp. 18 inches long, 3 inch drop, 6.5 inches wide. Pre-owned and one of a kind. More gemstone jewelry at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Deep blue lapis lazuli necklace with five large polished petal-shaped stones fanned below a strand of round blue beads, on cream satin
```

**Tags:**

```text
lapis lazuli necklace, bib necklace, statement necklace, blue gemstone jewelry, gemstone necklace, natural stone jewelry, pyrite, vintage jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/lapis-lazuli-statement-necklace-blue-natural-stone-bib-beaded-bohemian-18?utm_source=pinterest&utm_medium=social&utm_campaign=semi-precious-gemstones&utm_content=pin-lapis-lazuli-fan-bib-statement-necklace
```

<a id="batch-2-entry-5"></a>

#### 5. 14K Yellow Gold and Amethyst Beaded Bracelet

- **Image:** `pins/14k-gold-amethyst-bead-bracelet.png` (linked file `14k-gold-amethyst-bead-bracelet.png` is not present in this checkout as of 2026-12-18) ($255)
- **Board:** Semi-Precious Gemstone Jewelry | **Also save to:** Bracelets

**Title:**

```text
14K Yellow Gold and Amethyst Beaded Bracelet, Purple Gemstone, 7.25 Inch
```

**Description:**

```text
Beaded bracelet of genuine round purple amethysts with polished 14K yellow gold spacer beads and a spring-ring clasp. Rich violet against warm gold; lovely worn alone or stacked. 7.25 inches long. Pre-owned and one of a kind. More gemstone jewelry at Rozaya Boutique, an independent San Diego vintage and fine jewelry shop.
```

**Alt text:**

```text
Bracelet of round purple amethyst beads alternating with small gold beads, resting over a burgundy velvet roll
```

**Tags:**

```text
amethyst bracelet, beaded bracelet, 14k gold bracelet, gemstone bracelet, purple gemstone jewelry, stacking bracelet, amethyst jewelry, vintage jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/14k-yellow-gold-amethyst-beaded-bracelet-purple-gemstone-spring-ring-7-25?utm_source=pinterest&utm_medium=social&utm_campaign=semi-precious-gemstones&utm_content=pin-14k-gold-amethyst-bead-bracelet
```

<a id="batch-2-entry-6"></a>

#### 6. Vintage Navajo Handmade Turquoise Chip Necklace with Sterling Silver

- **Image:** `pins/navajo-turquoise-chip-sterling-necklace.png` (linked file `navajo-turquoise-chip-sterling-necklace.png` is not present in this checkout as of 2026-12-18) ($245)
- **Board:** Semi-Precious Gemstone Jewelry | **Also save to:** Necklaces

**Title:**

```text
Vintage Navajo Handmade Turquoise Chip Necklace with Sterling Silver, 20 Inch
```

**Description:**

```text
Vintage Navajo handmade necklace of genuine turquoise chips in a vibrant blue with natural matrix. Tested sterling silver findings include elongated cones and a hook-and-eye closure. Graduated chips give it an organic texture. 20 inches total, 10 inch drop. Pre-owned and one of a kind. More gemstone jewelry at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Long necklace of small blue turquoise chips with dark matrix, on a cream satin bust form
```

**Tags:**

```text
turquoise necklace, navajo jewelry, native american style jewelry, turquoise chip necklace, sterling silver necklace, southwestern jewelry, gemstone necklace, vintage jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-navajo-handmade-sterling-silver-genuine-turquoise-chip-necklace-20in?utm_source=pinterest&utm_medium=social&utm_campaign=semi-precious-gemstones&utm_content=pin-navajo-turquoise-chip-sterling-necklace
```

<a id="batch-2-entry-7"></a>

#### 7. Vintage 14K Yellow Gold and Black Onyx Triple Strand Beaded Bracelet

- **Image:** `pins/14k-gold-black-onyx-triple-strand-bracelet.png` (linked file `14k-gold-black-onyx-triple-strand-bracelet.png` is not present in this checkout as of 2026-12-18) ($285)
- **Board:** Semi-Precious Gemstone Jewelry | **Also save to:** Bracelets

**Title:**

```text
Vintage 14K Yellow Gold and Black Onyx Triple Strand Beaded Bracelet, 7.5 Inch
```

**Description:**

```text
Triple strand bracelet of polished black onyx beads accented with 14K yellow gold spacers and a gold ball clasp. Deep black against lustrous gold, with movement from the multi-strand design. 7.5 inches long, 0.75 inch wide. Pre-owned and one of a kind. More gemstone jewelry at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Three strands of glossy black beads with gold spacer beads and a round gold ball clasp, on cream satin
```

**Tags:**

```text
onyx bracelet, black onyx jewelry, 14k gold bracelet, beaded bracelet, triple strand bracelet, gemstone bracelet, black and gold jewelry, vintage jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-14k-yellow-gold-black-onyx-triple-strand-beaded-bracelet-7-5-inch?utm_source=pinterest&utm_medium=social&utm_campaign=semi-precious-gemstones&utm_content=pin-14k-gold-black-onyx-triple-strand-bracelet
```

<a id="batch-2-entry-8"></a>

#### 8. Ballou Sterling Silver Dogwood Earrings and Brooch Set with 18K Gold Centers

- **Image:** `pins/ballou-sterling-dogwood-earrings-and-brooch-set.png` (linked file `ballou-sterling-dogwood-earrings-and-brooch-set.png` is not present in this checkout as of 2026-12-18) ($355)
- **Board:** Matching Jewelry Sets | **Also save to:** Earrings

**Title:**

```text
Ballou Sterling Silver Dogwood Earrings and Brooch Set with 18K Gold Centers
```

**Description:**

```text
Ballou dogwood set: a pair of stud earrings and a pendant/brooch, each a sterling silver blossom with an 18K gold center, satin finish inside and polished edges and back. 13/16 inch across. Earrings and pendant marked 925BAB18K; backs marked 925. Pre-owned, one set. More jewelry sets at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Three white sterling silver dogwood blossoms with gold centers, two small earrings and one large pendant-brooch, on cream satin
```

**Tags:**

```text
jewelry set, matching jewelry set, ballou jewelry, dogwood flower jewelry, sterling silver earrings, brooch, floral jewelry, vintage jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/sterling-silver-dogwood-earrings-and-brooch-18k-gold-flower-set-signed-rare?utm_source=pinterest&utm_medium=social&utm_campaign=jewelry-sets&utm_content=pin-ballou-sterling-dogwood-earrings-and-brooch-set
```

<a id="batch-2-entry-9"></a>

#### 9. Larimar 925 Sterling Silver Pendant and Earrings Set

- **Image:** `pins/larimar-sterling-silver-pendant-earrings-set.png` (linked file `larimar-sterling-silver-pendant-earrings-set.png` is not present in this checkout as of 2026-12-18) ($155)
- **Board:** Matching Jewelry Sets | **Also save to:** Necklaces

**Title:**

```text
Larimar 925 Sterling Silver Pendant and Earrings Set, Caribbean Blue
```

**Description:**

```text
Artisan-crafted set with a large rectangular pendant and matching oval drop earrings, genuine larimar in Caribbean blue with natural marbling, set in 925 sterling silver. Pendant 1.25 x 0.75 inches; earring drop 1 inch. Pre-owned, one set. More jewelry sets at Rozaya Boutique, an independent San Diego vintage and fine jewelry shop.
```

**Alt text:**

```text
Pale sky-blue larimar jewelry set: a large rectangular silver-framed pendant below two oval drop earrings on silver hooks
```

**Tags:**

```text
larimar jewelry, larimar necklace, jewelry set, matching jewelry set, blue gemstone jewelry, sterling silver jewelry, pendant and earrings set, gemstone jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/artisan-larimar-925-sterling-silver-pendant-and-earrings-set-caribbean-blue?utm_source=pinterest&utm_medium=social&utm_campaign=jewelry-sets&utm_content=pin-larimar-sterling-silver-pendant-earrings-set
```

<a id="batch-2-entry-10"></a>

#### 10. Blue Cubic Zirconia Flower Necklace and Earrings Set

- **Image:** `pins/blue-cz-flower-sterling-necklace-earrings-set.png` (linked file `blue-cz-flower-sterling-necklace-earrings-set.png` is not present in this checkout as of 2026-12-18) ($125)
- **Board:** Matching Jewelry Sets | **Also save to:** Earrings

**Title:**

```text
Blue Cubic Zirconia Flower Necklace and Earrings Set, Signed 925 Sterling Silver
```

**Description:**

```text
Signed 925 sterling silver set: a pendant necklace and huggie-style lever-back earrings, each with a vibrant blue cubic zirconia center inside a tiered halo of baguette and round clear cubic zirconia in a flower motif. 18 inch textured chain with lobster clasp. Pre-owned, one set. More jewelry sets at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Silver flower-shaped pendant and two matching earrings, each with a deep blue round stone ringed by clear stones, on cream satin
```

**Tags:**

```text
jewelry set, matching jewelry set, cubic zirconia jewelry, blue cz jewelry, sterling silver necklace, flower jewelry, lever back earrings, 925 silver jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/925-sterling-silver-blue-sapphire-cz-flower-necklace-and-earrings-set-signed?utm_source=pinterest&utm_medium=social&utm_campaign=jewelry-sets&utm_content=pin-blue-cz-flower-sterling-necklace-earrings-set
```

<a id="batch-2-entry-11"></a>

#### 11. 950 Sterling Silver Tiger's Eye Necklace and Earrings Set

- **Image:** `pins/tigers-eye-950-sterling-necklace-earrings-set.png` (linked file `tigers-eye-950-sterling-necklace-earrings-set.png` is not present in this checkout as of 2026-12-18) ($85)
- **Board:** Matching Jewelry Sets | **Also save to:** Necklaces

**Title:**

```text
950 Sterling Silver Tiger's Eye Necklace and Earrings Set, Modern Geometric
```

**Description:**

```text
Sterling silver 950 set: a pendant necklace and matching drop earrings with inlaid tiger's eye and iron tiger's eye in circular discs with a polished silver center. Snake chain with lobster clasp, 18 inches; pendant 1 inch; post-back earrings with ball-style drops. Pre-owned, one set. More jewelry sets at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Silver necklace with a round pendant and a pair of round drop earrings inlaid with golden-brown striped tiger's eye, shown on a burgundy bust
```

**Tags:**

```text
jewelry set, matching jewelry set, tigers eye jewelry, tigers eye necklace, 950 sterling silver, necklace and earrings set, gemstone jewelry, vintage jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/950-sterling-silver-tigers-eye-jewelry-set-necklace-pendant-earrings-modernist?utm_source=pinterest&utm_medium=social&utm_campaign=jewelry-sets&utm_content=pin-tigers-eye-950-sterling-necklace-earrings-set
```

<a id="batch-2-entry-12"></a>

#### 12. Vintage Christian Dior Gold-Plated Pave Crystal Triangle Clip-On Earrings

- **Image:** `pins/christian-dior-pave-crystal-triangle-clip-on-earrings.png` (linked file `christian-dior-pave-crystal-triangle-clip-on-earrings.png` is not present in this checkout as of 2026-12-18) ($260)
- **Board:** Signed Costume Jewelry | **Also save to:** Earrings

**Title:**

```text
Vintage Christian Dior Gold-Plated Pave Crystal Triangle Clip-On Earrings
```

**Description:**

```text
Vintage Christian Dior clip-on earrings with a triangular silhouette and gold-plated finish. The domed center is pave-set with clear crystals inside a polished gold-tone border. Hallmarked on the reverse of each clip. Pre-owned, one pair. More signed costume jewelry at Rozaya Boutique, an independent San Diego vintage and fine jewelry shop.
```

**Alt text:**

```text
Pair of gold triangular clip-on earrings filled with clear sparkling crystals, on burgundy fabric
```

**Tags:**

```text
christian dior jewelry, designer clip on earrings, signed costume jewelry, vintage designer jewelry, pave crystal earrings, gold plated earrings, triangle earrings, vintage earrings
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-christian-dior-gold-plated-pave-crystal-triangle-clip-on-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=signed-costume&utm_content=pin-christian-dior-pave-crystal-triangle-clip-on-earrings
```

<a id="batch-2-entry-13"></a>

#### 13. Vintage Ellen Designs Runway Gold-Tone Triple Heart Drop Clip-On Earrings

- **Image:** `pins/ellen-designs-gold-triple-heart-drop-clip-on-earrings.png` (linked file `ellen-designs-gold-triple-heart-drop-clip-on-earrings.png` is not present in this checkout as of 2026-12-18) ($239)
- **Board:** Signed Costume Jewelry | **Also save to:** Earrings

**Title:**

```text
Vintage Ellen Designs Runway Gold-Tone Triple Heart Drop Clip-On Earrings
```

**Description:**

```text
Vintage Ellen Designs clip-on earrings in a dramatic triple-drop silhouette: three graduated hearts with ornate, swirling repousse-style detail and a rich gold-tone finish. 2.8 inches long; top heart 1 inch wide. Pre-owned, one pair. More signed costume jewelry at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Pair of gold-tone drop earrings, each with three stacked puffy hearts with a swirling engraved pattern, against burgundy fabric
```

**Tags:**

```text
ellen designs, signed costume jewelry, clip on earrings, heart earrings, gold tone earrings, runway jewelry, vintage earrings, vintage designer jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/ellen-designs-vintage-runway-gold-tone-triple-heart-drop-clip-on-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=signed-costume&utm_content=pin-ellen-designs-gold-triple-heart-drop-clip-on-earrings
```

<a id="batch-2-entry-14"></a>

#### 14. Vintage Les Bernard Cleopatra-Style Enamel Cuff Bracelet

- **Image:** `pins/les-bernard-enamel-cleopatra-cuff-bracelet.png` (linked file `les-bernard-enamel-cleopatra-cuff-bracelet.png` is not present in this checkout as of 2026-12-18) ($101)
- **Board:** Signed Costume Jewelry | **Also save to:** Bracelets

**Title:**

```text
Vintage Les Bernard Cleopatra-Style Enamel Cuff Bracelet, Gold-Tone Black and Cream
```

**Description:**

```text
Vintage Les Bernard Inc. large cuff in a bold tapered Cleopatra-style design: vertical stripes of black and cream enamel against a textured gold-tone finish, with a brushed gold-tone interior bearing the Les Bernard Inc. hallmark. Wrist size about 6.5 to 7 inches; 2.25 inches wide. Pre-owned and one of a kind. More at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Wide gold-tone cuff bracelet with vertical black and cream enamel stripes, on cream satin
```

**Tags:**

```text
les bernard jewelry, signed costume jewelry, enamel cuff bracelet, cleopatra style jewelry, cuff bracelet, black and gold jewelry, vintage bracelet, vintage designer jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-les-bernard-large-cuff-enamel-bracelet-gold-tone-cleopatra-style?utm_source=pinterest&utm_medium=social&utm_campaign=signed-costume&utm_content=pin-les-bernard-enamel-cleopatra-cuff-bracelet
```

### Notes

- Wording follows each listing. Maker and material claims (Dior, Ballou, Les Bernard, Ellen Designs, Navajo, larimar, 14K, 18K, tiger's eye) are the listing's, not independently verified. Check them before posting.
- Alt text is a draft and has not been checked against the photos, so verify it before use.
- Source photos for these pins are in `assets/sources/`. Most carry the IPTC AI-source tag, and `tools/make_pin.py` copies that tag into each PNG.
- Victorian and Vintage Bakelite boards stay empty: the site has no Victorian products, and the only Bakelite-collection listing is titled lucite.

<a id="batch-2-entry-15"></a>

#### 15. Signed 925 Sterling Silver Statement Ring, Gold-Plated Diamond Filigree, Size 8

- **Image:** `pins/signed-925-diamond-filigree-statement-ring.png` (linked file `signed-925-diamond-filigree-statement-ring.png` is not present in this checkout as of 2026-12-18) ($385)
- **Board:** Rings | **Also save to:** Signed Costume Jewelry
- Replaces the original `001-pin.png` (that pin was deleted from Pinterest). Same photo and copy, rebuilt in the centered layout.

**Title:**

```text
Signed 925 Sterling Silver Statement Ring, Gold-Plated Diamond Filigree, Size 8
```

**Description:**

```text
Gold-plated 925 sterling silver statement ring with a large rectangular openwork filigree face, pavé-set with diamonds. Wide polished gold-tone band, stamped 925 and signed JF inside. Face 30 mm x 16 mm, band 8 mm, size 8, 15.5 g. Pre-owned, one of a kind, and photographed as it is. Find more signed sterling and statement rings at Rozaya Boutique, an independent San Diego vintage and fine jewelry shop.
```

**Alt text:**

```text
Large rectangular gold-plated sterling silver ring with looping openwork filigree and rows of pavé-set stones around the edges, on dark red velvet
```

**Tags:**

```text
statement ring, diamond ring, filigree ring, sterling silver ring, gold plated ring, signed jewelry, cocktail ring, vintage jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/antique-diamonds-gold-over-925-silver-statement-ring-size-8-designer-signed?utm_source=pinterest&utm_medium=social&utm_campaign=rings&utm_content=pin-signed-925-diamond-filigree-statement-ring
```

<a id="batch-2-entry-16"></a>

#### 16. Les Nereides Cherry Blossom Ring, Hand-Enameled Gold-Plated Adjustable, Retired

- **Image:** `pins/les-nereides-cherry-blossom-ring.png` (linked file `les-nereides-cherry-blossom-ring.png` is not present in this checkout as of 2026-12-18) ($239)
- **Board:** Rings | **Also save to:** Signed Costume Jewelry
- Rebuilt after the original pin was deleted from Pinterest; same image, centered layout.

**Title:**

```text
Les Nereides Cherry Blossom Ring, Hand-Enameled Gold-Plated Adjustable, Retired
```

**Description:**

```text
Les Nereides Cherry Blossom adjustable ring, retired and rare: hand-enameled pink blossoms with a central crystal and a small pearl, set on a textured gold-plated brass band that mimics a natural branch. The open-cuff style allows a custom fit. Pre-owned and one of a kind. More signed designer jewelry at Rozaya Boutique, an independent San Diego vintage and fine jewelry shop.
```

**Alt text:**

```text
Gold branch-shaped open ring with pink enamel cherry blossoms, one with a clear crystal center, on dark red velvet
```

**Tags:**

```text
les nereides, cherry blossom ring, enamel jewelry, flower ring, adjustable ring, gold plated ring, statement ring, retired designer jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/les-nereides-cherry-blossom-ring-gold-plated-enamel-adjustable-retired-rare?utm_source=pinterest&utm_medium=social&utm_campaign=rings&utm_content=pin-les-nereides-cherry-blossom-ring
```

<a id="batch-2-entry-17"></a>

#### 17. Zuni Sterling Silver Turquoise and Black Onyx Swirl Inlay Pendant Necklace, Marked YLR

- **Image:** `pins/zuni-turquoise-onyx-swirl-pendant-necklace.png` (linked file `zuni-turquoise-onyx-swirl-pendant-necklace.png` is not present in this checkout as of 2026-12-18) ($200)
- **Board:** Necklaces | **Also save to:** Semi-Precious Gemstone Jewelry
- Rebuilt after the original pin was deleted from Pinterest; same image, centered layout.

**Title:**

```text
Zuni Sterling Silver Turquoise and Black Onyx Swirl Inlay Pendant Necklace, Marked YLR
```

**Description:**

```text
Bright turquoise sweeps across black onyx in a bold geometric swirl, channel-inlaid in a sterling silver pendant on a slim chain. Crisp lines and vivid contrast: striking from a distance, with details worth a closer look. The reverse is marked YLR. Pre-owned and one of a kind. More gemstone jewelry at Rozaya Boutique, an independent San Diego vintage and fine jewelry shop.
```

**Alt text:**

```text
Pointed-oval silver pendant inlaid with a swirl of turquoise and black stone, hanging from a thin silver chain on cream satin
```

**Tags:**

```text
zuni jewelry, turquoise pendant, turquoise necklace, onyx jewelry, inlay jewelry, southwestern jewelry, sterling silver pendant, gemstone necklace
```

**Link:**

```text
https://rozaya-boutique.com/product/zuni-navajo-turquoise-onyx-inlay-sterling-silver-signed-pendant-necklace?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-zuni-turquoise-onyx-swirl-pendant-necklace
```

<a id="batch-2-entry-18"></a>

#### 18. Vintage Malachite Ball Drop Earrings, Solid 14K Gold, Stamped 14KP

- **Image:** `pins/malachite-ball-drop-14k-gold-earrings.png` (linked file `malachite-ball-drop-14k-gold-earrings.png` is not present in this checkout as of 2026-12-18) ($145)
- **Board:** Earrings | **Also save to:** Semi-Precious Gemstone Jewelry
- Rebuilt after the original pin was deleted from Pinterest; same image, centered layout.

**Title:**

```text
Vintage Malachite Ball Drop Earrings, Solid 14K Gold, Stamped 14KP
```

**Description:**

```text
Petite drop earrings: banded malachite balls (4 mm) swinging from solid 14K gold kidney wires stamped 14KP. American made, circa 1970s-80s. The malachite shows its natural green banding, and no two stones are alike. 15 mm long, 1.4 g total. Pre-owned, one pair. More gemstone jewelry at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Pair of small round green malachite ball earrings hanging from gold wires on a linen jewelry stand against dark red fabric
```

**Tags:**

```text
malachite earrings, 14k gold earrings, drop earrings, green gemstone jewelry, gemstone earrings, dainty earrings, small earrings, vintage earrings
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-malachite-ball-drop-earrings-solid-14k-gold-plumb-14kp-1970s-80s?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-malachite-ball-drop-14k-gold-earrings
```

<a id="batch-2-entry-19"></a>

#### 19. Sterling Silver 925 Wide Braided Rope Edge Cuff Bracelet, 18.7 g

- **Image:** `pins/sterling-silver-braided-rope-wide-cuff-bracelet.png` (linked file `sterling-silver-braided-rope-wide-cuff-bracelet.png` is not present in this checkout as of 2026-12-18) ($143)
- **Board:** Bracelets
- Rebuilt after the original pin was deleted from Pinterest; same image, centered layout.

**Title:**

```text
Sterling Silver 925 Wide Braided Rope Edge Cuff Bracelet, 18.7 g
```

**Description:**

```text
Wide open cuff bracelet in 925 sterling silver with braided rope detailing along the edges and a polished finish. Substantial in the hand and on the wrist, 18.76 g. Pre-owned and one of a kind. More silver jewelry at Rozaya Boutique, an independent San Diego vintage and fine jewelry shop.
```

**Alt text:**

```text
Wide polished sterling silver open cuff bracelet with twisted rope bands along both edges, on cream satin
```

**Tags:**

```text
sterling silver cuff, cuff bracelet, 925 silver bracelet, wide cuff bracelet, braided rope bracelet, statement bracelet, silver jewelry, pre-owned jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/sterling-silver-925-braided-rope-edge-wide-cuff-bracelet-statement-jewelry-18-7g?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-sterling-silver-braided-rope-wide-cuff-bracelet
```

<a id="batch-2-entry-20"></a>

#### 20. Vintage T. Sardelli & Sons 14K Gold Black Onyx Teardrop Earrings, Convertible 2-Way, 35 mm

- **Image:** `pins/sardelli-14k-gold-black-onyx-teardrop-earrings.png` (linked file `sardelli-14k-gold-black-onyx-teardrop-earrings.png` is not present in this checkout as of 2026-12-18) ($245)
- **Board:** Earrings
- Rebuilt after the original pin was deleted from Pinterest; same image, centered layout.

**Title:**

```text
Vintage T. Sardelli & Sons 14K Gold Black Onyx Teardrop Earrings, Convertible 2-Way, 35 mm
```

**Description:**

```text
Solid 14K yellow gold drop earrings by T. Sardelli & Sons, marked ZZ and 585: a pointed spearhead-style gold top over a glossy black teardrop (appears to be black onyx; not lab-tested). The drops detach, so the gold tops can also be worn alone. 35 mm x 15 mm, 4.5 g for the pair, post backs. Pre-owned, one pair. More fine jewelry at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Pair of long black teardrop earrings, each topped with a pointed gold spearhead, on champagne satin
```

**Tags:**

```text
14k gold earrings, black onyx earrings, drop earrings, convertible earrings, t sardelli and sons, solid gold earrings, modernist jewelry, vintage earrings
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-t-sardelli-sons-zz-14k-gold-585-black-onyx-teardrop-drop-earrings-convertible-2-way-35mm?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-sardelli-14k-gold-black-onyx-teardrop-earrings
```

<a id="batch-2-entry-21"></a>

#### 21. Miriam Haskell Vintage Purple Glass Seed Bead Torsade Necklace, Gilt Grape Leaf, Signed

- **Image:** `pins/miriam-haskell-purple-glass-torsade-necklace.png` (linked file `miriam-haskell-purple-glass-torsade-necklace.png` is not present in this checkout as of 2026-12-18) ($675)
- **Board:** Necklaces | **Also save to:** Signed Costume Jewelry
- Rebuilt after the original pin was deleted from Pinterest; same image, centered layout.

**Title:**

```text
Miriam Haskell Vintage Purple Glass Seed Bead Torsade Necklace, Gilt Grape Leaf, Signed
```

**Description:**

```text
Signed Miriam Haskell multi-strand torsade necklace of tiny amethyst-purple glass seed beads, gathered into a large gilt grape leaf focal with a smaller leaf accent and filigree bead caps. Clasp stamped MIRIAM HASKELL. 15 inches with a 7.5 inch drop, hook clasp with extender. Pre-owned and one of a kind. More signed costume jewelry at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Many strands of tiny purple glass beads twisted into a collar necklace with two gold grape leaves at the front, on champagne satin
```

**Tags:**

```text
miriam haskell, miriam haskell necklace, torsade necklace, purple beaded necklace, glass bead necklace, signed vintage jewelry, statement necklace, vintage necklace
```

**Link:**

```text
https://rozaya-boutique.com/product/miriam-haskell-vintage-purple-glass-seed-bead-torsade-necklace-gilt-grape-leaf-signed?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-miriam-haskell-purple-glass-torsade-necklace
```

<a id="batch-2-entry-22"></a>

#### 22. Julie Vos SoHo Link Necklace, 24K Gold Plate, Hammered Studded Links, Retired, 18 Inch

- **Image:** `pins/julie-vos-soho-link-necklace.png` (linked file `julie-vos-soho-link-necklace.png` is not present in this checkout as of 2026-12-18) ($495)
- **Board:** Necklaces | **Also save to:** Signed Costume Jewelry
- Rebuilt after the original pin was deleted from Pinterest; same image, centered layout.

**Title:**

```text
Julie Vos SoHo Link Necklace, 24K Gold Plate, Hammered Studded Links, Retired, 18 Inch
```

**Description:**

```text
Julie Vos SoHo line necklace, a retired design: large lightly hammered oval links in 24K gold plate over nickel-free brass, joined by studded connectors, with a granulated hook clasp and the Julie Vos hallmark. 18 inches. Pre-owned and one of a kind. More signed designer jewelry at Rozaya Boutique, an independent San Diego vintage and fine jewelry shop.
```

**Alt text:**

```text
Heavy gold necklace of large hammered round links joined by small studded connectors, laid in loops on dark red velvet
```

**Tags:**

```text
julie vos, julie vos necklace, gold link necklace, chunky chain necklace, hammered gold necklace, statement necklace, retired designer jewelry, 24k gold plated necklace
```

**Link:**

```text
https://rozaya-boutique.com/product/julie-vos-soho-link-necklace-24k-gold-plate-hammered-studded-links-retired-18-inch?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-julie-vos-soho-link-necklace
```

### Pins already posted from the listing photo (23 to 32)

These ten pins were created earlier on Pinterest directly from listing photos, under the `vintage-estate` campaign, and had no entry in this sheet. Descriptions are copied from the live pins on 2026-12-15. Their tags and titles are not recorded here because Pinterest's public data does not expose them. Pin 30's description deliberately does not name a maker: the initials stamped on the back are not legible enough to attribute the pair.

<a id="batch-2-entry-23"></a>

#### 23. Vintage 14K Yellow Gold Diamond-Cut Hoop Earrings, Made in Italy, 30 mm

- **Image:** [`pins/vintage-14k-gold-diamond-cut-italy-hoop-earrings-photo.jpg`](vintage-14k-gold-diamond-cut-italy-hoop-earrings-photo.jpg), the plain listing photo as it appears on the live pin (downloaded from Pinterest on 2026-12-15, 1200 px on the long edge).
- **Board:** Earrings | **Also save to:** not recorded
- **Price on 2026-12-15:** $425 | **Pin ID:** `…887117`

**Title:**

```text
Not recorded (Pinterest's public data does not expose pin titles)
```

**Description:**

```text
Vintage hoop earrings in 14K yellow gold, made in Italy. The large 30 mm hoops pair a sparkling diamond-cut crosshatch texture on one face with diagonal twist grooves on the other — two looks in one pair — and fasten with secure click-top snap posts. One of a kind at Rozaya Boutique.
```

**Alt text:**

```text
Pair of 14K yellow gold hoop earrings with a twisted texture, shown on deep red fabric
```

**Tags:**

```text
Not recorded (Pinterest's public data does not expose topic tags)
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-14k-yellow-gold-diamond-cut-hoop-earrings-made-in-italy-30mm-twist-texture-dci-3-2-grams?utm_source=pinterest&utm_medium=social&utm_campaign=vintage-estate&utm_content=pin-14k-diamond-cut-italy-hoop-earrings
```

<a id="batch-2-entry-24"></a>

#### 24. Heavy Sterling Silver Byzantine King's Braid Cuff Bracelet, 60 g

- **Image:** [`pins/heavy-sterling-silver-byzantine-kings-braid-cuff-bracelet-photo.jpg`](heavy-sterling-silver-byzantine-kings-braid-cuff-bracelet-photo.jpg), the plain listing photo as it appears on the live pin (downloaded from Pinterest on 2026-12-15, 1200 px on the long edge).
- **Board:** Bracelets | **Also save to:** not recorded
- **Price on 2026-12-15:** $425 | **Pin ID:** `…887096`

**Title:**

```text
Not recorded (Pinterest's public data does not expose pin titles)
```

**Description:**

```text
Corazon Latino Io Chunky Sterling Silver Cuff Bracelet showcases a heavy, oxidized King's braid design, also known as a Byzantine or fool's dilemma weave. One of a kind at Rozaya Boutique.
```

**Alt text:**

```text
Heavy oxidized sterling silver cuff bracelet in a Byzantine King's braid weave on cream satin
```

**Tags:**

```text
Not recorded (Pinterest's public data does not expose topic tags)
```

**Link:**

```text
https://rozaya-boutique.com/product/heavy-sterling-silver-byzantine-kings-braid-cuff-bracelet-60g?utm_source=pinterest&utm_medium=social&utm_campaign=vintage-estate&utm_content=pin-corazon-latino-byzantine-cuff
```

<a id="batch-2-entry-25"></a>

#### 25. Vintage 14K Gold Rhodochrosite, Pearl and Cloisonne Bead Necklace, Estate, 585 Stamped

- **Image:** [`pins/vintage-14k-gold-rhodochrosite-pearl-cloisonne-bead-necklace-photo.jpg`](vintage-14k-gold-rhodochrosite-pearl-cloisonne-bead-necklace-photo.jpg), the plain listing photo as it appears on the live pin (downloaded from Pinterest on 2026-12-15, 1200 px on the long edge).
- **Board:** Necklaces | **Also save to:** not recorded
- **Price on 2026-12-15:** $504 | **Pin ID:** `…887076`

**Title:**

```text
Not recorded (Pinterest's public data does not expose pin titles)
```

**Description:**

```text
Vintage estate necklace features a sophisticated blend of natural rhodochrosite beads, lustrous pearls, and intricate cloisonné enamel accents. The piece is crafted with 14k yellow gold components, including decorative ribbed spacers and a secure clasp stamped 585. One of a kind at Rozaya Boutique.
```

**Alt text:**

```text
Vintage beaded necklace of rhodochrosite beads, pearls and cloisonne enamel accents with 14K gold spacers, shown on a display bust
```

**Tags:**

```text
Not recorded (Pinterest's public data does not expose topic tags)
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-14k-gold-rhodochrosite-pearl-cloisonne-bead-necklace-estate-585-stamped?utm_source=pinterest&utm_medium=social&utm_campaign=vintage-estate&utm_content=pin-14k-rhodochrosite-pearl-cloisonne-necklace
```

<a id="batch-2-entry-26"></a>

#### 26. Vintage Amethyst 14K Gold Heart Pendant Necklace, Faceted Bead, Designer Signed SF

- **Image:** [`pins/vintage-amethyst-14k-gold-heart-pendant-necklace-photo.jpg`](vintage-amethyst-14k-gold-heart-pendant-necklace-photo.jpg), the plain listing photo as it appears on the live pin (downloaded from Pinterest on 2026-12-15, 1200 px on the long edge).
- **Board:** Necklaces | **Also save to:** not recorded
- **Price on 2026-12-15:** $525 | **Pin ID:** `…887031`

**Title:**

```text
Not recorded (Pinterest's public data does not expose pin titles)
```

**Description:**

```text
Vintage designer signed necklace featuring a stunning heart-shaped amethyst pendant suspended from a strand of faceted amethyst beads. The pendant bail and lobster claw clasp are crafted from 14k yellow gold, adding a luxurious touch to this romantic piece. One of a kind at Rozaya Boutique.
```

**Alt text:**

```text
Strand of faceted purple amethyst beads with a heart-shaped amethyst pendant and 14K gold clasp on cream satin
```

**Tags:**

```text
Not recorded (Pinterest's public data does not expose topic tags)
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-amethyst-14k-gold-heart-pendant-necklace-faceted-bead-designer-signed-sf?utm_source=pinterest&utm_medium=social&utm_campaign=vintage-estate&utm_content=pin-14k-amethyst-heart-bead-necklace
```

<a id="batch-2-entry-27"></a>

#### 27. Samuel Benham Handcrafted Silver and 18K Gold Gemstone Necklace, 90 g

- **Image:** [`pins/samuel-benham-silver-18k-gold-gemstone-necklace-photo.jpg`](samuel-benham-silver-18k-gold-gemstone-necklace-photo.jpg), the plain listing photo as it appears on the live pin (downloaded from Pinterest on 2026-12-15, 1200 px on the long edge).
- **Board:** Necklaces | **Also save to:** not recorded
- **Price on 2026-12-15:** $545 | **Pin ID:** `…886975`

**Title:**

```text
Not recorded (Pinterest's public data does not expose pin titles)
```

**Description:**

```text
A violet amethyst sits between two blue topaz stones in this handcrafted Samuel Benham BJC necklace. The curved centerpiece sets 18K yellow gold details against scrolling 925 sterling silver, and the woven-looking chain carries the texture all the way around. One of a kind at Rozaya Boutique.
```

**Alt text:**

```text
Samuel Benham necklace in 925 sterling silver and 18K gold with an amethyst between two blue topaz stones and a woven-look chain
```

**Tags:**

```text
Not recorded (Pinterest's public data does not expose topic tags)
```

**Link:**

```text
https://rozaya-boutique.com/product/high-end-authentic-handcrafted-samuel-benham-silver-18k-gold-gemstones-necklace-90-gramm?utm_source=pinterest&utm_medium=social&utm_campaign=vintage-estate&utm_content=pin-samuel-benham-amethyst-topaz-necklace
```

<a id="batch-2-entry-28"></a>

#### 28. Vintage 1980s 14K Yellow Gold Multi-Gemstone Swirl Ring, Size 8.75

- **Image:** [`pins/vintage-1980s-14k-gold-multi-gemstone-swirl-ring-photo.jpg`](vintage-1980s-14k-gold-multi-gemstone-swirl-ring-photo.jpg), the plain listing photo as it appears on the live pin (downloaded from Pinterest on 2026-12-15, 1200 px on the long edge).
- **Board:** Rings | **Also save to:** not recorded
- **Price on 2026-12-15:** $555 | **Pin ID:** `…886944`

**Title:**

```text
Not recorded (Pinterest's public data does not expose pin titles)
```

**Description:**

```text
A one-of-a-kind vintage ring from the 1980s in 14K yellow gold. One of a kind at Rozaya Boutique.
```

**Alt text:**

```text
Vintage 1980s 14K yellow gold swirl ring set with multi-colored gemstones on deep red fabric
```

**Tags:**

```text
Not recorded (Pinterest's public data does not expose topic tags)
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-1980s-14k-yellow-gold-multi-gemstone-swirl-ring-sapphires-emerald-diamonds-size-8-75-4-grams?utm_source=pinterest&utm_medium=social&utm_campaign=vintage-estate&utm_content=pin-1980s-14k-multi-gemstone-swirl-ring
```

<a id="batch-2-entry-29"></a>

#### 29. Vintage Graduated Black Onyx Bead Necklace, Solid 14K Gold Spacers, 25 Inch

- **Image:** [`pins/vintage-graduated-black-onyx-bead-necklace-14k-gold-spacers-photo.jpg`](vintage-graduated-black-onyx-bead-necklace-14k-gold-spacers-photo.jpg), the plain listing photo as it appears on the live pin (downloaded from Pinterest on 2026-12-15, 1200 px on the long edge).
- **Board:** Semi-Precious Gemstone Jewelry | **Also save to:** not recorded
- **Price on 2026-12-15:** $650 | **Pin ID:** `…886923`

**Title:**

```text
Not recorded (Pinterest's public data does not expose pin titles)
```

**Description:**

```text
This 25-inch vintage necklace features graduated black onyx beads, solid 14K yellow gold spacers, and a solid 14K yellow gold filigree fish-hook clasp stamped "14 KT." Polished round onyx beads graduate from small at the back to a bold center bead. One of a kind at Rozaya Boutique.
```

**Alt text:**

```text
25-inch necklace of graduated polished black onyx beads with 14K gold spacers and a filigree clasp on cream satin
```

**Tags:**

```text
Not recorded (Pinterest's public data does not expose topic tags)
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-graduated-black-onyx-bead-necklace-solid-14k-gold-spacers-filigree-clasp-25-inch?utm_source=pinterest&utm_medium=social&utm_campaign=vintage-estate&utm_content=pin-14k-black-onyx-graduated-necklace
```

<a id="batch-2-entry-30"></a>

#### 30. Vintage 14K Gold Filigree Post Earrings, Wavy Square Diamond-Cut Floral, 25 mm

- **Image:** [`pins/vintage-14k-gold-filigree-post-earrings-photo.jpg`](vintage-14k-gold-filigree-post-earrings-photo.jpg), the plain listing photo as it appears on the live pin (downloaded from Pinterest on 2026-12-15, 1200 px on the long edge).
- **Board:** Earrings | **Also save to:** not recorded
- **Price on 2026-12-15:** $655 | **Pin ID:** `…886899`

**Title:**

```text
Not recorded (Pinterest's public data does not expose pin titles)
```

**Description:**

```text
A sculptural pair of vintage earrings in solid 14K yellow gold, stamped on the back with the designer's initials (the initials are not legible enough to attribute the pair to a named maker). One of a kind at Rozaya Boutique.
```

**Alt text:**

```text
Pair of sculptural square 14K yellow gold post earrings with a floral diamond-cut texture
```

**Tags:**

```text
Not recorded (Pinterest's public data does not expose topic tags)
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-michael-anthony-14k-gold-filigree-earrings-wavy-square-diamond-cut-floral-post-earrings-25-mm?utm_source=pinterest&utm_medium=social&utm_campaign=vintage-estate&utm_content=pin-14k-floral-filigree-post-earrings
```

<a id="batch-2-entry-31"></a>

#### 31. Jacmel JCM 14K Yellow Gold Enamel Ladybug Bracelet, Multicolor, 7.25 Inches

- **Image:** [`pins/jacmel-14k-enamel-ladybug-bracelet-photo.jpg`](jacmel-14k-enamel-ladybug-bracelet-photo.jpg), the plain listing photo (a JPEG saved from the listing), used for the recreated pin.
- **Board:** Bracelets | **Also save to:** not recorded
- **Price on 2026-12-15:** $755 | **Pin ID:** `…899050`

**Title:**

```text
Not recorded (Pinterest's public data does not expose pin titles)
```

**Description:**

```text
A cheerful vintage ladybug bracelet by Jacmel Jewelry, stamped 14K JCM. One of a kind at Rozaya Boutique.
```

**Alt text:**

```text
Jacmel 14K yellow gold bracelet with multicolor enamel ladybugs on cream satin
```

**Tags:**

```text
Not recorded (Pinterest's public data does not expose topic tags)
```

**Link:**

```text
https://rozaya-boutique.com/product/jacmel-jcm-14k-yellow-gold-enamel-ladybug-bracelet-multicolor-7-25-inches-3-6-grams?utm_source=pinterest&utm_medium=social&utm_campaign=vintage-estate&utm_content=pin-jacmel-14k-enamel-ladybug-bracelet
```

<a id="batch-2-entry-32"></a>

#### 32. HJ Italy 18K Two-Tone Gold 4 mm Sparkle Chain Necklace, 750, 9.13 g

- **Image:** [`pins/hj-italy-18k-two-tone-sparkle-necklace-photo.jpg`](hj-italy-18k-two-tone-sparkle-necklace-photo.jpg), the plain listing photo (a JPEG saved from the listing), used for the recreated pin.
- **Board:** Necklaces | **Also save to:** not recorded
- **Price on 2026-12-15:** $2,225 | **Pin ID:** `…899139`

**Title:**

```text
Not recorded (Pinterest's public data does not expose pin titles)
```

**Description:**

```text
Italian-crafted 18 karat gold necklace featuring a stunning two-tone design with intricate mini beads that create a highly sparkling effect. The unique woven texture combines yellow and white gold tones, resulting in a sophisticated look that catches the light from every angle. One of a kind at Rozaya Boutique.
```

**Alt text:**

```text
Italian 18K two-tone yellow and white gold necklace with a woven mini-bead sparkle texture on deep red fabric
```

**Tags:**

```text
Not recorded (Pinterest's public data does not expose topic tags)
```

**Link:**

```text
https://rozaya-boutique.com/product/hj-italy-18k-two-tone-gold-4mm-sparkle-chain-necklace-750-9-13g?utm_source=pinterest&utm_medium=social&utm_campaign=vintage-estate&utm_content=pin-hj-italy-18k-two-tone-sparkle-necklace
```

### New pins for listings over $300 (33 to 40)

Eight in-stock listings priced over $300 had no pin on 2026-12-15. Their images carry no price, so they stay accurate if prices change. Every fact is from the listing; all are used condition. Re-check stock before posting. The alt text is a draft; no photo was checked against it, so verify it before use.

<a id="batch-2-entry-33"></a>

#### 33. Authentic Vintage Effy Sterling Silver 18K Gold Diamond Half-Hoop Earrings

- **Image:** `pins/effy-sterling-18k-gold-diamond-half-hoop-earrings.png` (linked file `effy-sterling-18k-gold-diamond-half-hoop-earrings.png` is not present in this checkout as of 2026-12-18) (no price; footer reads "One only")
- **Board:** Earrings | **Price on 2026-12-15:** $399

**Title:**

```text
Authentic Vintage Effy Sterling Silver 18K Gold Diamond Half-Hoop Earrings
```

**Description:**

```text
Authentic vintage Effy half-hoop earrings in sterling silver with 18k gold accents, scroll engraving and a pave diamond channel bordered by gold rope edges. Post backs with omega clips. 11.53 g, in excellent condition. Pre-owned and one of a kind. More designer earrings at Rozaya Boutique, an independent San Diego vintage and fine jewelry shop.
```

**Alt text:**

```text
Pair of curved half-hoop earrings in silver and gold with scroll engraving and a row of small clear stones, on cream satin
```

**Tags:**

```text
effy jewelry, effy earrings, diamond earrings, half hoop earrings, sterling silver earrings, 18k gold earrings, designer earrings, vintage earrings
```

**Link:**

```text
https://rozaya-boutique.com/product/authentic-effy-sterling-silver-18k-gold-diamonds-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-effy-sterling-18k-gold-diamond-half-hoop-earrings
```

<a id="batch-2-entry-34"></a>

#### 34. Vintage Akoya Keshi Pearl Five-Strand Necklace, 14/20 Gold-Filled Clasp, 8 Inch Drop

- **Image:** `pins/akoya-keshi-pearl-five-strand-necklace.png` (linked file `akoya-keshi-pearl-five-strand-necklace.png` is not present in this checkout as of 2026-12-18) (no price; footer reads "One only")
- **Board:** Necklaces | **Price on 2026-12-15:** $398

**Title:**

```text
Vintage Akoya Keshi Pearl Five-Strand Necklace, 14/20 Gold-Filled Clasp, 8 Inch Drop
```

**Description:**

```text
Vintage multi-strand necklace of five rows of genuine Akoya Keshi pearls, known for organic shapes and high luster. Creamy white pearls in a textured, layered drape, secured with a 14/20 gold-filled filigree fishhook clasp and matching gold-filled connectors. 8 inch drop. Pre-owned and one of a kind. More pearl jewelry at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Five strands of small creamy white pearls draped over a burgundy velvet display bust
```

**Tags:**

```text
pearl necklace, akoya pearl necklace, keshi pearls, multi strand necklace, vintage pearl necklace, bridal jewelry, gold filled jewelry, vintage necklace
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-akoya-keshi-pearl-5-strand-necklace-14-20-gold-filled-clasp-8in-drop?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-akoya-keshi-pearl-five-strand-necklace
```

<a id="batch-2-entry-35"></a>

#### 35. Vintage World Travelers Silver Charm Bracelet, 55 g, London, Las Vegas and Munich Charms

- **Image:** `pins/world-travelers-silver-charm-bracelet.png` (linked file `world-travelers-silver-charm-bracelet.png` is not present in this checkout as of 2026-12-18) (no price; footer reads "One only")
- **Board:** Bracelets | **Price on 2026-12-15:** $385

**Title:**

```text
Vintage World Travelers Silver Charm Bracelet, 55 g, London, Las Vegas and Munich Charms
```

**Description:**

```text
Vintage charm bracelet on a heavy-gauge double link chain, 55 g, carrying 22 silver charms of global destinations, including a London double-decker bus, a Munich beer stein, a Las Vegas dice coin, a Venezuela map and a San Diego palm tree. Every charm has a stamp, and many have colorful enamel or articulated details. Pre-owned and one of a kind. More vintage bracelets at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Silver charm bracelet with many travel charms, including a London double-decker bus, a beer stein and a palm tree, on cream satin
```

**Tags:**

```text
charm bracelet, vintage charm bracelet, silver charm bracelet, travel jewelry, travel gifts, enamel charms, collector jewelry, vintage bracelet
```

**Link:**

```text
https://rozaya-boutique.com/product/vintage-world-travelers-charm-bracelet-silver-55g-london-vegas-munich-more?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-world-travelers-silver-charm-bracelet
```

<a id="batch-2-entry-36"></a>

#### 36. Italian Lapis Lazuli 14K Gold Necklace, 16 Inch Chain

- **Image:** `pins/italian-lapis-lazuli-14k-gold-necklace.png` (linked file `italian-lapis-lazuli-14k-gold-necklace.png` is not present in this checkout as of 2026-12-18) (no price; footer reads "One only")
- **Board:** Necklaces | **Also save to:** Semi-Precious Gemstone Jewelry | **Price on 2026-12-15:** $375

**Title:**

```text
Italian Lapis Lazuli 14K Gold Necklace, 16 Inch Chain
```

**Description:**

```text
Six round lapis lazuli beads make a rich blue arc, broken up by small gold-colored spacers, on a fine Italian-marked 14K yellow gold chain, 16 inches long. The beaded section spans about 8 cm. Wear it against ivory or a white shirt when you want the blue to be noticed first. Pre-owned and one of a kind. More gemstone jewelry at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Fine gold chain necklace with six round deep blue lapis beads separated by small gold beads, on a cream display bust
```

**Tags:**

```text
lapis lazuli necklace, lapis jewelry, 14k gold necklace, blue gemstone jewelry, gold chain necklace, italian gold jewelry, gemstone necklace, vintage necklace
```

**Link:**

```text
https://rozaya-boutique.com/product/italian-lapis-lazuli-14k-gold-necklace-16?utm_source=pinterest&utm_medium=social&utm_campaign=semi-precious-gemstones&utm_content=pin-italian-lapis-lazuli-14k-gold-necklace
```

<a id="batch-2-entry-37"></a>

#### 37. Sterling Silver and 18K Gold Heart Amethyst and Pink Sapphire Dangle Earrings, Signed

- **Image:** `pins/amethyst-pink-sapphire-heart-dangle-earrings.png` (linked file `amethyst-pink-sapphire-heart-dangle-earrings.png` is not present in this checkout as of 2026-12-18) (no price; footer reads "One only")
- **Board:** Earrings | **Also save to:** Semi-Precious Gemstone Jewelry | **Price on 2026-12-15:** $375

**Title:**

```text
Sterling Silver and 18K Gold Heart Amethyst and Pink Sapphire Dangle Earrings, Signed
```

**Description:**

```text
Designer-signed heart drop earrings in sterling silver and 18K yellow gold. A mixed-metal rope texture border surrounds heart-cut amethyst and pink sapphire: a smaller pink heart at the post and a larger purple heart drop, with filigree cut-outs on the reverse. 1 inch drop, 9.52 g total. Pre-owned and one of a kind. More gemstone jewelry at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Pair of dangle earrings with a small pink heart stone above a larger purple heart stone, in silver and gold rope-texture frames, on cream satin
```

**Tags:**

```text
heart earrings, amethyst earrings, pink sapphire earrings, dangle earrings, sterling silver earrings, 18k gold earrings, gemstone earrings, signed jewelry
```

**Link:**

```text
https://rozaya-boutique.com/product/sterling-silver-18k-gold-heart-amethyst-and-pink-sapphire-dangle-earrings-signed?utm_source=pinterest&utm_medium=social&utm_campaign=semi-precious-gemstones&utm_content=pin-amethyst-pink-sapphire-heart-dangle-earrings
```

<a id="batch-2-entry-38"></a>

#### 38. Lagos Sterling Silver Green Malachite Caviar Beaded Drop Earrings, 925

- **Image:** `pins/lagos-malachite-caviar-drop-earrings.png` (linked file `lagos-malachite-caviar-drop-earrings.png` is not present in this checkout as of 2026-12-18) (no price; footer reads "One only")
- **Board:** Earrings | **Also save to:** Semi-Precious Gemstone Jewelry | **Price on 2026-12-15:** $355

**Title:**

```text
Lagos Sterling Silver Green Malachite Caviar Beaded Drop Earrings, 925
```

**Description:**

```text
Lagos sterling silver drop earrings with the distinctive Caviar beaded texture in a graduated hoop silhouette. A faceted green malachite stone is set in a triangular stud at the top, a vivid contrast to the polished 925 silver. Post backs. 1.5 inches long, 0.75 inch wide, 15.68 g for the pair. Pre-owned and one of a kind. More signed designer jewelry at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Pair of silver beaded oval drop earrings with a green malachite stone at the top, on cream satin
```

**Tags:**

```text
lagos earrings, lagos caviar, malachite earrings, sterling silver earrings, green gemstone jewelry, drop earrings, designer earrings, 925 silver
```

**Link:**

```text
https://rozaya-boutique.com/product/lagos-sterling-silver-green-malachite-caviar-beaded-drop-earrings-925?utm_source=pinterest&utm_medium=social&utm_campaign=semi-precious-gemstones&utm_content=pin-lagos-malachite-caviar-drop-earrings
```

<a id="batch-2-entry-39"></a>

#### 39. Rare Handmade Sterling Silver Dogwood Cuff Bracelet, Signed Mountain Makers Asheville

- **Image:** `pins/mountain-makers-dogwood-cuff-bracelet.png` (linked file `mountain-makers-dogwood-cuff-bracelet.png` is not present in this checkout as of 2026-12-18) (no price; footer reads "One only")
- **Board:** Bracelets | **Price on 2026-12-15:** $345

**Title:**

```text
Rare Handmade Sterling Silver Dogwood Cuff Bracelet, Signed Mountain Makers Asheville
```

**Description:**

```text
Rare, wide handmade sterling silver cuff with a dogwood inlay design, signed Mountain Makers Asheville. 1 inch wide, 2.5 inches in diameter, open design, 30 g. Pre-owned and one of a kind. More handmade silver at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Wide polished silver cuff bracelet decorated with dogwood flower designs, on cream satin
```

**Tags:**

```text
dogwood cuff, silver cuff bracelet, sterling silver cuff, handmade jewelry, artisan jewelry, mountain makers, asheville jewelry, vintage bracelet
```

**Link:**

```text
https://rozaya-boutique.com/product/rare-artisan-handmade-dogwood-cuff-bracelet-30gr?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-mountain-makers-dogwood-cuff-bracelet
```

<a id="batch-2-entry-40"></a>

#### 40. Genuine Aquamarine Gold-Plated Bezel Faceted Stone Statement Necklace, 36 Inch

- **Image:** `pins/aquamarine-bezel-statement-necklace.png` (linked file `aquamarine-bezel-statement-necklace.png` is not present in this checkout as of 2026-12-18) (no price; footer reads "One only")
- **Board:** Necklaces | **Also save to:** Semi-Precious Gemstone Jewelry | **Price on 2026-12-15:** $325

**Title:**

```text
Genuine Aquamarine Gold-Plated Bezel Faceted Stone Statement Necklace, 36 Inch
```

**Description:**

```text
Genuine aquamarine necklace of large, faceted oval stones in a gold-plated bezel, showing the pale blue of natural aquamarine, linked into a statement silhouette and finished with a pave-encrusted lobster clasp. 36 inches long. Pre-owned and one of a kind. More gemstone jewelry at Rozaya Boutique, San Diego.
```

**Alt text:**

```text
Long necklace of linked pale blue aquamarine stones in gold bezels with a sparkling lobster clasp, on burgundy velvet
```

**Tags:**

```text
aquamarine necklace, aquamarine jewelry, statement necklace, long necklace, blue gemstone jewelry, bezel set necklace, gold plated necklace, gemstone necklace
```

**Link:**

```text
https://rozaya-boutique.com/product/genuine-aquamarine-gold-plated-bezel-faceted-stone-statement-necklace-36-inch?utm_source=pinterest&utm_medium=social&utm_campaign=semi-precious-gemstones&utm_content=pin-aquamarine-bezel-statement-necklace
```

## Batch 3 — Listings over $200

Candidate snapshot collected 2026-12-17 from the public sitemap and product structured data; the listings were `InStock` when collected. Candidate prices below are snapshots, not current prices. The earlier product refresh recorded #47–57 in stock at candidate prices at approximately 06:59 UTC; recheck stock and price before posting.

**Batch 3 records at consolidation:** 57 products and 171 version records: 142 published with IDs, 1 Pinterest draft card observed, and 28 prepared/unpublished. The former queue file is retired; the ledger is the sole tracker. Each product has three image variants: no footer, footer, and footer with price.

### 1. Tiffany & Co Sterling Silver 925 Return to Tiffany Heart Tag Bracelet 34.5 grams

- **Product page:** <https://rozaya-boutique.com/product/tiffany-co-sterling-silver-925-return-to-tiffany-heart-tag-bracelet-34-5-grams>
- **Price snapshot:** $300 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/tiffany-co-sterling-silver-925-return-to-tiffany-heart-tag-bracel.jpg](assets/batch3/tiffany-co-sterling-silver-925-return-to-tiffany-heart-tag-bracel.jpg)
- **Pinterest title:** Heart Tag Bracelet | Tiffany & Co. sterling silver

**Description (shared by all three variants):**

> Tiffany & Co Sterling Silver 925 Return to Tiffany Heart Tag Bracelet 34.5 grams. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346994592`](https://www.pinterest.com/pin/1044553707346994592/)
- **Image:** [heart-tag-bracelet-tiffany-co-sterling-silver-no-footer.png](heart-tag-bracelet-tiffany-co-sterling-silver-no-footer.png)
- **Alt text:** Heart Tag Bracelet — Tiffany & Co. sterling silver.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** None recorded
- **Destination URL:** <https://rozaya-boutique.com/product/tiffany-co-sterling-silver-925-return-to-tiffany-heart-tag-bracelet-34-5-grams?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-heart-tag-bracelet-tiffany-co-sterling-silver-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346994620`](https://www.pinterest.com/pin/1044553707346994620/)
- **Image:** [heart-tag-bracelet-tiffany-co-sterling-silver-footer.png](heart-tag-bracelet-tiffany-co-sterling-silver-footer.png)
- **Alt text:** Heart Tag Bracelet — Tiffany & Co. sterling silver. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Bracelet`, `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/tiffany-co-sterling-silver-925-return-to-tiffany-heart-tag-bracelet-34-5-grams?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-heart-tag-bracelet-tiffany-co-sterling-silver-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346994667`](https://www.pinterest.com/pin/1044553707346994667/)
- **Image:** [heart-tag-bracelet-tiffany-co-sterling-silver-footer-price.png](heart-tag-bracelet-tiffany-co-sterling-silver-footer-price.png)
- **Alt text:** Heart Tag Bracelet — Tiffany & Co. sterling silver. Rozaya Boutique footer showing $300.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Silver Jewelry`, `Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/tiffany-co-sterling-silver-925-return-to-tiffany-heart-tag-bracelet-34-5-grams?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-heart-tag-bracelet-tiffany-co-sterling-silver-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 2. 14K Two Tone Gold Diamond Etched Hoop Earrings 585 European Designer 1.4g

- **Product page:** <https://rozaya-boutique.com/product/14k-two-tone-gold-diamond-etched-hoop-earrings-585-european-designer-1-4g>
- **Price snapshot:** $292 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/14k-two-tone-gold-diamond-etched-hoop-earrings-585-european-desig.jpg](assets/batch3/14k-two-tone-gold-diamond-etched-hoop-earrings-585-european-desig.jpg)
- **Pinterest title:** Two-Tone Hoops | Diamond-etched 14K gold

**Description (shared by all three variants):**

> European designer two-tone gold hoop earrings crafted in 14K gold and stamped 585. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Published

- **Pinterest ID:** [`1044553707346994687`](https://www.pinterest.com/pin/1044553707346994687/)
- **Image:** [two-tone-hoops-diamond-etched-14k-gold-no-footer.png](two-tone-hoops-diamond-etched-14k-gold-no-footer.png)
- **Alt text:** Two-Tone Hoops — Diamond-etched 14K gold.
- **Suggested topic:** Not set
- **Topics at publish:** `Hoop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/14k-two-tone-gold-diamond-etched-hoop-earrings-585-european-designer-1-4g?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-two-tone-hoops-diamond-etched-14k-gold-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346994699`](https://www.pinterest.com/pin/1044553707346994699/)
- **Image:** [two-tone-hoops-diamond-etched-14k-gold-footer.png](two-tone-hoops-diamond-etched-14k-gold-footer.png)
- **Alt text:** Two-Tone Hoops — Diamond-etched 14K gold. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** `Hoop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/14k-two-tone-gold-diamond-etched-hoop-earrings-585-european-designer-1-4g?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-two-tone-hoops-diamond-etched-14k-gold-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346994708`](https://www.pinterest.com/pin/1044553707346994708/)
- **Image:** [two-tone-hoops-diamond-etched-14k-gold-footer-price.png](two-tone-hoops-diamond-etched-14k-gold-footer-price.png)
- **Alt text:** Two-Tone Hoops — Diamond-etched 14K gold. Rozaya Boutique footer showing $292.
- **Suggested topic:** Not set
- **Topics at publish:** `Hoop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/14k-two-tone-gold-diamond-etched-hoop-earrings-585-european-designer-1-4g?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-two-tone-hoops-diamond-etched-14k-gold-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 3. Gold Vermeil Sterling Silver Starfish Clip On Earrings Designer Statement 19g

- **Product page:** <https://rozaya-boutique.com/product/gold-vermeil-sterling-silver-starfish-clip-on-earrings-designer-statement-19g>
- **Price snapshot:** $292 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/gold-vermeil-sterling-silver-starfish-clip-on-earrings-designer-s.jpg](assets/batch3/gold-vermeil-sterling-silver-starfish-clip-on-earrings-designer-s.jpg)
- **Pinterest title:** Starfish Clip-Ons | Gold vermeil earrings

**Description (shared by all three variants):**

> Exquisite starfish clip-on earrings crafted in sterling silver with a rich gold vermeil finish. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Published

- **Pinterest ID:** [`1044553707346995063`](https://www.pinterest.com/pin/1044553707346995063/)
- **Image:** [starfish-clip-ons-gold-vermeil-earrings-no-footer.png](starfish-clip-ons-gold-vermeil-earrings-no-footer.png)
- **Alt text:** Starfish Clip-Ons — Gold vermeil earrings.
- **Suggested topic:** Not set
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/gold-vermeil-sterling-silver-starfish-clip-on-earrings-designer-statement-19g?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-starfish-clip-ons-gold-vermeil-earrings-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346995084`](https://www.pinterest.com/pin/1044553707346995084/)
- **Image:** [starfish-clip-ons-gold-vermeil-earrings-footer.png](starfish-clip-ons-gold-vermeil-earrings-footer.png)
- **Alt text:** Starfish Clip-Ons — Gold vermeil earrings. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/gold-vermeil-sterling-silver-starfish-clip-on-earrings-designer-statement-19g?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-starfish-clip-ons-gold-vermeil-earrings-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346995103`](https://www.pinterest.com/pin/1044553707346995103/)
- **Image:** [starfish-clip-ons-gold-vermeil-earrings-footer-price.png](starfish-clip-ons-gold-vermeil-earrings-footer-price.png)
- **Alt text:** Starfish Clip-Ons — Gold vermeil earrings. Rozaya Boutique footer showing $292.
- **Suggested topic:** Not set
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/gold-vermeil-sterling-silver-starfish-clip-on-earrings-designer-statement-19g?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-starfish-clip-ons-gold-vermeil-earrings-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 4. Milross Italy 14k Gold Murano Glass Pendant Necklace Vintage 1970s Burgundy Gold

- **Product page:** <https://rozaya-boutique.com/product/milross-italy-14k-gold-murano-glass-pendant-necklace-vintage-1970s-burgundy-gold>
- **Price snapshot:** $292 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/milross-italy-14k-gold-murano-glass-pendant-necklace-vintage-1970.jpg](assets/batch3/milross-italy-14k-gold-murano-glass-pendant-necklace-vintage-1970.jpg)
- **Pinterest title:** Murano Pendant | Milross glass necklace

**Description (shared by all three variants):**

> Vintage 1970s Murano glass pendant necklace featuring a rich burgundy disc bead with shimmering gold aventurine swirls. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346995124`](https://www.pinterest.com/pin/1044553707346995124/)
- **Image:** [murano-pendant-milross-glass-necklace-no-footer.png](murano-pendant-milross-glass-necklace-no-footer.png)
- **Alt text:** Murano Pendant — Milross glass necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Vintage Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/milross-italy-14k-gold-murano-glass-pendant-necklace-vintage-1970s-burgundy-gold?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-murano-pendant-milross-glass-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346995145`](https://www.pinterest.com/pin/1044553707346995145/)
- **Image:** [murano-pendant-milross-glass-necklace-footer.png](murano-pendant-milross-glass-necklace-footer.png)
- **Alt text:** Murano Pendant — Milross glass necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Vintage Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/milross-italy-14k-gold-murano-glass-pendant-necklace-vintage-1970s-burgundy-gold?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-murano-pendant-milross-glass-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346995165`](https://www.pinterest.com/pin/1044553707346995165/)
- **Image:** [murano-pendant-milross-glass-necklace-footer-price.png](murano-pendant-milross-glass-necklace-footer-price.png)
- **Alt text:** Murano Pendant — Milross glass necklace. Rozaya Boutique footer showing $292.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Vintage Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/milross-italy-14k-gold-murano-glass-pendant-necklace-vintage-1970s-burgundy-gold?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-murano-pendant-milross-glass-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 5. Tommy Conch Sterling Silver Sea Glass Cuff Bracelet Signed T Con 950 Multi Color

- **Product page:** <https://rozaya-boutique.com/product/tommy-conch-sterling-silver-sea-glass-cuff-bracelet-signed-t-con-950-multi-color>
- **Price snapshot:** $285 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/tommy-conch-sterling-silver-sea-glass-cuff-bracelet-signed-t-con-.jpg](assets/batch3/tommy-conch-sterling-silver-sea-glass-cuff-bracelet-signed-t-con-.jpg)
- **Pinterest title:** Sea Glass Cuff | Tommy Conch bracelet

**Description (shared by all three variants):**

> Artisan sterling silver cuff bracelet featuring four distinct pieces of authentic sea glass in amber, seafoam, Kelly green, and frosted white. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346995196`](https://www.pinterest.com/pin/1044553707346995196/)
- **Image:** [sea-glass-cuff-tommy-conch-bracelet-no-footer.png](sea-glass-cuff-tommy-conch-bracelet-no-footer.png)
- **Alt text:** Sea Glass Cuff — Tommy Conch bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/tommy-conch-sterling-silver-sea-glass-cuff-bracelet-signed-t-con-950-multi-color?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-sea-glass-cuff-tommy-conch-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346995223`](https://www.pinterest.com/pin/1044553707346995223/)
- **Image:** [sea-glass-cuff-tommy-conch-bracelet-footer.png](sea-glass-cuff-tommy-conch-bracelet-footer.png)
- **Alt text:** Sea Glass Cuff — Tommy Conch bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/tommy-conch-sterling-silver-sea-glass-cuff-bracelet-signed-t-con-950-multi-color?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-sea-glass-cuff-tommy-conch-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346995238`](https://www.pinterest.com/pin/1044553707346995238/)
- **Image:** [sea-glass-cuff-tommy-conch-bracelet-footer-price.png](sea-glass-cuff-tommy-conch-bracelet-footer-price.png)
- **Alt text:** Sea Glass Cuff — Tommy Conch bracelet. Rozaya Boutique footer showing $285.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/tommy-conch-sterling-silver-sea-glass-cuff-bracelet-signed-t-con-950-multi-color?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-sea-glass-cuff-tommy-conch-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 6. Vintage 925 Sterling Silver Wave Scroll Link Collar Necklace 16.5 Inch 32 grams

- **Product page:** <https://rozaya-boutique.com/product/vintage-925-sterling-silver-wave-scroll-link-collar-necklace-16-5-inch-32-grams>
- **Price snapshot:** $285 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-925-sterling-silver-wave-scroll-link-collar-necklace-16-5.jpg](assets/batch3/vintage-925-sterling-silver-wave-scroll-link-collar-necklace-16-5.jpg)
- **Pinterest title:** Wave Collar | Sterling link necklace

**Description (shared by all three variants):**

> Sterling silver collar necklace featuring a repeating wave or scroll link design. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346995258`](https://www.pinterest.com/pin/1044553707346995258/)
- **Image:** [wave-collar-sterling-link-necklace-no-footer.png](wave-collar-sterling-link-necklace-no-footer.png)
- **Alt text:** Wave Collar — Sterling link necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-925-sterling-silver-wave-scroll-link-collar-necklace-16-5-inch-32-grams?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-wave-collar-sterling-link-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346995276`](https://www.pinterest.com/pin/1044553707346995276/)
- **Image:** [wave-collar-sterling-link-necklace-footer.png](wave-collar-sterling-link-necklace-footer.png)
- **Alt text:** Wave Collar — Sterling link necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-925-sterling-silver-wave-scroll-link-collar-necklace-16-5-inch-32-grams?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-wave-collar-sterling-link-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346995300`](https://www.pinterest.com/pin/1044553707346995300/)
- **Image:** [wave-collar-sterling-link-necklace-footer-price.png](wave-collar-sterling-link-necklace-footer-price.png)
- **Alt text:** Wave Collar — Sterling link necklace. Rozaya Boutique footer showing $285.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-925-sterling-silver-wave-scroll-link-collar-necklace-16-5-inch-32-grams?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-wave-collar-sterling-link-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 7. 14k Yellow Gold Diamond Cut Hollow Hoop Earrings Designer Signed 1g 1 Inch

- **Product page:** <https://rozaya-boutique.com/product/14k-yellow-gold-diamond-cut-hollow-hoop-earrings-designer-signed-1g-1-inch>
- **Price snapshot:** $281 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/14k-yellow-gold-diamond-cut-hollow-hoop-earrings-designer-signed-.jpg](assets/batch3/14k-yellow-gold-diamond-cut-hollow-hoop-earrings-designer-signed-.jpg)
- **Pinterest title:** Hollow Hoops | Diamond-cut 14K gold

**Description (shared by all three variants):**

> Yellow gold hoop earrings feature an intricate diamond-cut lattice design that captures light from every angle. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Published

- **Pinterest ID:** [`1044553707346995328`](https://www.pinterest.com/pin/1044553707346995328/)
- **Image:** [hollow-hoops-diamond-cut-14k-gold-no-footer.png](hollow-hoops-diamond-cut-14k-gold-no-footer.png)
- **Alt text:** Hollow Hoops — Diamond-cut 14K gold.
- **Suggested topic:** Not set
- **Topics at publish:** `Hoop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/14k-yellow-gold-diamond-cut-hollow-hoop-earrings-designer-signed-1g-1-inch?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-hollow-hoops-diamond-cut-14k-gold-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346995339`](https://www.pinterest.com/pin/1044553707346995339/)
- **Image:** [hollow-hoops-diamond-cut-14k-gold-footer.png](hollow-hoops-diamond-cut-14k-gold-footer.png)
- **Alt text:** Hollow Hoops — Diamond-cut 14K gold. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** `Hoop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/14k-yellow-gold-diamond-cut-hollow-hoop-earrings-designer-signed-1g-1-inch?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-hollow-hoops-diamond-cut-14k-gold-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346995356`](https://www.pinterest.com/pin/1044553707346995356/)
- **Image:** [hollow-hoops-diamond-cut-14k-gold-footer-price.png](hollow-hoops-diamond-cut-14k-gold-footer-price.png)
- **Alt text:** Hollow Hoops — Diamond-cut 14K gold. Rozaya Boutique footer showing $281.
- **Suggested topic:** Not set
- **Topics at publish:** `Hoop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/14k-yellow-gold-diamond-cut-hollow-hoop-earrings-designer-signed-1g-1-inch?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-hollow-hoops-diamond-cut-14k-gold-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 8. Artisan Art Deco 925 Sterling Silver Black Onyx Marcasite Flower Necklace 30"

- **Product page:** <https://rozaya-boutique.com/product/artisan-art-deco-925-sterling-silver-black-enamel-marcasite-flower-necklace-30>
- **Price snapshot:** $281 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/artisan-art-deco-925-sterling-silver-black-enamel-marcasite-flowe.jpg](assets/batch3/artisan-art-deco-925-sterling-silver-black-enamel-marcasite-flowe.jpg)
- **Pinterest title:** Marcasite Flowers | Black onyx necklace

**Description (shared by all three variants):**

> An artisan-crafted sterling silver necklace showcases a series of elegant oval links, each featuring a polished black onyx inlay. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published — 2026-12-18

- **Pinterest ID:** [`1044553707346999351`](https://www.pinterest.com/pin/1044553707346999351/)
- **Image:** [marcasite-flowers-black-onyx-necklace-no-footer.png](marcasite-flowers-black-onyx-necklace-no-footer.png)
- **Alt text:** Marcasite Flowers — Black onyx necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/artisan-art-deco-925-sterling-silver-black-enamel-marcasite-flower-necklace-30?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-marcasite-flowers-black-onyx-necklace-no-footer>
- **Public read-back:** Public HTML checks for link, description, board, and alt text passed. The footer-price screenshot also showed $281 and “Black onyx necklace.”

#### Footer — Published — 2026-12-18

- **Pinterest ID:** [`1044553707346999376`](https://www.pinterest.com/pin/1044553707346999376/)
- **Image:** [marcasite-flowers-black-onyx-necklace-footer.png](marcasite-flowers-black-onyx-necklace-footer.png)
- **Alt text:** Marcasite Flowers — Black onyx necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/artisan-art-deco-925-sterling-silver-black-enamel-marcasite-flower-necklace-30?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-marcasite-flowers-black-onyx-necklace-footer>
- **Public read-back:** Public HTML checks for link, description, board, and alt text passed. The footer-price screenshot also showed $281 and “Black onyx necklace.”

#### Footer with price — Published — 2026-12-18

- **Pinterest ID:** [`1044553707346999419`](https://www.pinterest.com/pin/1044553707346999419/)
- **Image:** [marcasite-flowers-black-onyx-necklace-footer-price.png](marcasite-flowers-black-onyx-necklace-footer-price.png)
- **Alt text:** Marcasite Flowers — Black onyx necklace. Rozaya Boutique footer showing $281.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/artisan-art-deco-925-sterling-silver-black-enamel-marcasite-flower-necklace-30?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-marcasite-flowers-black-onyx-necklace-footer-price>
- **Public read-back:** Public HTML checks for link, description, board, and alt text passed. The footer-price screenshot also showed $281 and “Black onyx necklace.”

### 9. Italian 14k Gold Filled Cloisonne Millefiori Glass Bead Necklace Red Blue Floral

- **Product page:** <https://rozaya-boutique.com/product/italian-14k-gold-filled-cloisonne-millefiori-glass-bead-necklace-red-blue-floral>
- **Price snapshot:** $281 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/italian-14k-gold-filled-cloisonne-millefiori-glass-bead-necklace-.jpg](assets/batch3/italian-14k-gold-filled-cloisonne-millefiori-glass-bead-necklace-.jpg)
- **Pinterest title:** Floral Beads | Italian glass necklace

**Description (shared by all three variants):**

> Vintage Italian handcrafted necklace featuring a vibrant combination of red seed beads and cobalt blue round glass beads. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346995376`](https://www.pinterest.com/pin/1044553707346995376/)
- **Image:** [floral-beads-italian-glass-necklace-no-footer.png](floral-beads-italian-glass-necklace-no-footer.png)
- **Alt text:** Floral Beads — Italian glass necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Vintage Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/italian-14k-gold-filled-cloisonne-millefiori-glass-bead-necklace-red-blue-floral?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-floral-beads-italian-glass-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346995389`](https://www.pinterest.com/pin/1044553707346995389/)
- **Image:** [floral-beads-italian-glass-necklace-footer.png](floral-beads-italian-glass-necklace-footer.png)
- **Alt text:** Floral Beads — Italian glass necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Vintage Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/italian-14k-gold-filled-cloisonne-millefiori-glass-bead-necklace-red-blue-floral?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-floral-beads-italian-glass-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346995407`](https://www.pinterest.com/pin/1044553707346995407/)
- **Image:** [floral-beads-italian-glass-necklace-footer-price.png](floral-beads-italian-glass-necklace-footer-price.png)
- **Alt text:** Floral Beads — Italian glass necklace. Rozaya Boutique footer showing $281.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Vintage Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/italian-14k-gold-filled-cloisonne-millefiori-glass-bead-necklace-red-blue-floral?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-floral-beads-italian-glass-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 10. Italian Handmade 925 Sterling Silver Murano Glass Gemstone Charm Bracelet Pink

- **Product page:** <https://rozaya-boutique.com/product/italian-handmade-925-sterling-silver-murano-glass-gemstone-charm-bracelet-pink>
- **Price snapshot:** $275 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/italian-handmade-925-sterling-silver-murano-glass-gemstone-charm-.jpg](assets/batch3/italian-handmade-925-sterling-silver-murano-glass-gemstone-charm-.jpg)
- **Pinterest title:** Murano Charms | Pink glass bracelet

**Description (shared by all three variants):**

> Handmade Italian charm bracelet features a stunning collection of 925 sterling silver charms, intricate glass work, and genuine gemstones. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346995422`](https://www.pinterest.com/pin/1044553707346995422/)
- **Image:** [murano-charms-pink-glass-bracelet-no-footer.png](murano-charms-pink-glass-bracelet-no-footer.png)
- **Alt text:** Murano Charms — Pink glass bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Charm Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/italian-handmade-925-sterling-silver-murano-glass-gemstone-charm-bracelet-pink?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-murano-charms-pink-glass-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346995433`](https://www.pinterest.com/pin/1044553707346995433/)
- **Image:** [murano-charms-pink-glass-bracelet-footer.png](murano-charms-pink-glass-bracelet-footer.png)
- **Alt text:** Murano Charms — Pink glass bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Charm Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/italian-handmade-925-sterling-silver-murano-glass-gemstone-charm-bracelet-pink?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-murano-charms-pink-glass-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346995445`](https://www.pinterest.com/pin/1044553707346995445/)
- **Image:** [murano-charms-pink-glass-bracelet-footer-price.png](murano-charms-pink-glass-bracelet-footer-price.png)
- **Alt text:** Murano Charms — Pink glass bracelet. Rozaya Boutique footer showing $275.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Charm Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/italian-handmade-925-sterling-silver-murano-glass-gemstone-charm-bracelet-pink?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-murano-charms-pink-glass-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 11. Navajo Lapis Lazuli Inlay Sterling Silver Bangle Bracelet

- **Product page:** <https://rozaya-boutique.com/product/navajo-lapis-lazuli-inlay-sterling-silver-bangle-bracelet>
- **Price snapshot:** $275 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/navajo-lapis-lazuli-inlay-sterling-silver-bangle-bracelet.jpg](assets/batch3/navajo-lapis-lazuli-inlay-sterling-silver-bangle-bracelet.jpg)
- **Pinterest title:** Lapis Inlay | Sterling bangle bracelet

**Description (shared by all three variants):**

> Navajo bangle bracelet features a striking inlay of natural Lapis Lazuli stones set in Sterling Silver frame. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346995457`](https://www.pinterest.com/pin/1044553707346995457/)
- **Image:** [lapis-inlay-sterling-bangle-bracelet-no-footer.png](lapis-inlay-sterling-bangle-bracelet-no-footer.png)
- **Alt text:** Lapis Inlay — Sterling bangle bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Lapis Lazuli`
- **Destination URL:** <https://rozaya-boutique.com/product/navajo-lapis-lazuli-inlay-sterling-silver-bangle-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-lapis-inlay-sterling-bangle-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346995465`](https://www.pinterest.com/pin/1044553707346995465/)
- **Image:** [lapis-inlay-sterling-bangle-bracelet-footer.png](lapis-inlay-sterling-bangle-bracelet-footer.png)
- **Alt text:** Lapis Inlay — Sterling bangle bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Lapis Lazuli`
- **Destination URL:** <https://rozaya-boutique.com/product/navajo-lapis-lazuli-inlay-sterling-silver-bangle-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-lapis-inlay-sterling-bangle-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346995471`](https://www.pinterest.com/pin/1044553707346995471/)
- **Image:** [lapis-inlay-sterling-bangle-bracelet-footer-price.png](lapis-inlay-sterling-bangle-bracelet-footer-price.png)
- **Alt text:** Lapis Inlay — Sterling bangle bracelet. Rozaya Boutique footer showing $275.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Lapis Lazuli`
- **Destination URL:** <https://rozaya-boutique.com/product/navajo-lapis-lazuli-inlay-sterling-silver-bangle-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-lapis-inlay-sterling-bangle-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 12. Navajo Sterling Silver Lapis Lazuli Turquoise Statement Necklace Large Pendant

- **Product page:** <https://rozaya-boutique.com/product/navajo-sterling-silver-lapis-lazuli-turquoise-statement-necklace-large-pendant>
- **Price snapshot:** $275 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/navajo-sterling-silver-lapis-lazuli-turquoise-statement-necklace-.jpg](assets/batch3/navajo-sterling-silver-lapis-lazuli-turquoise-statement-necklace-.jpg)
- **Pinterest title:** Lapis & Turquoise | Sterling necklace

**Description (shared by all three variants):**

> Navajo large statement necklace features a striking combination of deep blue lapis lazuli and vibrant turquoise accents set in sterling silver. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346995479`](https://www.pinterest.com/pin/1044553707346995479/)
- **Image:** [lapis-turquoise-sterling-necklace-no-footer.png](lapis-turquoise-sterling-necklace-no-footer.png)
- **Alt text:** Lapis & Turquoise — Sterling necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Lapis Lazuli`
- **Destination URL:** <https://rozaya-boutique.com/product/navajo-sterling-silver-lapis-lazuli-turquoise-statement-necklace-large-pendant?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-lapis-turquoise-sterling-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346995488`](https://www.pinterest.com/pin/1044553707346995488/)
- **Image:** [lapis-turquoise-sterling-necklace-footer.png](lapis-turquoise-sterling-necklace-footer.png)
- **Alt text:** Lapis & Turquoise — Sterling necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Lapis Lazuli`
- **Destination URL:** <https://rozaya-boutique.com/product/navajo-sterling-silver-lapis-lazuli-turquoise-statement-necklace-large-pendant?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-lapis-turquoise-sterling-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346995499`](https://www.pinterest.com/pin/1044553707346995499/)
- **Image:** [lapis-turquoise-sterling-necklace-footer-price.png](lapis-turquoise-sterling-necklace-footer-price.png)
- **Alt text:** Lapis & Turquoise — Sterling necklace. Rozaya Boutique footer showing $275.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Lapis Lazuli`
- **Destination URL:** <https://rozaya-boutique.com/product/navajo-sterling-silver-lapis-lazuli-turquoise-statement-necklace-large-pendant?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-lapis-turquoise-sterling-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 13. RARE Vakai Navajo Sterling Silver Malachite Coral Amethyst Dangle Earrings Heavy

- **Product page:** <https://rozaya-boutique.com/product/rare-vakai-navajo-sterling-silver-malachite-coral-amethyst-dangle-earrings-heavy>
- **Price snapshot:** $275 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/rare-vakai-navajo-sterling-silver-malachite-coral-amethyst-dangle.jpg](assets/batch3/rare-vakai-navajo-sterling-silver-malachite-coral-amethyst-dangle.jpg)
- **Pinterest title:** Malachite Drops | Coral and amethyst earrings

**Description (shared by all three variants):**

> Navajo artisan Vakai sterling silver dangle earrings showcase a vibrant combination of malachite, coral, and amethyst gemstones. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Published

- **Pinterest ID:** [`1044553707346995515`](https://www.pinterest.com/pin/1044553707346995515/)
- **Image:** [malachite-drops-coral-and-amethyst-earrings-no-footer.png](malachite-drops-coral-and-amethyst-earrings-no-footer.png)
- **Alt text:** Malachite Drops — Coral and amethyst earrings.
- **Suggested topic:** Not set
- **Topics at publish:** `Drop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/rare-vakai-navajo-sterling-silver-malachite-coral-amethyst-dangle-earrings-heavy?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-malachite-drops-coral-and-amethyst-earrings-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346995534`](https://www.pinterest.com/pin/1044553707346995534/)
- **Image:** [malachite-drops-coral-and-amethyst-earrings-footer.png](malachite-drops-coral-and-amethyst-earrings-footer.png)
- **Alt text:** Malachite Drops — Coral and amethyst earrings. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** `Drop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/rare-vakai-navajo-sterling-silver-malachite-coral-amethyst-dangle-earrings-heavy?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-malachite-drops-coral-and-amethyst-earrings-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346995564`](https://www.pinterest.com/pin/1044553707346995564/)
- **Image:** [malachite-drops-coral-and-amethyst-earrings-footer-price.png](malachite-drops-coral-and-amethyst-earrings-footer-price.png)
- **Alt text:** Malachite Drops — Coral and amethyst earrings. Rozaya Boutique footer showing $275.
- **Suggested topic:** Not set
- **Topics at publish:** `Drop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/rare-vakai-navajo-sterling-silver-malachite-coral-amethyst-dangle-earrings-heavy?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-malachite-drops-coral-and-amethyst-earrings-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 14. Vintage 14k Yellow Gold Real Pearl Necklace Cultured Strand 16 Inch Clasp

- **Product page:** <https://rozaya-boutique.com/product/vintage-14k-yellow-gold-real-pearl-necklace-cultured-strand-16-inch-clasp>
- **Price snapshot:** $275 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-14k-yellow-gold-real-pearl-necklace-cultured-strand-16-in.jpg](assets/batch3/vintage-14k-yellow-gold-real-pearl-necklace-cultured-strand-16-in.jpg)
- **Pinterest title:** Cultured Pearls | 16-inch strand necklace

**Description (shared by all three variants):**

> Elegant strand of genuine cultured pearls accented with 14k yellow gold spacers. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346995631`](https://www.pinterest.com/pin/1044553707346995631/)
- **Image:** [cultured-pearls-16-inch-strand-necklace-no-footer.png](cultured-pearls-16-inch-strand-necklace-no-footer.png)
- **Alt text:** Cultured Pearls — 16-inch strand necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Pearl Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-14k-yellow-gold-real-pearl-necklace-cultured-strand-16-inch-clasp?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-cultured-pearls-16-inch-strand-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346995662`](https://www.pinterest.com/pin/1044553707346995662/)
- **Image:** [cultured-pearls-16-inch-strand-necklace-footer.png](cultured-pearls-16-inch-strand-necklace-footer.png)
- **Alt text:** Cultured Pearls — 16-inch strand necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Pearl Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-14k-yellow-gold-real-pearl-necklace-cultured-strand-16-inch-clasp?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-cultured-pearls-16-inch-strand-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346995687`](https://www.pinterest.com/pin/1044553707346995687/)
- **Image:** [cultured-pearls-16-inch-strand-necklace-footer-price.png](cultured-pearls-16-inch-strand-necklace-footer-price.png)
- **Alt text:** Cultured Pearls — 16-inch strand necklace. Rozaya Boutique footer showing $275.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Pearl Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-14k-yellow-gold-real-pearl-necklace-cultured-strand-16-inch-clasp?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-cultured-pearls-16-inch-strand-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 15. Vintage Black Onyx 14k Yellow Gold Beaded Necklace 17in Long Knotted

- **Product page:** <https://rozaya-boutique.com/product/vintage-black-onyx-14k-yellow-gold-beaded-necklace-17in-long-knotted>
- **Price snapshot:** $275 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-black-onyx-14k-yellow-gold-beaded-necklace-17in-long-knot.jpg](assets/batch3/vintage-black-onyx-14k-yellow-gold-beaded-necklace-17in-long-knot.jpg)
- **Pinterest title:** Black Onyx | 17-inch knotted necklace

**Description (shared by all three variants):**

> Genuine black onyx beads and 14k yellow gold accents create a sophisticated, timeless look in this long strand necklace. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346995922`](https://www.pinterest.com/pin/1044553707346995922/)
- **Image:** [black-onyx-17-inch-knotted-necklace-no-footer.png](black-onyx-17-inch-knotted-necklace-no-footer.png)
- **Alt text:** Black Onyx — 17-inch knotted necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Onyx`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-black-onyx-14k-yellow-gold-beaded-necklace-17in-long-knotted?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-black-onyx-17-inch-knotted-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996186`](https://www.pinterest.com/pin/1044553707346996186/)
- **Image:** [black-onyx-17-inch-knotted-necklace-footer.png](black-onyx-17-inch-knotted-necklace-footer.png)
- **Alt text:** Black Onyx — 17-inch knotted necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Onyx`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-black-onyx-14k-yellow-gold-beaded-necklace-17in-long-knotted?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-black-onyx-17-inch-knotted-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996195`](https://www.pinterest.com/pin/1044553707346996195/)
- **Image:** [black-onyx-17-inch-knotted-necklace-footer-price.png](black-onyx-17-inch-knotted-necklace-footer-price.png)
- **Alt text:** Black Onyx — 17-inch knotted necklace. Rozaya Boutique footer showing $275.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Onyx`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-black-onyx-14k-yellow-gold-beaded-necklace-17in-long-knotted?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-black-onyx-17-inch-knotted-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 16. Vintage Black Onyx and Pearl Long Strand Necklace 14k 32"

- **Product page:** <https://rozaya-boutique.com/product/vintage-black-onyx-and-pearl-long-strand-necklace-14k-32>
- **Price snapshot:** $275 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-black-onyx-and-pearl-long-strand-necklace-14k-32.jpg](assets/batch3/vintage-black-onyx-and-pearl-long-strand-necklace-14k-32.jpg)
- **Pinterest title:** Onyx & Pearl | 32-inch strand necklace

**Description (shared by all three variants):**

> Vintage long strand necklace features a sophisticated combination of black onyx beads and luminous cultured freshwater pearls. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346996205`](https://www.pinterest.com/pin/1044553707346996205/)
- **Image:** [onyx-pearl-32-inch-strand-necklace-no-footer.png](onyx-pearl-32-inch-strand-necklace-no-footer.png)
- **Alt text:** Onyx & Pearl — 32-inch strand necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Pearl Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-black-onyx-and-pearl-long-strand-necklace-14k-32?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-onyx-pearl-32-inch-strand-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996209`](https://www.pinterest.com/pin/1044553707346996209/)
- **Image:** [onyx-pearl-32-inch-strand-necklace-footer.png](onyx-pearl-32-inch-strand-necklace-footer.png)
- **Alt text:** Onyx & Pearl — 32-inch strand necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Pearl Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-black-onyx-and-pearl-long-strand-necklace-14k-32?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-onyx-pearl-32-inch-strand-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996216`](https://www.pinterest.com/pin/1044553707346996216/)
- **Image:** [onyx-pearl-32-inch-strand-necklace-footer-price.png](onyx-pearl-32-inch-strand-necklace-footer-price.png)
- **Alt text:** Onyx & Pearl — 32-inch strand necklace. Rozaya Boutique footer showing $275.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Pearl Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-black-onyx-and-pearl-long-strand-necklace-14k-32?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-onyx-pearl-32-inch-strand-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 17. Sterling Silver 925 Hammered Wide Cuff Bracelet 45.6g Statement Jewelry

- **Product page:** <https://rozaya-boutique.com/product/sterling-silver-925-hammered-wide-cuff-bracelet-45-6g-statement-jewelry>
- **Price snapshot:** $272 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/sterling-silver-925-hammered-wide-cuff-bracelet-45-6g-statement-j.jpg](assets/batch3/sterling-silver-925-hammered-wide-cuff-bracelet-45-6g-statement-j.jpg)
- **Pinterest title:** Hammered Cuff | Wide sterling bracelet

**Description (shared by all three variants):**

> Sterling Silver 925 Hammered Wide Cuff Bracelet features a bold, artisanal design with a high-polish finish. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346996223`](https://www.pinterest.com/pin/1044553707346996223/)
- **Image:** [hammered-cuff-wide-sterling-bracelet-no-footer.png](hammered-cuff-wide-sterling-bracelet-no-footer.png)
- **Alt text:** Hammered Cuff — Wide sterling bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/sterling-silver-925-hammered-wide-cuff-bracelet-45-6g-statement-jewelry?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-hammered-cuff-wide-sterling-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996232`](https://www.pinterest.com/pin/1044553707346996232/)
- **Image:** [hammered-cuff-wide-sterling-bracelet-footer.png](hammered-cuff-wide-sterling-bracelet-footer.png)
- **Alt text:** Hammered Cuff — Wide sterling bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/sterling-silver-925-hammered-wide-cuff-bracelet-45-6g-statement-jewelry?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-hammered-cuff-wide-sterling-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996242`](https://www.pinterest.com/pin/1044553707346996242/)
- **Image:** [hammered-cuff-wide-sterling-bracelet-footer-price.png](hammered-cuff-wide-sterling-bracelet-footer-price.png)
- **Alt text:** Hammered Cuff — Wide sterling bracelet. Rozaya Boutique footer showing $272.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/sterling-silver-925-hammered-wide-cuff-bracelet-45-6g-statement-jewelry?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-hammered-cuff-wide-sterling-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 18. Edward Mirell Titanium Black Memory Cable Bracelet Sterling Silver Clasp 6.75in

- **Product page:** <https://rozaya-boutique.com/product/edward-mirell-titanium-black-memory-cable-bracelet-sterling-silver-clasp-6-75in>
- **Price snapshot:** $265 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/edward-mirell-titanium-black-memory-cable-bracelet-sterling-silve.jpg](assets/batch3/edward-mirell-titanium-black-memory-cable-bracelet-sterling-silve.jpg)
- **Pinterest title:** Titanium Cable | Edward Mirell bracelet

**Description (shared by all three variants):**

> Edward Mirell designer bracelet showcases a sophisticated blend of industrial strength and fine jewelry elegance. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346996258`](https://www.pinterest.com/pin/1044553707346996258/)
- **Image:** [titanium-cable-edward-mirell-bracelet-no-footer.png](titanium-cable-edward-mirell-bracelet-no-footer.png)
- **Alt text:** Titanium Cable — Edward Mirell bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/edward-mirell-titanium-black-memory-cable-bracelet-sterling-silver-clasp-6-75in?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-titanium-cable-edward-mirell-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996265`](https://www.pinterest.com/pin/1044553707346996265/)
- **Image:** [titanium-cable-edward-mirell-bracelet-footer.png](titanium-cable-edward-mirell-bracelet-footer.png)
- **Alt text:** Titanium Cable — Edward Mirell bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/edward-mirell-titanium-black-memory-cable-bracelet-sterling-silver-clasp-6-75in?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-titanium-cable-edward-mirell-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996271`](https://www.pinterest.com/pin/1044553707346996271/)
- **Image:** [titanium-cable-edward-mirell-bracelet-footer-price.png](titanium-cable-edward-mirell-bracelet-footer-price.png)
- **Alt text:** Titanium Cable — Edward Mirell bracelet. Rozaya Boutique footer showing $265.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/edward-mirell-titanium-black-memory-cable-bracelet-sterling-silver-clasp-6-75in?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-titanium-cable-edward-mirell-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 19. Retired rare find Jane Bohan Sterling Silver 18K gold pearl earrings.

- **Product page:** <https://rozaya-boutique.com/product/retired-rare-find-jane-bohan-sterling-silver-18k-gold-pearl-earrings>
- **Price snapshot:** $265 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/retired-rare-find-jane-bohan-sterling-silver-18k-gold-pearl-earri.jpg](assets/batch3/retired-rare-find-jane-bohan-sterling-silver-18k-gold-pearl-earri.jpg)
- **Pinterest title:** Jane Bohan | Pearl earrings

**Description (shared by all three variants):**

> Retired Jane Bohan dangle earrings in sterling silver and 18K gold: a scalloped silver flower stud with a polished gold dome center suspends a white oval pearl drop from a gold cone cap. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Published

- **Pinterest ID:** [`1044553707346996286`](https://www.pinterest.com/pin/1044553707346996286/)
- **Image:** [jane-bohan-pearl-earrings-no-footer.png](jane-bohan-pearl-earrings-no-footer.png)
- **Alt text:** Jane Bohan — Pearl earrings.
- **Suggested topic:** Not set
- **Topics at publish:** `Drop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/retired-rare-find-jane-bohan-sterling-silver-18k-gold-pearl-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-jane-bohan-pearl-earrings-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996296`](https://www.pinterest.com/pin/1044553707346996296/)
- **Image:** [jane-bohan-pearl-earrings-footer.png](jane-bohan-pearl-earrings-footer.png)
- **Alt text:** Jane Bohan — Pearl earrings. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** `Drop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/retired-rare-find-jane-bohan-sterling-silver-18k-gold-pearl-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-jane-bohan-pearl-earrings-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996304`](https://www.pinterest.com/pin/1044553707346996304/)
- **Image:** [jane-bohan-pearl-earrings-footer-price.png](jane-bohan-pearl-earrings-footer-price.png)
- **Alt text:** Jane Bohan — Pearl earrings. Rozaya Boutique footer showing $265.
- **Suggested topic:** Not set
- **Topics at publish:** `Drop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/retired-rare-find-jane-bohan-sterling-silver-18k-gold-pearl-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-jane-bohan-pearl-earrings-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 20. SS 18K Gold Two Tone Green Amethyst Cushion Cut J-Hoop Earrings Signed

- **Product page:** <https://rozaya-boutique.com/product/designer-ss-18k-gold-two-tone-green-amethyst-cushion-cut-j-hoop-earrings-signed>
- **Price snapshot:** $265 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/designer-ss-18k-gold-two-tone-green-amethyst-cushion-cut-j-hoop-e.jpg](assets/batch3/designer-ss-18k-gold-two-tone-green-amethyst-cushion-cut-j-hoop-e.jpg)
- **Pinterest title:** Green Amethyst | Cushion-cut J-hoop earrings

**Description (shared by all three variants):**

> Elegant two-tone J-hoop earrings featuring a cushion-cut green amethyst large stone. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Published

- **Pinterest ID:** [`1044553707346996312`](https://www.pinterest.com/pin/1044553707346996312/)
- **Image:** [green-amethyst-cushion-cut-j-hoop-earrings-no-footer.png](green-amethyst-cushion-cut-j-hoop-earrings-no-footer.png)
- **Alt text:** Green Amethyst — Cushion-cut J-hoop earrings.
- **Suggested topic:** Not set
- **Topics at publish:** `Hoop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/designer-ss-18k-gold-two-tone-green-amethyst-cushion-cut-j-hoop-earrings-signed?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-green-amethyst-cushion-cut-j-hoop-earrings-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996324`](https://www.pinterest.com/pin/1044553707346996324/)
- **Image:** [green-amethyst-cushion-cut-j-hoop-earrings-footer.png](green-amethyst-cushion-cut-j-hoop-earrings-footer.png)
- **Alt text:** Green Amethyst — Cushion-cut J-hoop earrings. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** `Hoop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/designer-ss-18k-gold-two-tone-green-amethyst-cushion-cut-j-hoop-earrings-signed?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-green-amethyst-cushion-cut-j-hoop-earrings-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996334`](https://www.pinterest.com/pin/1044553707346996334/)
- **Image:** [green-amethyst-cushion-cut-j-hoop-earrings-footer-price.png](green-amethyst-cushion-cut-j-hoop-earrings-footer-price.png)
- **Alt text:** Green Amethyst — Cushion-cut J-hoop earrings. Rozaya Boutique footer showing $265.
- **Suggested topic:** Not set
- **Topics at publish:** `Hoop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/designer-ss-18k-gold-two-tone-green-amethyst-cushion-cut-j-hoop-earrings-signed?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-green-amethyst-cushion-cut-j-hoop-earrings-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 21. Mexican Sterling Silver Malachite Cuff Bracelet 925 Hecho en Mexico TR-01 27.7g

- **Product page:** <https://rozaya-boutique.com/product/mexican-sterling-silver-malachite-cuff-bracelet-925-hecho-en-mexico-tr-01-27-7g>
- **Price snapshot:** $260 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/mexican-sterling-silver-malachite-cuff-bracelet-925-hecho-en-mexi.jpg](assets/batch3/mexican-sterling-silver-malachite-cuff-bracelet-925-hecho-en-mexi.jpg)
- **Pinterest title:** Malachite Cuff | Mexican silver bracelet

**Description (shared by all three variants):**

> Mexican sterling silver cuff bracelet showcases a vibrant oval malachite cabochon center set in a split-shank design with elegant scrollwork accents. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346996352`](https://www.pinterest.com/pin/1044553707346996352/)
- **Image:** [malachite-cuff-mexican-silver-bracelet-no-footer.png](malachite-cuff-mexican-silver-bracelet-no-footer.png)
- **Alt text:** Malachite Cuff — Mexican silver bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/mexican-sterling-silver-malachite-cuff-bracelet-925-hecho-en-mexico-tr-01-27-7g?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-malachite-cuff-mexican-silver-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996371`](https://www.pinterest.com/pin/1044553707346996371/)
- **Image:** [malachite-cuff-mexican-silver-bracelet-footer.png](malachite-cuff-mexican-silver-bracelet-footer.png)
- **Alt text:** Malachite Cuff — Mexican silver bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/mexican-sterling-silver-malachite-cuff-bracelet-925-hecho-en-mexico-tr-01-27-7g?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-malachite-cuff-mexican-silver-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996382`](https://www.pinterest.com/pin/1044553707346996382/)
- **Image:** [malachite-cuff-mexican-silver-bracelet-footer-price.png](malachite-cuff-mexican-silver-bracelet-footer-price.png)
- **Alt text:** Malachite Cuff — Mexican silver bracelet. Rozaya Boutique footer showing $260.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/mexican-sterling-silver-malachite-cuff-bracelet-925-hecho-en-mexico-tr-01-27-7g?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-malachite-cuff-mexican-silver-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 22. Rare Murano Glass Bead Necklace Gold Filled Spacers Vintage Filigree Clasp Art

- **Product page:** <https://rozaya-boutique.com/product/rare-murano-glass-bead-necklace-gold-filled-spacers-vintage-filigree-clasp-art>
- **Price snapshot:** $260 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/rare-murano-glass-bead-necklace-gold-filled-spacers-vintage-filig.jpg](assets/batch3/rare-murano-glass-bead-necklace-gold-filled-spacers-vintage-filig.jpg)
- **Pinterest title:** Murano Glass | Gold-filled spacer necklace

**Description (shared by all three variants):**

> Rare Murano glass bead necklace showcases a stunning array of artisanal techniques, making it a truly unique collectible wearable piece of art. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346996393`](https://www.pinterest.com/pin/1044553707346996393/)
- **Image:** [murano-glass-gold-filled-spacer-necklace-no-footer.png](murano-glass-gold-filled-spacer-necklace-no-footer.png)
- **Alt text:** Murano Glass — Gold-filled spacer necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Beaded Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/rare-murano-glass-bead-necklace-gold-filled-spacers-vintage-filigree-clasp-art?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-murano-glass-gold-filled-spacer-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996402`](https://www.pinterest.com/pin/1044553707346996402/)
- **Image:** [murano-glass-gold-filled-spacer-necklace-footer.png](murano-glass-gold-filled-spacer-necklace-footer.png)
- **Alt text:** Murano Glass — Gold-filled spacer necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Beaded Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/rare-murano-glass-bead-necklace-gold-filled-spacers-vintage-filigree-clasp-art?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-murano-glass-gold-filled-spacer-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996415`](https://www.pinterest.com/pin/1044553707346996415/)
- **Image:** [murano-glass-gold-filled-spacer-necklace-footer-price.png](murano-glass-gold-filled-spacer-necklace-footer-price.png)
- **Alt text:** Murano Glass — Gold-filled spacer necklace. Rozaya Boutique footer showing $260.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Beaded Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/rare-murano-glass-bead-necklace-gold-filled-spacers-vintage-filigree-clasp-art?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-murano-glass-gold-filled-spacer-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 23. Vintage Marcasite Scalloped Link Bracelet Silver Tone Art Deco Style Clasp

- **Product page:** <https://rozaya-boutique.com/product/vintage-marcasite-scalloped-link-bracelet-silver-tone-art-deco-style-clasp>
- **Price snapshot:** $260 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-marcasite-scalloped-link-bracelet-silver-tone-art-deco-st.jpg](assets/batch3/vintage-marcasite-scalloped-link-bracelet-silver-tone-art-deco-st.jpg)
- **Pinterest title:** Marcasite Links | Scalloped bracelet

**Description (shared by all three variants):**

> Vintage marcasite link bracelet crafted in a silver-tone metal with an intricate scalloped fan design. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346996424`](https://www.pinterest.com/pin/1044553707346996424/)
- **Image:** [marcasite-links-scalloped-bracelet-no-footer.png](marcasite-links-scalloped-bracelet-no-footer.png)
- **Alt text:** Marcasite Links — Scalloped bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Vintage Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-marcasite-scalloped-link-bracelet-silver-tone-art-deco-style-clasp?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-marcasite-links-scalloped-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996440`](https://www.pinterest.com/pin/1044553707346996440/)
- **Image:** [marcasite-links-scalloped-bracelet-footer.png](marcasite-links-scalloped-bracelet-footer.png)
- **Alt text:** Marcasite Links — Scalloped bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Vintage Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-marcasite-scalloped-link-bracelet-silver-tone-art-deco-style-clasp?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-marcasite-links-scalloped-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996449`](https://www.pinterest.com/pin/1044553707346996449/)
- **Image:** [marcasite-links-scalloped-bracelet-footer-price.png](marcasite-links-scalloped-bracelet-footer-price.png)
- **Alt text:** Marcasite Links — Scalloped bracelet. Rozaya Boutique footer showing $260.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Vintage Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-marcasite-scalloped-link-bracelet-silver-tone-art-deco-style-clasp?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-marcasite-links-scalloped-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 24. Vintage Sterling Silver Malachite Inlay Hinged Bangle Bracelet Geometric Green

- **Product page:** <https://rozaya-boutique.com/product/vintage-sterling-silver-malachite-inlay-hinged-bangle-bracelet-geometric-green>
- **Price snapshot:** $260 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-sterling-silver-malachite-inlay-hinged-bangle-bracelet-ge.jpg](assets/batch3/vintage-sterling-silver-malachite-inlay-hinged-bangle-bracelet-ge.jpg)
- **Pinterest title:** Malachite Inlay | Hinged bangle bracelet

**Description (shared by all three variants):**

> Stunning vintage sterling silver bangle bracelet featuring vibrant green malachite inlay in a bold, geometric modernist design. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346996459`](https://www.pinterest.com/pin/1044553707346996459/)
- **Image:** [malachite-inlay-hinged-bangle-bracelet-no-footer.png](malachite-inlay-hinged-bangle-bracelet-no-footer.png)
- **Alt text:** Malachite Inlay — Hinged bangle bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Bangles`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-sterling-silver-malachite-inlay-hinged-bangle-bracelet-geometric-green?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-malachite-inlay-hinged-bangle-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996469`](https://www.pinterest.com/pin/1044553707346996469/)
- **Image:** [malachite-inlay-hinged-bangle-bracelet-footer.png](malachite-inlay-hinged-bangle-bracelet-footer.png)
- **Alt text:** Malachite Inlay — Hinged bangle bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Bangles`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-sterling-silver-malachite-inlay-hinged-bangle-bracelet-geometric-green?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-malachite-inlay-hinged-bangle-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996476`](https://www.pinterest.com/pin/1044553707346996476/)
- **Image:** [malachite-inlay-hinged-bangle-bracelet-footer-price.png](malachite-inlay-hinged-bangle-bracelet-footer-price.png)
- **Alt text:** Malachite Inlay — Hinged bangle bracelet. Rozaya Boutique footer showing $260.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Bangles`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-sterling-silver-malachite-inlay-hinged-bangle-bracelet-geometric-green?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-malachite-inlay-hinged-bangle-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 25. Michael Hill 925 Sterling Silver Black Diamond Floral Openwork Cuff Bracelet

- **Product page:** <https://rozaya-boutique.com/product/vintage-designer-925-sterling-silver-filigree-floral-smoky-quartz-cuff-bracelet>
- **Price snapshot:** $255 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-designer-925-sterling-silver-filigree-floral-smoky-quartz.jpg](assets/batch3/vintage-designer-925-sterling-silver-filigree-floral-smoky-quartz.jpg)
- **Pinterest title:** Floral Openwork | Michael Hill cuff bracelet

**Description (shared by all three variants):**

> Michael Hill sterling silver cuff bracelet showcases an openwork floral design with three sparkling black diamonds. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346996489`](https://www.pinterest.com/pin/1044553707346996489/)
- **Image:** [floral-openwork-michael-hill-cuff-bracelet-no-footer.png](floral-openwork-michael-hill-cuff-bracelet-no-footer.png)
- **Alt text:** Floral Openwork — Michael Hill cuff bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-designer-925-sterling-silver-filigree-floral-smoky-quartz-cuff-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-floral-openwork-michael-hill-cuff-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996502`](https://www.pinterest.com/pin/1044553707346996502/)
- **Image:** [floral-openwork-michael-hill-cuff-bracelet-footer.png](floral-openwork-michael-hill-cuff-bracelet-footer.png)
- **Alt text:** Floral Openwork — Michael Hill cuff bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-designer-925-sterling-silver-filigree-floral-smoky-quartz-cuff-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-floral-openwork-michael-hill-cuff-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996521`](https://www.pinterest.com/pin/1044553707346996521/)
- **Image:** [floral-openwork-michael-hill-cuff-bracelet-footer-price.png](floral-openwork-michael-hill-cuff-bracelet-footer-price.png)
- **Alt text:** Floral Openwork — Michael Hill cuff bracelet. Rozaya Boutique footer showing $255.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-designer-925-sterling-silver-filigree-floral-smoky-quartz-cuff-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-floral-openwork-michael-hill-cuff-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 26. One-of-a-kind Vintage 925 silver 18k Gold Amethyst and diamonds large Set

- **Product page:** <https://rozaya-boutique.com/product/one-of-a-kind-vintage-925-silver-18k-gold-amethyst-and-diamonds-large-set>
- **Price snapshot:** $255 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/one-of-a-kind-vintage-925-silver-18k-gold-amethyst-and-diamonds-l.jpg](assets/batch3/one-of-a-kind-vintage-925-silver-18k-gold-amethyst-and-diamonds-l.jpg)
- **Pinterest title:** Amethyst Set | Ring, pendant and earrings

**Description (shared by all three variants):**

> Absolutely unique and one of a kind, stunning designer signed vintage 925 silver and 18k gold jewelry set featuring a ring, pendant, and clip-on earrings. See more photos and details at Rozaya Boutique.

- **Board:** Matching Jewelry Sets

#### No footer — Published

- **Pinterest ID:** [`1044553707346996542`](https://www.pinterest.com/pin/1044553707346996542/)
- **Image:** [amethyst-set-ring-pendant-and-earrings-no-footer.png](amethyst-set-ring-pendant-and-earrings-no-footer.png)
- **Alt text:** Amethyst Set — Ring, pendant and earrings.
- **Suggested topic:** Not set
- **Topics at publish:** `Amethyst`
- **Destination URL:** <https://rozaya-boutique.com/product/one-of-a-kind-vintage-925-silver-18k-gold-amethyst-and-diamonds-large-set?utm_source=pinterest&utm_medium=social&utm_campaign=sets&utm_content=pin-amethyst-set-ring-pendant-and-earrings-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996554`](https://www.pinterest.com/pin/1044553707346996554/)
- **Image:** [amethyst-set-ring-pendant-and-earrings-footer.png](amethyst-set-ring-pendant-and-earrings-footer.png)
- **Alt text:** Amethyst Set — Ring, pendant and earrings. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** `Amethyst`
- **Destination URL:** <https://rozaya-boutique.com/product/one-of-a-kind-vintage-925-silver-18k-gold-amethyst-and-diamonds-large-set?utm_source=pinterest&utm_medium=social&utm_campaign=sets&utm_content=pin-amethyst-set-ring-pendant-and-earrings-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996560`](https://www.pinterest.com/pin/1044553707346996560/)
- **Image:** [amethyst-set-ring-pendant-and-earrings-footer-price.png](amethyst-set-ring-pendant-and-earrings-footer-price.png)
- **Alt text:** Amethyst Set — Ring, pendant and earrings. Rozaya Boutique footer showing $255.
- **Suggested topic:** Not set
- **Topics at publish:** `Amethyst`
- **Destination URL:** <https://rozaya-boutique.com/product/one-of-a-kind-vintage-925-silver-18k-gold-amethyst-and-diamonds-large-set?utm_source=pinterest&utm_medium=social&utm_campaign=sets&utm_content=pin-amethyst-set-ring-pendant-and-earrings-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 27. French Kande Black Faceted Onyx Silver Brass Medallion Stretch Bracelet

- **Product page:** <https://rozaya-boutique.com/product/french-kande-black-faceted-onyx-silver-brass-medallion-stretch-bracelet>
- **Price snapshot:** $250 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/french-kande-black-faceted-onyx-silver-brass-medallion-stretch-br.jpg](assets/batch3/french-kande-black-faceted-onyx-silver-brass-medallion-stretch-br.jpg)
- **Pinterest title:** Onyx Medallion | French Kande bracelet

**Description (shared by all three variants):**

> French Kande rare fashion bracelet features two rows of heavy, faceted black onyx beads. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346996589`](https://www.pinterest.com/pin/1044553707346996589/)
- **Image:** [onyx-medallion-french-kande-bracelet-no-footer.png](onyx-medallion-french-kande-bracelet-no-footer.png)
- **Alt text:** Onyx Medallion — French Kande bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Onyx`
- **Destination URL:** <https://rozaya-boutique.com/product/french-kande-black-faceted-onyx-silver-brass-medallion-stretch-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-onyx-medallion-french-kande-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996602`](https://www.pinterest.com/pin/1044553707346996602/)
- **Image:** [onyx-medallion-french-kande-bracelet-footer.png](onyx-medallion-french-kande-bracelet-footer.png)
- **Alt text:** Onyx Medallion — French Kande bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Onyx`
- **Destination URL:** <https://rozaya-boutique.com/product/french-kande-black-faceted-onyx-silver-brass-medallion-stretch-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-onyx-medallion-french-kande-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996608`](https://www.pinterest.com/pin/1044553707346996608/)
- **Image:** [onyx-medallion-french-kande-bracelet-footer-price.png](onyx-medallion-french-kande-bracelet-footer-price.png)
- **Alt text:** Onyx Medallion — French Kande bracelet. Rozaya Boutique footer showing $250.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Onyx`
- **Destination URL:** <https://rozaya-boutique.com/product/french-kande-black-faceted-onyx-silver-brass-medallion-stretch-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-onyx-medallion-french-kande-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 28. Retired Niko Beth Silver Rutilated Quartz and Onyx Bracelet

- **Product page:** <https://rozaya-boutique.com/product/retired-niko-beth-silver-rutilated-quartz-and-onyx-bracelet>
- **Price snapshot:** $250 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/retired-niko-beth-silver-rutilated-quartz-and-onyx-bracelet.jpg](assets/batch3/retired-niko-beth-silver-rutilated-quartz-and-onyx-bracelet.jpg)
- **Pinterest title:** Rutilated Quartz | Niko Beth onyx bracelet

**Description (shared by all three variants):**

> Retired Niko Beth modernist cuff bracelet in sterling silver. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346996619`](https://www.pinterest.com/pin/1044553707346996619/)
- **Image:** [rutilated-quartz-niko-beth-onyx-bracelet-no-footer.png](rutilated-quartz-niko-beth-onyx-bracelet-no-footer.png)
- **Alt text:** Rutilated Quartz — Niko Beth onyx bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/retired-niko-beth-silver-rutilated-quartz-and-onyx-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-rutilated-quartz-niko-beth-onyx-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996632`](https://www.pinterest.com/pin/1044553707346996632/)
- **Image:** [rutilated-quartz-niko-beth-onyx-bracelet-footer.png](rutilated-quartz-niko-beth-onyx-bracelet-footer.png)
- **Alt text:** Rutilated Quartz — Niko Beth onyx bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/retired-niko-beth-silver-rutilated-quartz-and-onyx-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-rutilated-quartz-niko-beth-onyx-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996653`](https://www.pinterest.com/pin/1044553707346996653/)
- **Image:** [rutilated-quartz-niko-beth-onyx-bracelet-footer-price.png](rutilated-quartz-niko-beth-onyx-bracelet-footer-price.png)
- **Alt text:** Rutilated Quartz — Niko Beth onyx bracelet. Rozaya Boutique footer showing $250.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/retired-niko-beth-silver-rutilated-quartz-and-onyx-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-rutilated-quartz-niko-beth-onyx-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 29. HG Israel 925 Sterling Silver Grey Pearl Swirl Textured Cuff Bracelet.

- **Product page:** <https://rozaya-boutique.com/product/hg-israel-925-sterling-silver-grey-pearl-swirl-textured-cuff-bracelet>
- **Price snapshot:** $245 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/hg-israel-925-sterling-silver-grey-pearl-swirl-textured-cuff-brac.jpg](assets/batch3/hg-israel-925-sterling-silver-grey-pearl-swirl-textured-cuff-brac.jpg)
- **Pinterest title:** Grey Pearl Cuff | Textured silver bracelet

**Description (shared by all three variants):**

> Sterling silver cuff bracelet handcrafted in Israel features a striking swirl design centered around a luminous grey pearl. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346996664`](https://www.pinterest.com/pin/1044553707346996664/)
- **Image:** [grey-pearl-cuff-textured-silver-bracelet-no-footer.png](grey-pearl-cuff-textured-silver-bracelet-no-footer.png)
- **Alt text:** Grey Pearl Cuff — Textured silver bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/hg-israel-925-sterling-silver-grey-pearl-swirl-textured-cuff-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-grey-pearl-cuff-textured-silver-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996675`](https://www.pinterest.com/pin/1044553707346996675/)
- **Image:** [grey-pearl-cuff-textured-silver-bracelet-footer.png](grey-pearl-cuff-textured-silver-bracelet-footer.png)
- **Alt text:** Grey Pearl Cuff — Textured silver bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/hg-israel-925-sterling-silver-grey-pearl-swirl-textured-cuff-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-grey-pearl-cuff-textured-silver-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996691`](https://www.pinterest.com/pin/1044553707346996691/)
- **Image:** [grey-pearl-cuff-textured-silver-bracelet-footer-price.png](grey-pearl-cuff-textured-silver-bracelet-footer-price.png)
- **Alt text:** Grey Pearl Cuff — Textured silver bracelet. Rozaya Boutique footer showing $245.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/hg-israel-925-sterling-silver-grey-pearl-swirl-textured-cuff-bracelet?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-grey-pearl-cuff-textured-silver-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 30. Judith Ripka Sterling Silver Black Spinel Pave Rope Border Omega Stud Earrings

- **Product page:** <https://rozaya-boutique.com/product/judith-ripka-sterling-silver-black-spinel-pave-rope-border-omega-stud-earrings>
- **Price snapshot:** $245 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/judith-ripka-sterling-silver-black-spinel-pave-rope-border-omega-.jpg](assets/batch3/judith-ripka-sterling-silver-black-spinel-pave-rope-border-omega-.jpg)
- **Pinterest title:** Black Spinel | Judith Ripka stud earrings

**Description (shared by all three variants):**

> Judith Ripka sterling silver stud earrings showcase a sophisticated textured rope border surrounding a cluster of pavé-set black spinel stones. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Published

- **Pinterest ID:** [`1044553707346996711`](https://www.pinterest.com/pin/1044553707346996711/)
- **Image:** [black-spinel-judith-ripka-stud-earrings-no-footer.png](black-spinel-judith-ripka-stud-earrings-no-footer.png)
- **Alt text:** Black Spinel — Judith Ripka stud earrings.
- **Suggested topic:** Not set
- **Topics at publish:** `Stud Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/judith-ripka-sterling-silver-black-spinel-pave-rope-border-omega-stud-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-black-spinel-judith-ripka-stud-earrings-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996723`](https://www.pinterest.com/pin/1044553707346996723/)
- **Image:** [black-spinel-judith-ripka-stud-earrings-footer.png](black-spinel-judith-ripka-stud-earrings-footer.png)
- **Alt text:** Black Spinel — Judith Ripka stud earrings. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** `Stud Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/judith-ripka-sterling-silver-black-spinel-pave-rope-border-omega-stud-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-black-spinel-judith-ripka-stud-earrings-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996747`](https://www.pinterest.com/pin/1044553707346996747/)
- **Image:** [black-spinel-judith-ripka-stud-earrings-footer-price.png](black-spinel-judith-ripka-stud-earrings-footer-price.png)
- **Alt text:** Black Spinel — Judith Ripka stud earrings. Rozaya Boutique footer showing $245.
- **Suggested topic:** Not set
- **Topics at publish:** `Stud Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/judith-ripka-sterling-silver-black-spinel-pave-rope-border-omega-stud-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-black-spinel-judith-ripka-stud-earrings-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 31. Larimar Natural Gemstone Sterling Silver 925 Oval Cabochon Necklace Blue White

- **Product page:** <https://rozaya-boutique.com/product/larimar-natural-gemstone-sterling-silver-925-oval-cabochon-necklace-blue-white>
- **Price snapshot:** $245 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/larimar-natural-gemstone-sterling-silver-925-oval-cabochon-neckla.jpg](assets/batch3/larimar-natural-gemstone-sterling-silver-925-oval-cabochon-neckla.jpg)
- **Pinterest title:** Oval Larimar | Sterling silver necklace

**Description (shared by all three variants):**

> Natural Larimar stones are featured in this stunning sterling silver necklace, showcasing five oval cabochons with unique blue and white marbling. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346996766`](https://www.pinterest.com/pin/1044553707346996766/)
- **Image:** [oval-larimar-sterling-silver-necklace-no-footer.png](oval-larimar-sterling-silver-necklace-no-footer.png)
- **Alt text:** Oval Larimar — Sterling silver necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/larimar-natural-gemstone-sterling-silver-925-oval-cabochon-necklace-blue-white?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-oval-larimar-sterling-silver-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996785`](https://www.pinterest.com/pin/1044553707346996785/)
- **Image:** [oval-larimar-sterling-silver-necklace-footer.png](oval-larimar-sterling-silver-necklace-footer.png)
- **Alt text:** Oval Larimar — Sterling silver necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/larimar-natural-gemstone-sterling-silver-925-oval-cabochon-necklace-blue-white?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-oval-larimar-sterling-silver-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996801`](https://www.pinterest.com/pin/1044553707346996801/)
- **Image:** [oval-larimar-sterling-silver-necklace-footer-price.png](oval-larimar-sterling-silver-necklace-footer-price.png)
- **Alt text:** Oval Larimar — Sterling silver necklace. Rozaya Boutique footer showing $245.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/larimar-natural-gemstone-sterling-silver-925-oval-cabochon-necklace-blue-white?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-oval-larimar-sterling-silver-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 32. Real Pearl 8 Strand Bracelet 925 Sterling Silver Clasp Statement

- **Product page:** <https://rozaya-boutique.com/product/real-pearl-8-strand-bracelet-925-sterling-silver-clasp-statement>
- **Price snapshot:** $245 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/real-pearl-8-strand-bracelet-925-sterling-silver-clasp-statement.jpg](assets/batch3/real-pearl-8-strand-bracelet-925-sterling-silver-clasp-statement.jpg)
- **Pinterest title:** Eight Pearl Strands | Silver clasp bracelet

**Description (shared by all three variants):**

> Exquisite multi-strand statement bracelet featuring eight rows of genuine freshwater pearls with a beautiful creamy white luster. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346996818`](https://www.pinterest.com/pin/1044553707346996818/)
- **Image:** [eight-pearl-strands-silver-clasp-bracelet-no-footer.png](eight-pearl-strands-silver-clasp-bracelet-no-footer.png)
- **Alt text:** Eight Pearl Strands — Silver clasp bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Pearl Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/real-pearl-8-strand-bracelet-925-sterling-silver-clasp-statement?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-eight-pearl-strands-silver-clasp-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996835`](https://www.pinterest.com/pin/1044553707346996835/)
- **Image:** [eight-pearl-strands-silver-clasp-bracelet-footer.png](eight-pearl-strands-silver-clasp-bracelet-footer.png)
- **Alt text:** Eight Pearl Strands — Silver clasp bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Pearl Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/real-pearl-8-strand-bracelet-925-sterling-silver-clasp-statement?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-eight-pearl-strands-silver-clasp-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996846`](https://www.pinterest.com/pin/1044553707346996846/)
- **Image:** [eight-pearl-strands-silver-clasp-bracelet-footer-price.png](eight-pearl-strands-silver-clasp-bracelet-footer-price.png)
- **Alt text:** Eight Pearl Strands — Silver clasp bracelet. Rozaya Boutique footer showing $245.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Pearl Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/real-pearl-8-strand-bracelet-925-sterling-silver-clasp-statement?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-eight-pearl-strands-silver-clasp-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 33. Vintage 14k Gold Silver Diamond Etched Sphere Drop Earrings Designer Stamped

- **Product page:** <https://rozaya-boutique.com/product/vintage-14k-gold-silver-diamond-etched-sphere-drop-earrings-designer-stamped>
- **Price snapshot:** $245 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-14k-gold-silver-diamond-etched-sphere-drop-earrings-desig.jpg](assets/batch3/vintage-14k-gold-silver-diamond-etched-sphere-drop-earrings-desig.jpg)
- **Pinterest title:** Sphere Drops | Diamond-etched earrings

**Description (shared by all three variants):**

> Vintage designer drop earrings crafted with 14k gold leverback closures and distinctive diamond-etched silver-tone spheres. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Published

- **Pinterest ID:** [`1044553707346996871`](https://www.pinterest.com/pin/1044553707346996871/)
- **Image:** [sphere-drops-diamond-etched-earrings-no-footer.png](sphere-drops-diamond-etched-earrings-no-footer.png)
- **Alt text:** Sphere Drops — Diamond-etched earrings.
- **Suggested topic:** Not set
- **Topics at publish:** `Drop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-14k-gold-silver-diamond-etched-sphere-drop-earrings-designer-stamped?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-sphere-drops-diamond-etched-earrings-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996886`](https://www.pinterest.com/pin/1044553707346996886/)
- **Image:** [sphere-drops-diamond-etched-earrings-footer.png](sphere-drops-diamond-etched-earrings-footer.png)
- **Alt text:** Sphere Drops — Diamond-etched earrings. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** `Drop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-14k-gold-silver-diamond-etched-sphere-drop-earrings-designer-stamped?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-sphere-drops-diamond-etched-earrings-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996903`](https://www.pinterest.com/pin/1044553707346996903/)
- **Image:** [sphere-drops-diamond-etched-earrings-footer-price.png](sphere-drops-diamond-etched-earrings-footer-price.png)
- **Alt text:** Sphere Drops — Diamond-etched earrings. Rozaya Boutique footer showing $245.
- **Suggested topic:** Not set
- **Topics at publish:** `Drop Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-14k-gold-silver-diamond-etched-sphere-drop-earrings-designer-stamped?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-sphere-drops-diamond-etched-earrings-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 34. Vintage Artisan SS 925 Garnet Bead Cabochon Fringe Drop Necklace 16"

- **Product page:** <https://rozaya-boutique.com/product/vintage-artisan-ss-925-garnet-bead-cabochon-fringe-drop-necklace-16>
- **Price snapshot:** $245 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-artisan-ss-925-garnet-bead-cabochon-fringe-drop-necklace-.jpg](assets/batch3/vintage-artisan-ss-925-garnet-bead-cabochon-fringe-drop-necklace-.jpg)
- **Pinterest title:** Garnet Fringe | 16-inch bead necklace

**Description (shared by all three variants):**

> Artisan-crafted sterling silver necklace features a stunning array of deep red garnet beads and cabochon drops. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346996926`](https://www.pinterest.com/pin/1044553707346996926/)
- **Image:** [garnet-fringe-16-inch-bead-necklace-no-footer.png](garnet-fringe-16-inch-bead-necklace-no-footer.png)
- **Alt text:** Garnet Fringe — 16-inch bead necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Beaded Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-artisan-ss-925-garnet-bead-cabochon-fringe-drop-necklace-16?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-garnet-fringe-16-inch-bead-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996946`](https://www.pinterest.com/pin/1044553707346996946/)
- **Image:** [garnet-fringe-16-inch-bead-necklace-footer.png](garnet-fringe-16-inch-bead-necklace-footer.png)
- **Alt text:** Garnet Fringe — 16-inch bead necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Beaded Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-artisan-ss-925-garnet-bead-cabochon-fringe-drop-necklace-16?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-garnet-fringe-16-inch-bead-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346996962`](https://www.pinterest.com/pin/1044553707346996962/)
- **Image:** [garnet-fringe-16-inch-bead-necklace-footer-price.png](garnet-fringe-16-inch-bead-necklace-footer-price.png)
- **Alt text:** Garnet Fringe — 16-inch bead necklace. Rozaya Boutique footer showing $245.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Beaded Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-artisan-ss-925-garnet-bead-cabochon-fringe-drop-necklace-16?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-garnet-fringe-16-inch-bead-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 35. Carolyn Pollack Sterling Silver Filigree Scroll Link Bracelet 925 7.25" 50 grams

- **Product page:** <https://rozaya-boutique.com/product/carolyn-pollack-sterling-silver-filigree-scroll-link-bracelet-925-7-25-50-grams>
- **Price snapshot:** $239 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/carolyn-pollack-sterling-silver-filigree-scroll-link-bracelet-925.jpg](assets/batch3/carolyn-pollack-sterling-silver-filigree-scroll-link-bracelet-925.jpg)
- **Pinterest title:** Filigree Scrolls | Carolyn Pollack bracelet

**Description (shared by all three variants):**

> Carolyn Pollack Sterling Silver Filigree Link Bracelet features an intricate openwork design with swirling scrolls and twisted rope textures. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346996976`](https://www.pinterest.com/pin/1044553707346996976/)
- **Image:** [filigree-scrolls-carolyn-pollack-bracelet-no-footer.png](filigree-scrolls-carolyn-pollack-bracelet-no-footer.png)
- **Alt text:** Filigree Scrolls — Carolyn Pollack bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/carolyn-pollack-sterling-silver-filigree-scroll-link-bracelet-925-7-25-50-grams?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-filigree-scrolls-carolyn-pollack-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346996999`](https://www.pinterest.com/pin/1044553707346996999/)
- **Image:** [filigree-scrolls-carolyn-pollack-bracelet-footer.png](filigree-scrolls-carolyn-pollack-bracelet-footer.png)
- **Alt text:** Filigree Scrolls — Carolyn Pollack bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/carolyn-pollack-sterling-silver-filigree-scroll-link-bracelet-925-7-25-50-grams?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-filigree-scrolls-carolyn-pollack-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346997012`](https://www.pinterest.com/pin/1044553707346997012/)
- **Image:** [filigree-scrolls-carolyn-pollack-bracelet-footer-price.png](filigree-scrolls-carolyn-pollack-bracelet-footer-price.png)
- **Alt text:** Filigree Scrolls — Carolyn Pollack bracelet. Rozaya Boutique footer showing $239.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/carolyn-pollack-sterling-silver-filigree-scroll-link-bracelet-925-7-25-50-grams?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-filigree-scrolls-carolyn-pollack-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 36. Sterling Silver 925 Amethyst Nugget Bead Hammered Flower Pendant Necklace 16"

- **Product page:** <https://rozaya-boutique.com/product/sterling-silver-925-amethyst-nugget-bead-hammered-flower-pendant-necklace-16>
- **Price snapshot:** $239 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/sterling-silver-925-amethyst-nugget-bead-hammered-flower-pendant-.jpg](assets/batch3/sterling-silver-925-amethyst-nugget-bead-hammered-flower-pendant-.jpg)
- **Pinterest title:** Amethyst Beads | Flower pendant necklace

**Description (shared by all three variants):**

> Artisan-crafted necklace featuring polished amethyst nugget beads interspersed with decorative twisted metal spacers. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346997040`](https://www.pinterest.com/pin/1044553707346997040/)
- **Image:** [amethyst-beads-flower-pendant-necklace-no-footer.png](amethyst-beads-flower-pendant-necklace-no-footer.png)
- **Alt text:** Amethyst Beads — Flower pendant necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Amethyst`
- **Destination URL:** <https://rozaya-boutique.com/product/sterling-silver-925-amethyst-nugget-bead-hammered-flower-pendant-necklace-16?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-amethyst-beads-flower-pendant-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346997074`](https://www.pinterest.com/pin/1044553707346997074/)
- **Image:** [amethyst-beads-flower-pendant-necklace-footer.png](amethyst-beads-flower-pendant-necklace-footer.png)
- **Alt text:** Amethyst Beads — Flower pendant necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Amethyst`
- **Destination URL:** <https://rozaya-boutique.com/product/sterling-silver-925-amethyst-nugget-bead-hammered-flower-pendant-necklace-16?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-amethyst-beads-flower-pendant-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346997277`](https://www.pinterest.com/pin/1044553707346997277/)
- **Image:** [amethyst-beads-flower-pendant-necklace-footer-price.png](amethyst-beads-flower-pendant-necklace-footer-price.png)
- **Alt text:** Amethyst Beads — Flower pendant necklace. Rozaya Boutique footer showing $239.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Amethyst`
- **Destination URL:** <https://rozaya-boutique.com/product/sterling-silver-925-amethyst-nugget-bead-hammered-flower-pendant-necklace-16?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-amethyst-beads-flower-pendant-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 37. Vintage Brutalist 925 Sterling Geometric Triangle Pendant Necklace 33 grams

- **Product page:** <https://rozaya-boutique.com/product/vintage-brutalist-925-sterling-geometric-triangle-pendant-necklace-33-grams>
- **Price snapshot:** $239 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-brutalist-925-sterling-geometric-triangle-pendant-necklac.jpg](assets/batch3/vintage-brutalist-925-sterling-geometric-triangle-pendant-necklac.jpg)
- **Pinterest title:** Triangle Pendant | Brutalist silver necklace

**Description (shared by all three variants):**

> Vintage brutalist sterling silver pendant necklace features a striking geometric design with a heavy, textured triangle pendant. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346997284`](https://www.pinterest.com/pin/1044553707346997284/)
- **Image:** [triangle-pendant-brutalist-silver-necklace-no-footer.png](triangle-pendant-brutalist-silver-necklace-no-footer.png)
- **Alt text:** Triangle Pendant — Brutalist silver necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Silver Pendant`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-brutalist-925-sterling-geometric-triangle-pendant-necklace-33-grams?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-triangle-pendant-brutalist-silver-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346997293`](https://www.pinterest.com/pin/1044553707346997293/)
- **Image:** [triangle-pendant-brutalist-silver-necklace-footer.png](triangle-pendant-brutalist-silver-necklace-footer.png)
- **Alt text:** Triangle Pendant — Brutalist silver necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Silver Pendant`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-brutalist-925-sterling-geometric-triangle-pendant-necklace-33-grams?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-triangle-pendant-brutalist-silver-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346997302`](https://www.pinterest.com/pin/1044553707346997302/)
- **Image:** [triangle-pendant-brutalist-silver-necklace-footer-price.png](triangle-pendant-brutalist-silver-necklace-footer-price.png)
- **Alt text:** Triangle Pendant — Brutalist silver necklace. Rozaya Boutique footer showing $239.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Silver Pendant`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-brutalist-925-sterling-geometric-triangle-pendant-necklace-33-grams?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-triangle-pendant-brutalist-silver-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 38. Vintage David Freeland, Jr DF 14K Gold Filled Red Coral Lapis Lazuli Earrings

- **Product page:** <https://rozaya-boutique.com/product/vintage-david-freeland-jr-df-14k-gold-filled-red-coral-lapis-lazuli-earrings>
- **Price snapshot:** $239 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-david-freeland-jr-df-14k-gold-filled-red-coral-lapis-lazu.jpg](assets/batch3/vintage-david-freeland-jr-df-14k-gold-filled-red-coral-lapis-lazu.jpg)
- **Pinterest title:** Coral & Lapis | Gold-filled earrings

**Description (shared by all three variants):**

> Elegant drop earrings showcase a vibrant combination of red coral and deep blue lapis lazuli beads, accented by polished gold-filled spacers. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Published

- **Pinterest ID:** [`1044553707346997311`](https://www.pinterest.com/pin/1044553707346997311/)
- **Image:** [coral-lapis-gold-filled-earrings-no-footer.png](coral-lapis-gold-filled-earrings-no-footer.png)
- **Alt text:** Coral & Lapis — Gold-filled earrings.
- **Suggested topic:** Not set
- **Topics at publish:** `Lapis Lazuli`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-david-freeland-jr-df-14k-gold-filled-red-coral-lapis-lazuli-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-coral-lapis-gold-filled-earrings-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346997318`](https://www.pinterest.com/pin/1044553707346997318/)
- **Image:** [coral-lapis-gold-filled-earrings-footer.png](coral-lapis-gold-filled-earrings-footer.png)
- **Alt text:** Coral & Lapis — Gold-filled earrings. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** `Lapis Lazuli`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-david-freeland-jr-df-14k-gold-filled-red-coral-lapis-lazuli-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-coral-lapis-gold-filled-earrings-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346997326`](https://www.pinterest.com/pin/1044553707346997326/)
- **Image:** [coral-lapis-gold-filled-earrings-footer-price.png](coral-lapis-gold-filled-earrings-footer-price.png)
- **Alt text:** Coral & Lapis — Gold-filled earrings. Rozaya Boutique footer showing $239.
- **Suggested topic:** Not set
- **Topics at publish:** `Lapis Lazuli`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-david-freeland-jr-df-14k-gold-filled-red-coral-lapis-lazuli-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-coral-lapis-gold-filled-earrings-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 39. Vintage Wells Sterling Silver Charm Bracelet Canada Religious 7 Inch 29.6g

- **Product page:** <https://rozaya-boutique.com/product/vintage-wells-sterling-silver-charm-bracelet-canada-religious-7-inch-29-6g>
- **Price snapshot:** $239 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-wells-sterling-silver-charm-bracelet-canada-religious-7-i.jpg](assets/batch3/vintage-wells-sterling-silver-charm-bracelet-canada-religious-7-i.jpg)
- **Pinterest title:** Canada Charms | Wells silver bracelet

**Description (shared by all three variants):**

> Vintage sterling silver charm bracelet featuring a collection of unique and detailed charms. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346997334`](https://www.pinterest.com/pin/1044553707346997334/)
- **Image:** [canada-charms-wells-silver-bracelet-no-footer.png](canada-charms-wells-silver-bracelet-no-footer.png)
- **Alt text:** Canada Charms — Wells silver bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Charm Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-wells-sterling-silver-charm-bracelet-canada-religious-7-inch-29-6g?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-canada-charms-wells-silver-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346997342`](https://www.pinterest.com/pin/1044553707346997342/)
- **Image:** [canada-charms-wells-silver-bracelet-footer.png](canada-charms-wells-silver-bracelet-footer.png)
- **Alt text:** Canada Charms — Wells silver bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Charm Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-wells-sterling-silver-charm-bracelet-canada-religious-7-inch-29-6g?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-canada-charms-wells-silver-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346997346`](https://www.pinterest.com/pin/1044553707346997346/)
- **Image:** [canada-charms-wells-silver-bracelet-footer-price.png](canada-charms-wells-silver-bracelet-footer-price.png)
- **Alt text:** Canada Charms — Wells silver bracelet. Rozaya Boutique footer showing $239.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Charm Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-wells-sterling-silver-charm-bracelet-canada-religious-7-inch-29-6g?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-canada-charms-wells-silver-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 40. Ben-Amun Vintage 24k Gold Plated Amber Resin Chandelier Clip Ons Collectible

- **Product page:** <https://rozaya-boutique.com/product/ben-amun-vintage-24k-gold-plated-amber-resin-chandelier-clip-ons-collectible>
- **Price snapshot:** $234 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/ben-amun-vintage-24k-gold-plated-amber-resin-chandelier-clip-ons-.jpg](assets/batch3/ben-amun-vintage-24k-gold-plated-amber-resin-chandelier-clip-ons-.jpg)
- **Pinterest title:** Amber Resin | Ben-Amun clip-on earrings

**Description (shared by all three variants):**

> Vintage Ben-Amun chandelier earrings showcase exquisite craftsmanship with 24k gold plating and a unique multi-tier design. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Published

- **Pinterest ID:** [`1044553707346997358`](https://www.pinterest.com/pin/1044553707346997358/)
- **Image:** [amber-resin-ben-amun-clip-on-earrings-no-footer.png](amber-resin-ben-amun-clip-on-earrings-no-footer.png)
- **Alt text:** Amber Resin — Ben-Amun clip-on earrings.
- **Suggested topic:** Not set
- **Topics at publish:** `Chandelier Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/ben-amun-vintage-24k-gold-plated-amber-resin-chandelier-clip-ons-collectible?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-amber-resin-ben-amun-clip-on-earrings-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346997372`](https://www.pinterest.com/pin/1044553707346997372/)
- **Image:** [amber-resin-ben-amun-clip-on-earrings-footer.png](amber-resin-ben-amun-clip-on-earrings-footer.png)
- **Alt text:** Amber Resin — Ben-Amun clip-on earrings. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** `Chandelier Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/ben-amun-vintage-24k-gold-plated-amber-resin-chandelier-clip-ons-collectible?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-amber-resin-ben-amun-clip-on-earrings-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346997379`](https://www.pinterest.com/pin/1044553707346997379/)
- **Image:** [amber-resin-ben-amun-clip-on-earrings-footer-price.png](amber-resin-ben-amun-clip-on-earrings-footer-price.png)
- **Alt text:** Amber Resin — Ben-Amun clip-on earrings. Rozaya Boutique footer showing $234.
- **Suggested topic:** Not set
- **Topics at publish:** `Chandelier Earrings`
- **Destination URL:** <https://rozaya-boutique.com/product/ben-amun-vintage-24k-gold-plated-amber-resin-chandelier-clip-ons-collectible?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-amber-resin-ben-amun-clip-on-earrings-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 41. 14K Gold Lapis Lazuli Link Drop Earrings

- **Product page:** <https://rozaya-boutique.com/product/lapis-lazuli-gold-tone-link-drop-earrings-blue-stone-dangle-post-backs-14k>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/lapis-lazuli-gold-tone-link-drop-earrings-blue-stone-dangle-post-.jpg](assets/batch3/lapis-lazuli-gold-tone-link-drop-earrings-blue-stone-dangle-post-.jpg)
- **Pinterest title:** Lapis Link Drops | 14K gold earrings

**Description (shared by all three variants):**

> Round blue lapis lazuli beads hang from 14K gold oval links. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Published

- **Pinterest ID:** [`1044553707346997389`](https://www.pinterest.com/pin/1044553707346997389/)
- **Image:** [lapis-link-drops-14k-gold-earrings-no-footer.png](lapis-link-drops-14k-gold-earrings-no-footer.png)
- **Alt text:** Lapis Link Drops — 14K gold earrings.
- **Suggested topic:** Not set
- **Topics at publish:** `Lapis Lazuli`
- **Destination URL:** <https://rozaya-boutique.com/product/lapis-lazuli-gold-tone-link-drop-earrings-blue-stone-dangle-post-backs-14k?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-lapis-link-drops-14k-gold-earrings-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346997398`](https://www.pinterest.com/pin/1044553707346997398/)
- **Image:** [lapis-link-drops-14k-gold-earrings-footer.png](lapis-link-drops-14k-gold-earrings-footer.png)
- **Alt text:** Lapis Link Drops — 14K gold earrings. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** `Lapis Lazuli`
- **Destination URL:** <https://rozaya-boutique.com/product/lapis-lazuli-gold-tone-link-drop-earrings-blue-stone-dangle-post-backs-14k?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-lapis-link-drops-14k-gold-earrings-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346997406`](https://www.pinterest.com/pin/1044553707346997406/)
- **Image:** [lapis-link-drops-14k-gold-earrings-footer-price.png](lapis-link-drops-14k-gold-earrings-footer-price.png)
- **Alt text:** Lapis Link Drops — 14K gold earrings. Rozaya Boutique footer showing $225.
- **Suggested topic:** Not set
- **Topics at publish:** `Lapis Lazuli`
- **Destination URL:** <https://rozaya-boutique.com/product/lapis-lazuli-gold-tone-link-drop-earrings-blue-stone-dangle-post-backs-14k?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-lapis-link-drops-14k-gold-earrings-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 42. Alpaca Mexico Abalone Inlay Hinged Cuff Bracelet — Wave Design, Size 6.5, 25 Grams

- **Product page:** <https://rozaya-boutique.com/product/alpaca-mexico-abalone-inlay-hinged-cuff-bracelet-wave-design-size-6-5-25-grams>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/alpaca-mexico-abalone-inlay-hinged-cuff-bracelet-wave-design-size.jpg](assets/batch3/alpaca-mexico-abalone-inlay-hinged-cuff-bracelet-wave-design-size.jpg)
- **Pinterest title:** Abalone Waves | Hinged cuff bracelet

**Description (shared by all three variants):**

> A bold vintage Mexican hinged cuff in alpaca silver with iridescent abalone shell inlay. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published

- **Pinterest ID:** [`1044553707346997415`](https://www.pinterest.com/pin/1044553707346997415/)
- **Image:** [abalone-waves-hinged-cuff-bracelet-no-footer.png](abalone-waves-hinged-cuff-bracelet-no-footer.png)
- **Alt text:** Abalone Waves — Hinged cuff bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/alpaca-mexico-abalone-inlay-hinged-cuff-bracelet-wave-design-size-6-5-25-grams?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-abalone-waves-hinged-cuff-bracelet-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346997419`](https://www.pinterest.com/pin/1044553707346997419/)
- **Image:** [abalone-waves-hinged-cuff-bracelet-footer.png](abalone-waves-hinged-cuff-bracelet-footer.png)
- **Alt text:** Abalone Waves — Hinged cuff bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/alpaca-mexico-abalone-inlay-hinged-cuff-bracelet-wave-design-size-6-5-25-grams?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-abalone-waves-hinged-cuff-bracelet-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346997423`](https://www.pinterest.com/pin/1044553707346997423/)
- **Image:** [abalone-waves-hinged-cuff-bracelet-footer-price.png](abalone-waves-hinged-cuff-bracelet-footer-price.png)
- **Alt text:** Abalone Waves — Hinged cuff bracelet. Rozaya Boutique footer showing $225.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Cuff Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/alpaca-mexico-abalone-inlay-hinged-cuff-bracelet-wave-design-size-6-5-25-grams?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-abalone-waves-hinged-cuff-bracelet-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 43. Alwand Vahan 14k Gold Sterling Silver 8 Diamond Circle Pendant Necklace Two Tone

- **Product page:** <https://rozaya-boutique.com/product/alwand-vahan-14k-gold-sterling-silver-8-diamond-circle-pendant-necklace-two-tone>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/alwand-vahan-14k-gold-sterling-silver-8-diamond-circle-pendant-ne.jpg](assets/batch3/alwand-vahan-14k-gold-sterling-silver-8-diamond-circle-pendant-ne.jpg)
- **Pinterest title:** Circle Pendant | Alwand Vahan necklace

**Description (shared by all three variants):**

> Alwand Vahan mixed-metal circle pendant necklace showcases a sophisticated blend of 14k yellow gold and sterling silver. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346997437`](https://www.pinterest.com/pin/1044553707346997437/)
- **Image:** [circle-pendant-alwand-vahan-necklace-no-footer.png](circle-pendant-alwand-vahan-necklace-no-footer.png)
- **Alt text:** Circle Pendant — Alwand Vahan necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Pendant`
- **Destination URL:** <https://rozaya-boutique.com/product/alwand-vahan-14k-gold-sterling-silver-8-diamond-circle-pendant-necklace-two-tone?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-circle-pendant-alwand-vahan-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346997448`](https://www.pinterest.com/pin/1044553707346997448/)
- **Image:** [circle-pendant-alwand-vahan-necklace-footer.png](circle-pendant-alwand-vahan-necklace-footer.png)
- **Alt text:** Circle Pendant — Alwand Vahan necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Pendant`
- **Destination URL:** <https://rozaya-boutique.com/product/alwand-vahan-14k-gold-sterling-silver-8-diamond-circle-pendant-necklace-two-tone?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-circle-pendant-alwand-vahan-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346997452`](https://www.pinterest.com/pin/1044553707346997452/)
- **Image:** [circle-pendant-alwand-vahan-necklace-footer-price.png](circle-pendant-alwand-vahan-necklace-footer-price.png)
- **Alt text:** Circle Pendant — Alwand Vahan necklace. Rozaya Boutique footer showing $225.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Pendant`
- **Destination URL:** <https://rozaya-boutique.com/product/alwand-vahan-14k-gold-sterling-silver-8-diamond-circle-pendant-necklace-two-tone?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-circle-pendant-alwand-vahan-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 44. Alwand Vahan Cat Necklace Sterling Silver 14k Gold Pave Diamonds

- **Product page:** <https://rozaya-boutique.com/product/alwand-vahan-cat-necklace-sterling-silver-14k-gold-pave-diamonds>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/alwand-vahan-cat-necklace-sterling-silver-14k-gold-pave-diamonds.jpg](assets/batch3/alwand-vahan-cat-necklace-sterling-silver-14k-gold-pave-diamonds.jpg)
- **Pinterest title:** Cat Pendant | Alwand Vahan necklace

**Description (shared by all three variants):**

> Alwand Vahan sterling silver and 14k yellow gold cat pendant necklace features a stunning pave diamond-encrusted body. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346997458`](https://www.pinterest.com/pin/1044553707346997458/)
- **Image:** [cat-pendant-alwand-vahan-necklace-no-footer.png](cat-pendant-alwand-vahan-necklace-no-footer.png)
- **Alt text:** Cat Pendant — Alwand Vahan necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Diamond Pendant`
- **Destination URL:** <https://rozaya-boutique.com/product/alwand-vahan-cat-necklace-sterling-silver-14k-gold-pave-diamonds?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-cat-pendant-alwand-vahan-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346997467`](https://www.pinterest.com/pin/1044553707346997467/)
- **Image:** [cat-pendant-alwand-vahan-necklace-footer.png](cat-pendant-alwand-vahan-necklace-footer.png)
- **Alt text:** Cat Pendant — Alwand Vahan necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Diamond Pendant`
- **Destination URL:** <https://rozaya-boutique.com/product/alwand-vahan-cat-necklace-sterling-silver-14k-gold-pave-diamonds?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-cat-pendant-alwand-vahan-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346997471`](https://www.pinterest.com/pin/1044553707346997471/)
- **Image:** [cat-pendant-alwand-vahan-necklace-footer-price.png](cat-pendant-alwand-vahan-necklace-footer-price.png)
- **Alt text:** Cat Pendant — Alwand Vahan necklace. Rozaya Boutique footer showing $225.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Diamond Pendant`
- **Destination URL:** <https://rozaya-boutique.com/product/alwand-vahan-cat-necklace-sterling-silver-14k-gold-pave-diamonds?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-cat-pendant-alwand-vahan-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 45. Alwand Vahan Signed 925 14k Gold Onyx Diamond Pearl Necklace Flower Pendant

- **Product page:** <https://rozaya-boutique.com/product/alwand-vahan-signed-925-14k-gold-onyx-diamond-pearl-necklace-flower-pendant>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/alwand-vahan-signed-925-14k-gold-onyx-diamond-pearl-necklace-flow.jpg](assets/batch3/alwand-vahan-signed-925-14k-gold-onyx-diamond-pearl-necklace-flow.jpg)
- **Pinterest title:** Onyx Flower | Alwand Vahan necklace

**Description (shared by all three variants):**

> Vintage Alwand Vahan signed necklace showcases a stunning floral pendant set with rich black onyx petals, a sparkling diamond center, and elegant 14k gold accents. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published

- **Pinterest ID:** [`1044553707346997479`](https://www.pinterest.com/pin/1044553707346997479/)
- **Image:** [onyx-flower-alwand-vahan-necklace-no-footer.png](onyx-flower-alwand-vahan-necklace-no-footer.png)
- **Alt text:** Onyx Flower — Alwand Vahan necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Onyx`
- **Destination URL:** <https://rozaya-boutique.com/product/alwand-vahan-signed-925-14k-gold-onyx-diamond-pearl-necklace-flower-pendant?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-onyx-flower-alwand-vahan-necklace-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346997487`](https://www.pinterest.com/pin/1044553707346997487/)
- **Image:** [onyx-flower-alwand-vahan-necklace-footer.png](onyx-flower-alwand-vahan-necklace-footer.png)
- **Alt text:** Onyx Flower — Alwand Vahan necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Onyx`
- **Destination URL:** <https://rozaya-boutique.com/product/alwand-vahan-signed-925-14k-gold-onyx-diamond-pearl-necklace-flower-pendant?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-onyx-flower-alwand-vahan-necklace-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346997492`](https://www.pinterest.com/pin/1044553707346997492/)
- **Image:** [onyx-flower-alwand-vahan-necklace-footer-price.png](onyx-flower-alwand-vahan-necklace-footer-price.png)
- **Alt text:** Onyx Flower — Alwand Vahan necklace. Rozaya Boutique footer showing $225.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Onyx`
- **Destination URL:** <https://rozaya-boutique.com/product/alwand-vahan-signed-925-14k-gold-onyx-diamond-pearl-necklace-flower-pendant?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-onyx-flower-alwand-vahan-necklace-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 46. Artisan 925 Silver 18k Gold Garnet Peridot Citrine Gemstone Statement Ring 8.5

- **Product page:** <https://rozaya-boutique.com/product/artisan-925-silver-18k-gold-garnet-peridot-citrine-gemstone-statement-ring-8-5>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/artisan-925-silver-18k-gold-garnet-peridot-citrine-gemstone-state.jpg](assets/batch3/artisan-925-silver-18k-gold-garnet-peridot-citrine-gemstone-state.jpg)
- **Pinterest title:** Three Gemstones | Garnet and peridot ring

**Description (shared by all three variants):**

> Exquisite artisan ring crafted from 925 sterling silver with 18k yellow gold accents. See more photos and details at Rozaya Boutique.

- **Board:** Rings

#### No footer — Published

- **Pinterest ID:** [`1044553707346997509`](https://www.pinterest.com/pin/1044553707346997509/)
- **Image:** [three-gemstones-garnet-and-peridot-ring-no-footer.png](three-gemstones-garnet-and-peridot-ring-no-footer.png)
- **Alt text:** Three Gemstones — Garnet and peridot ring.
- **Suggested topic:** `Rings`
- **Topics at publish:** `Gemstone Rings`
- **Destination URL:** <https://rozaya-boutique.com/product/artisan-925-silver-18k-gold-garnet-peridot-citrine-gemstone-statement-ring-8-5?utm_source=pinterest&utm_medium=social&utm_campaign=rings&utm_content=pin-three-gemstones-garnet-and-peridot-ring-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346997519`](https://www.pinterest.com/pin/1044553707346997519/)
- **Image:** [three-gemstones-garnet-and-peridot-ring-footer.png](three-gemstones-garnet-and-peridot-ring-footer.png)
- **Alt text:** Three Gemstones — Garnet and peridot ring. Rozaya Boutique footer.
- **Suggested topic:** `Rings`
- **Topics at publish:** `Gemstone Rings`
- **Destination URL:** <https://rozaya-boutique.com/product/artisan-925-silver-18k-gold-garnet-peridot-citrine-gemstone-statement-ring-8-5?utm_source=pinterest&utm_medium=social&utm_campaign=rings&utm_content=pin-three-gemstones-garnet-and-peridot-ring-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published

- **Pinterest ID:** [`1044553707346997539`](https://www.pinterest.com/pin/1044553707346997539/)
- **Image:** [three-gemstones-garnet-and-peridot-ring-footer-price.png](three-gemstones-garnet-and-peridot-ring-footer-price.png)
- **Alt text:** Three Gemstones — Garnet and peridot ring. Rozaya Boutique footer showing $225.
- **Suggested topic:** `Rings`
- **Topics at publish:** `Gemstone Rings`
- **Destination URL:** <https://rozaya-boutique.com/product/artisan-925-silver-18k-gold-garnet-peridot-citrine-gemstone-statement-ring-8-5?utm_source=pinterest&utm_medium=social&utm_campaign=rings&utm_content=pin-three-gemstones-garnet-and-peridot-ring-footer-price>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

### 47. Artisan SS gold plated Peridot Cabochon Geometric Studio Earrings

- **Product page:** <https://rozaya-boutique.com/product/artisan-ss-gold-plated-peridot-cabochon-geometric-studio-earrings>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/artisan-ss-gold-plated-peridot-cabochon-geometric-studio-earrings.jpg](assets/batch3/artisan-ss-gold-plated-peridot-cabochon-geometric-studio-earrings.jpg)
- **Pinterest title:** Peridot Cabochons | Gold-plated earrings

**Description (shared by all three variants):**

> Laura Harris studio earrings with green peridot cabochons bezel-set against textured gold-plated and polished sterling silver panels. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Published

- **Pinterest ID:** [`1044553707346997545`](https://www.pinterest.com/pin/1044553707346997545/)
- **Image:** [peridot-cabochons-gold-plated-earrings-no-footer.png](peridot-cabochons-gold-plated-earrings-no-footer.png)
- **Alt text:** Peridot Cabochons — Gold-plated earrings.
- **Suggested topic:** Not set
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/artisan-ss-gold-plated-peridot-cabochon-geometric-studio-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-peridot-cabochons-gold-plated-earrings-no-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer — Published

- **Pinterest ID:** [`1044553707346997547`](https://www.pinterest.com/pin/1044553707346997547/)
- **Image:** [peridot-cabochons-gold-plated-earrings-footer.png](peridot-cabochons-gold-plated-earrings-footer.png)
- **Alt text:** Peridot Cabochons — Gold-plated earrings. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/artisan-ss-gold-plated-peridot-cabochon-geometric-studio-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-peridot-cabochons-gold-plated-earrings-footer>
- **Public read-back:** No per-pin public read-back is recorded in the migrated source.

#### Footer with price — Published — 2026-12-18

- **Pinterest ID:** [`1044553707346999475`](https://www.pinterest.com/pin/1044553707346999475/)
- **Image:** [peridot-cabochons-gold-plated-earrings-footer-price.png](peridot-cabochons-gold-plated-earrings-footer-price.png)
- **Alt text:** Peridot Cabochons — Gold-plated earrings. Rozaya Boutique footer showing $225.
- **Suggested topic:** Not set
- **Topics at publish:** `Silver Jewelry`
- **Destination URL:** <https://rozaya-boutique.com/product/artisan-ss-gold-plated-peridot-cabochon-geometric-studio-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-peridot-cabochons-gold-plated-earrings-footer-price>
- **Public read-back:** Public HTML checks for link, description, board, and alt text passed.

### 48. Designer Signed 925 Sterling Silver Diamond Pave Oval Link Necklace 16 Inch

- **Product page:** <https://rozaya-boutique.com/product/designer-signed-925-sterling-silver-diamond-pave-oval-link-necklace-16-inch>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/designer-signed-925-sterling-silver-diamond-pave-oval-link-neckla.jpg](assets/batch3/designer-signed-925-sterling-silver-diamond-pave-oval-link-neckla.jpg)
- **Pinterest title:** Oval Links | Sterling silver necklace

**Description (shared by all three variants):**

> Designer signed sterling silver necklace features a stunning focal point of interlocking oval links pave-set with genuine diamonds. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Published — 2026-12-18

- **Pinterest ID:** [`1044553707346999516`](https://www.pinterest.com/pin/1044553707346999516/)
- **Image:** [oval-links-sterling-silver-necklace-no-footer.png](oval-links-sterling-silver-necklace-no-footer.png)
- **Alt text:** Oval Links — Sterling silver necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/designer-signed-925-sterling-silver-diamond-pave-oval-link-necklace-16-inch?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-oval-links-sterling-silver-necklace-no-footer>
- **Public read-back:** After correcting the existing pin’s alt-text dash to an em dash, public HTML confirmed the exact alt text; link, description, and board checks passed.

#### Footer — Published — 2026-12-28

- **Pinterest ID:** [`1044553707347303910`](https://www.pinterest.com/pin/1044553707347303910/)
- **Image:** [oval-links-sterling-silver-necklace-footer.png](oval-links-sterling-silver-necklace-footer.png)
- **Alt text:** Oval Links — Sterling silver necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/designer-signed-925-sterling-silver-diamond-pave-oval-link-necklace-16-inch?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-oval-links-sterling-silver-necklace-footer>
- **Pre-publish read-back:** Title, description, board, topic, destination, and alt text matched this record. The sidebar showed 20 days until expiration.
- **Public read-back:** Pin page confirmed title, board, and destination.

#### Footer with price — Published — 2026-12-28

- **Pinterest ID:** [`1044553707347303955`](https://www.pinterest.com/pin/1044553707347303955/)
- **Image:** [oval-links-sterling-silver-necklace-footer-price.png](oval-links-sterling-silver-necklace-footer-price.png)
- **Alt text:** Oval Links — Sterling silver necklace. Rozaya Boutique footer showing $225.
- **Suggested topic:** `Necklace`
- **Topics at publish:** `Necklace`
- **Destination URL:** <https://rozaya-boutique.com/product/designer-signed-925-sterling-silver-diamond-pave-oval-link-necklace-16-inch?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-oval-links-sterling-silver-necklace-footer-price>
- **Pre-publish read-back:** Title, description, board, topic, destination, and alt text matched this record; the image showed $225 and “One only.”
- **Public read-back:** Pin page confirmed title, board, and destination.

### 49. GONA Paris 14k Gold Plated Diamonds 925 Sterling Silver Charm Bracelet 11 Charms

- **Product page:** <https://rozaya-boutique.com/product/gona-paris-14k-gold-plated-diamonds-925-sterling-silver-charm-bracelet-11-charms>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/gona-paris-14k-gold-plated-diamonds-925-sterling-silver-charm-bra.jpg](assets/batch3/gona-paris-14k-gold-plated-diamonds-925-sterling-silver-charm-bra.jpg)
- **Pinterest title:** Eleven Charms | GONA Paris bracelet

**Description (shared by all three variants):**

> Elegant snake chain charm bracelet crafted from 14k gold plated 925 sterling silver from GONA Paris. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Published — 2026-12-28

- **Pinterest ID:** [`1044553707347303993`](https://www.pinterest.com/pin/1044553707347303993/)
- **Image:** [eleven-charms-gona-paris-bracelet-no-footer.png](eleven-charms-gona-paris-bracelet-no-footer.png)
- **Alt text:** Eleven Charms — GONA Paris bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/gona-paris-14k-gold-plated-diamonds-925-sterling-silver-charm-bracelet-11-charms?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-eleven-charms-gona-paris-bracelet-no-footer>
- **Public read-back:** Pin page confirmed title, board, and destination; the image and draft fields were checked before publication.

#### Footer — Published — 2026-12-28

- **Pinterest ID:** [`1044553707347304025`](https://www.pinterest.com/pin/1044553707347304025/)
- **Image:** [eleven-charms-gona-paris-bracelet-footer.png](eleven-charms-gona-paris-bracelet-footer.png)
- **Alt text:** Eleven Charms — GONA Paris bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/gona-paris-14k-gold-plated-diamonds-925-sterling-silver-charm-bracelet-11-charms?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-eleven-charms-gona-paris-bracelet-footer>
- **Public read-back:** Pin page confirmed title, board, and destination; title, description, topic, destination, and alt text were checked before publication.

#### Footer with price — Published — 2026-12-28

- **Pinterest ID:** [`1044553707347304069`](https://www.pinterest.com/pin/1044553707347304069/)
- **Image:** [eleven-charms-gona-paris-bracelet-footer-price.png](eleven-charms-gona-paris-bracelet-footer-price.png)
- **Alt text:** Eleven Charms — GONA Paris bracelet. Rozaya Boutique footer showing $225.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** `Bracelet`
- **Destination URL:** <https://rozaya-boutique.com/product/gona-paris-14k-gold-plated-diamonds-925-sterling-silver-charm-bracelet-11-charms?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-eleven-charms-gona-paris-bracelet-footer-price>
- **Pre-publish read-back:** Title, description, board, topic, destination, and alt text matched this record.
- **Public read-back:** Pin page confirmed title, board, and destination.

### 50. Michael Dawkins Sterling Silver 14K Gold Smoky Quartz Stud Earrings

- **Product page:** <https://rozaya-boutique.com/product/michael-dawkins-sterling-silver-14k-gold-smoky-quartz-stud-earrings>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/michael-dawkins-sterling-silver-14k-gold-smoky-quartz-stud-earrin.jpg](assets/batch3/michael-dawkins-sterling-silver-14k-gold-smoky-quartz-stud-earrin.jpg)
- **Pinterest title:** Smoky Quartz | Michael Dawkins earrings

**Description (shared by all three variants):**

> Michael Dawkins stud earrings with square smoky quartz set in thin 14K yellow gold bezels over sterling silver. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [smoky-quartz-michael-dawkins-earrings-no-footer.png](smoky-quartz-michael-dawkins-earrings-no-footer.png)
- **Alt text:** Smoky Quartz — Michael Dawkins earrings.
- **Suggested topic:** Not set
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/michael-dawkins-sterling-silver-14k-gold-smoky-quartz-stud-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-smoky-quartz-michael-dawkins-earrings-no-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [smoky-quartz-michael-dawkins-earrings-footer.png](smoky-quartz-michael-dawkins-earrings-footer.png)
- **Alt text:** Smoky Quartz — Michael Dawkins earrings. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/michael-dawkins-sterling-silver-14k-gold-smoky-quartz-stud-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-smoky-quartz-michael-dawkins-earrings-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer with price — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [smoky-quartz-michael-dawkins-earrings-footer-price.png](smoky-quartz-michael-dawkins-earrings-footer-price.png)
- **Alt text:** Smoky Quartz — Michael Dawkins earrings. Rozaya Boutique footer showing $225.
- **Suggested topic:** Not set
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/michael-dawkins-sterling-silver-14k-gold-smoky-quartz-stud-earrings?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-smoky-quartz-michael-dawkins-earrings-footer-price>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

### 51. Sterling Silver Pearls RARE Gabriel &Co. Necklace

- **Product page:** <https://rozaya-boutique.com/product/sterling-silver-pearls-rare-gabriel-co-necklace>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/sterling-silver-pearls-rare-gabriel-co-necklace.jpg](assets/batch3/sterling-silver-pearls-rare-gabriel-co-necklace.jpg)
- **Pinterest title:** Gabriel & Co. | Pearl necklace

**Description (shared by all three variants):**

> Sterling Silver Pearls RARE Gabriel &Co. Necklace. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [gabriel-co-pearl-necklace-no-footer.png](gabriel-co-pearl-necklace-no-footer.png)
- **Alt text:** Gabriel & Co. — Pearl necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/sterling-silver-pearls-rare-gabriel-co-necklace?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-gabriel-co-pearl-necklace-no-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [gabriel-co-pearl-necklace-footer.png](gabriel-co-pearl-necklace-footer.png)
- **Alt text:** Gabriel & Co. — Pearl necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/sterling-silver-pearls-rare-gabriel-co-necklace?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-gabriel-co-pearl-necklace-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer with price — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [gabriel-co-pearl-necklace-footer-price.png](gabriel-co-pearl-necklace-footer-price.png)
- **Alt text:** Gabriel & Co. — Pearl necklace. Rozaya Boutique footer showing $225.
- **Suggested topic:** `Necklace`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/sterling-silver-pearls-rare-gabriel-co-necklace?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-gabriel-co-pearl-necklace-footer-price>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

### 52. Sterling Silver Sculpted Face Drop Earrings with Lab-Created Blue Sapphires

- **Product page:** <https://rozaya-boutique.com/product/sterling-silver-northwest-coast-indigenous-blue-sapphire-drop-earrings-s925-rare>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/sterling-silver-northwest-coast-indigenous-blue-sapphire-drop-ear.jpg](assets/batch3/sterling-silver-northwest-coast-indigenous-blue-sapphire-drop-ear.jpg)
- **Pinterest title:** Sculpted Faces | Silver drop earrings

**Description (shared by all three variants):**

> A flash of blue above, a sculpted face below. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [sculpted-faces-silver-drop-earrings-no-footer.png](sculpted-faces-silver-drop-earrings-no-footer.png)
- **Alt text:** Sculpted Faces — Silver drop earrings.
- **Suggested topic:** Not set
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/sterling-silver-northwest-coast-indigenous-blue-sapphire-drop-earrings-s925-rare?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-sculpted-faces-silver-drop-earrings-no-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [sculpted-faces-silver-drop-earrings-footer.png](sculpted-faces-silver-drop-earrings-footer.png)
- **Alt text:** Sculpted Faces — Silver drop earrings. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/sterling-silver-northwest-coast-indigenous-blue-sapphire-drop-earrings-s925-rare?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-sculpted-faces-silver-drop-earrings-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer with price — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [sculpted-faces-silver-drop-earrings-footer-price.png](sculpted-faces-silver-drop-earrings-footer-price.png)
- **Alt text:** Sculpted Faces — Silver drop earrings. Rozaya Boutique footer showing $225.
- **Suggested topic:** Not set
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/sterling-silver-northwest-coast-indigenous-blue-sapphire-drop-earrings-s925-rare?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-sculpted-faces-silver-drop-earrings-footer-price>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

### 53. Vintage JCM 14k Gold Curved Stud Earrings Diamond Cut Star Textured

- **Product page:** <https://rozaya-boutique.com/product/vintage-jcm-14k-gold-curved-stud-earrings-diamond-cut-star-textured>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-jcm-14k-gold-curved-stud-earrings-diamond-cut-star-textur.jpg](assets/batch3/vintage-jcm-14k-gold-curved-stud-earrings-diamond-cut-star-textur.jpg)
- **Pinterest title:** Curved Studs | JCM diamond-cut earrings

**Description (shared by all three variants):**

> Vintage JCM 14k Gold diamond cut stud earrings featuring a unique curved, teardrop-like silhouette with a textured, brushed finish. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Earrings

#### No footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [curved-studs-jcm-diamond-cut-earrings-no-footer.png](curved-studs-jcm-diamond-cut-earrings-no-footer.png)
- **Alt text:** Curved Studs — JCM diamond-cut earrings.
- **Suggested topic:** Not set
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-jcm-14k-gold-curved-stud-earrings-diamond-cut-star-textured?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-curved-studs-jcm-diamond-cut-earrings-no-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [curved-studs-jcm-diamond-cut-earrings-footer.png](curved-studs-jcm-diamond-cut-earrings-footer.png)
- **Alt text:** Curved Studs — JCM diamond-cut earrings. Rozaya Boutique footer.
- **Suggested topic:** Not set
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-jcm-14k-gold-curved-stud-earrings-diamond-cut-star-textured?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-curved-studs-jcm-diamond-cut-earrings-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer with price — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [curved-studs-jcm-diamond-cut-earrings-footer-price.png](curved-studs-jcm-diamond-cut-earrings-footer-price.png)
- **Alt text:** Curved Studs — JCM diamond-cut earrings. Rozaya Boutique footer showing $225.
- **Suggested topic:** Not set
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-jcm-14k-gold-curved-stud-earrings-diamond-cut-star-textured?utm_source=pinterest&utm_medium=social&utm_campaign=earrings&utm_content=pin-curved-studs-jcm-diamond-cut-earrings-footer-price>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

### 54. Vintage Natural Amethyst Bead Necklace 34 Inch Graduated Purple Gemstone14k

- **Product page:** <https://rozaya-boutique.com/product/vintage-natural-amethyst-bead-necklace-34-inch-graduated-purple-gemstone14k>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-natural-amethyst-bead-necklace-34-inch-graduated-purple-g.jpg](assets/batch3/vintage-natural-amethyst-bead-necklace-34-inch-graduated-purple-g.jpg)
- **Pinterest title:** Purple Amethyst | 34-inch bead necklace

**Description (shared by all three variants):**

> Natural amethyst bead necklace features a long, versatile strand of polished purple gemstones. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [purple-amethyst-34-inch-bead-necklace-no-footer.png](purple-amethyst-34-inch-bead-necklace-no-footer.png)
- **Alt text:** Purple Amethyst — 34-inch bead necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-natural-amethyst-bead-necklace-34-inch-graduated-purple-gemstone14k?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-purple-amethyst-34-inch-bead-necklace-no-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [purple-amethyst-34-inch-bead-necklace-footer.png](purple-amethyst-34-inch-bead-necklace-footer.png)
- **Alt text:** Purple Amethyst — 34-inch bead necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-natural-amethyst-bead-necklace-34-inch-graduated-purple-gemstone14k?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-purple-amethyst-34-inch-bead-necklace-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer with price — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [purple-amethyst-34-inch-bead-necklace-footer-price.png](purple-amethyst-34-inch-bead-necklace-footer-price.png)
- **Alt text:** Purple Amethyst — 34-inch bead necklace. Rozaya Boutique footer showing $225.
- **Suggested topic:** `Necklace`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-natural-amethyst-bead-necklace-34-inch-graduated-purple-gemstone14k?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-purple-amethyst-34-inch-bead-necklace-footer-price>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

### 55. Vintage Sterling Silver Figural Link Bracelet, 7.5 in.

- **Product page:** <https://rozaya-boutique.com/product/vintage-navajo-storyteller-american-ss-925-folk-people-link-bracelet-7-5>
- **Price snapshot:** $225 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-navajo-storyteller-american-ss-925-folk-people-link-brace.jpg](assets/batch3/vintage-navajo-storyteller-american-ss-925-folk-people-link-brace.jpg)
- **Pinterest title:** Figural Links | Sterling silver bracelet

**Description (shared by all three variants):**

> This vintage bracelet features a row of sculpted people, each forming a link with textured details. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [figural-links-sterling-silver-bracelet-no-footer.png](figural-links-sterling-silver-bracelet-no-footer.png)
- **Alt text:** Figural Links — Sterling silver bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-navajo-storyteller-american-ss-925-folk-people-link-bracelet-7-5?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-figural-links-sterling-silver-bracelet-no-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [figural-links-sterling-silver-bracelet-footer.png](figural-links-sterling-silver-bracelet-footer.png)
- **Alt text:** Figural Links — Sterling silver bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-navajo-storyteller-american-ss-925-folk-people-link-bracelet-7-5?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-figural-links-sterling-silver-bracelet-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer with price — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [figural-links-sterling-silver-bracelet-footer-price.png](figural-links-sterling-silver-bracelet-footer-price.png)
- **Alt text:** Figural Links — Sterling silver bracelet. Rozaya Boutique footer showing $225.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-navajo-storyteller-american-ss-925-folk-people-link-bracelet-7-5?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-figural-links-sterling-silver-bracelet-footer-price>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

### 56. Florenza Vintage Bracelet Blue Purple Art Glass Cabochon Peacock Signed

- **Product page:** <https://rozaya-boutique.com/product/florenza-vintage-bracelet-blue-purple-art-glass-cabochon-peacock-signed>
- **Price snapshot:** $210 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/florenza-vintage-bracelet-blue-purple-art-glass-cabochon-peacock-.jpg](assets/batch3/florenza-vintage-bracelet-blue-purple-art-glass-cabochon-peacock-.jpg)
- **Pinterest title:** Peacock Glass | Florenza bracelet

**Description (shared by all three variants):**

> Florenza Vintage Bracelet Blue Purple Art Glass Cabochon Peacock Signed. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Bracelets

#### No footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [peacock-glass-florenza-bracelet-no-footer.png](peacock-glass-florenza-bracelet-no-footer.png)
- **Alt text:** Peacock Glass — Florenza bracelet.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/florenza-vintage-bracelet-blue-purple-art-glass-cabochon-peacock-signed?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-peacock-glass-florenza-bracelet-no-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [peacock-glass-florenza-bracelet-footer.png](peacock-glass-florenza-bracelet-footer.png)
- **Alt text:** Peacock Glass — Florenza bracelet. Rozaya Boutique footer.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/florenza-vintage-bracelet-blue-purple-art-glass-cabochon-peacock-signed?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-peacock-glass-florenza-bracelet-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer with price — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [peacock-glass-florenza-bracelet-footer-price.png](peacock-glass-florenza-bracelet-footer-price.png)
- **Alt text:** Peacock Glass — Florenza bracelet. Rozaya Boutique footer showing $210.
- **Suggested topic:** `Bracelet`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/florenza-vintage-bracelet-blue-purple-art-glass-cabochon-peacock-signed?utm_source=pinterest&utm_medium=social&utm_campaign=bracelets&utm_content=pin-peacock-glass-florenza-bracelet-footer-price>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

### 57. Vintage Murano Glass Venetian Necklace Sommersi Fiorato Millefiori Aqua 1960s

- **Product page:** <https://rozaya-boutique.com/product/vintage-murano-glass-venetian-necklace-sommersi-fiorato-millefiori-aqua-1960s>
- **Price snapshot:** $207 (candidate capture, 2026-12-17)
- **Source photo:** [assets/batch3/vintage-murano-glass-venetian-necklace-sommersi-fiorato-millefior.jpg](assets/batch3/vintage-murano-glass-venetian-necklace-sommersi-fiorato-millefior.jpg)
- **Pinterest title:** Aqua Murano | Venetian glass necklace

**Description (shared by all three variants):**

> Exquisite vintage Venetian Murano glass necklace featuring a stunning array of artisanal techniques from the 1960s. See more photos and details at Rozaya Boutique.

- **Board:** Vintage & Collectible Necklaces

#### No footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [aqua-murano-venetian-glass-necklace-no-footer.png](aqua-murano-venetian-glass-necklace-no-footer.png)
- **Alt text:** Aqua Murano — Venetian glass necklace.
- **Suggested topic:** `Necklace`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-murano-glass-venetian-necklace-sommersi-fiorato-millefiori-aqua-1960s?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-aqua-murano-venetian-glass-necklace-no-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [aqua-murano-venetian-glass-necklace-footer.png](aqua-murano-venetian-glass-necklace-footer.png)
- **Alt text:** Aqua Murano — Venetian glass necklace. Rozaya Boutique footer.
- **Suggested topic:** `Necklace`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-murano-glass-venetian-necklace-sommersi-fiorato-millefiori-aqua-1960s?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-aqua-murano-venetian-glass-necklace-footer>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

#### Footer with price — Prepared / unpublished (Pinterest draft not confirmed)

- **Pinterest ID:** Not published
- **Image:** [aqua-murano-venetian-glass-necklace-footer-price.png](aqua-murano-venetian-glass-necklace-footer-price.png)
- **Alt text:** Aqua Murano — Venetian glass necklace. Rozaya Boutique footer showing $207.
- **Suggested topic:** `Necklace`
- **Topics at publish:** Not applicable; not published
- **Destination URL:** <https://rozaya-boutique.com/product/vintage-murano-glass-venetian-necklace-sommersi-fiorato-millefiori-aqua-1960s?utm_source=pinterest&utm_medium=social&utm_campaign=necklaces&utm_content=pin-aqua-murano-venetian-glass-necklace-footer-price>
- **Public read-back:** Not published. Prepared locally; no Pinterest draft confirmation is recorded.

## Reference and scope notes

- The Batch 2 image filenames and full pin copy remain linked as local assets in the per-entry records above.
- Batch 3’s review sheet is [`batch-3-review.jpg`](batch-3-review.jpg).
- The 142 previously published statuses were carried forward from full pin IDs in the former local queue; this does not mean each received a public read-back in this workflow.
- The 24 remaining unpublished Batch 3 variants are all three variants for #50–57. The owner authorized publication after the 2026-12-18 preflight. Five variants were published on 2026-12-28 after refreshed listing/draft checks, with no repeat limit warning. The only Pinterest draft card directly observed in the original group was #48 footer, which has since been published.
