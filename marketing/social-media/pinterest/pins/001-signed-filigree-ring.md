# Pin 001: Signed Filigree Statement Ring (Size 8)

Status: **draft, not posted**. First pin; used to test the full flow
(pin → UTM link → GA4).

## Source Product

- Page: https://rozaya-boutique.com/product/antique-diamonds-gold-over-925-silver-statement-ring-size-8-designer-signed
- Price: $385 USD, in stock, used condition (from the page's structured data at
  the time of drafting).
- Facts taken from the listing: gold-plated 925 sterling silver; rectangular
  openwork filigree face; pavé-set stones described in the listing as diamonds;
  8 mm polished gold-tone band; face 30 mm × 16 mm; 15.5 g; size 8; interior
  hallmarked `925` and a monogram, signed `JF`.

## Open Check Before Posting

- [x] **Stones are diamonds.** Confirmed by the owner; the listing is correct.
- [x] The URL handle contains "antique" but the listing does not claim an era.
      The pin leaves it out, as the owner confirmed.
- [x] Ring is in stock (confirmed by the owner when drafting).
- [ ] Re-check it is still in stock at posting time.

## Pin Image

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

## Pin Copy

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

## After Posting

- [ ] Open the tagged link in a private window, accept analytics, and confirm
      the session appears in GA4 Realtime as `pinterest / social`.
- [ ] After 7 days, record impressions, saves, and outbound clicks in the
      weekly log.

## Not Done On Purpose

- No claim about the maker behind the `JF` monogram, the age or era, or the
  gold content beyond "gold-plated".
- No Pinterest tag on the site.
