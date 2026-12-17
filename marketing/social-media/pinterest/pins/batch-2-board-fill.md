# Board-Fill Pins (Batch 2)

Status: forty product pins.

- **1 to 22:** on Pinterest, with UTM links, as of the public profile data read on 2026-12-15. Fourteen were new pins for the thin boards (1 to 14) and eight were original pins rebuilt after they were deleted (15 to 22). Facts come from each live listing's structured data and description on 2026-12-12 (1 to 14) and 2026-12-13 (15 to 22); all showed `InStock`, used condition. The price is baked into these images, so re-check it before reposting.
- **23 to 32:** also on Pinterest. They were made from plain listing photos and are recorded here so the sheet covers every posted product pin.
- **33 to 40:** drafts, not posted. They cover every in-stock listing over $300 that had no pin on 2026-12-15. These images carry no price.

## Footer experiment (three versions of each product)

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

## How to post

1. Pick the pin's **Board** below, upload the PNG from [`pins/`](.), and paste the title, description, alt text and link. Add the **Tags** as topic tags: Pinterest allows up to 10, so type each comma-separated phrase and press Enter, with no `#`.
2. Use the tagged link exactly as given. If Pinterest rejects a long link, paste it again or use the plain product URL.
3. After posting, **save** the pin to the board listed under _Also save to_ (Pinterest saves keep the same link).
4. Pins 15 to 22 are the original pins that were deleted from Pinterest and rebuilt, so post them like the rest. Their prices and stock were re-checked on 2026-12-13 (all `InStock`).
5. Pins 33 to 40 have no price on the image. Re-check that each listing is still in stock first.

## Pins

### 1. Art Deco Sterling Silver Amethyst and Marcasite Pendant Necklace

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

### 2. Art Deco Sterling Silver Onyx

- **Image:** [`pins/art-deco-onyx-marcasite-clip-on-earrings.png`](art-deco-onyx-marcasite-clip-on-earrings.png) ($196)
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

### 3. Vintage PJP Art Deco Geometric Pendant Necklace with Black Onyx

- **Image:** [`pins/pjp-art-deco-onyx-geometric-pendant-necklace.png`](pjp-art-deco-onyx-geometric-pendant-necklace.png) ($145)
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

### 4. Lapis Lazuli Statement Bib Necklace

- **Image:** [`pins/lapis-lazuli-fan-bib-statement-necklace.png`](lapis-lazuli-fan-bib-statement-necklace.png) ($245)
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

### 5. 14K Yellow Gold and Amethyst Beaded Bracelet

- **Image:** [`pins/14k-gold-amethyst-bead-bracelet.png`](14k-gold-amethyst-bead-bracelet.png) ($255)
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

### 6. Vintage Navajo Handmade Turquoise Chip Necklace with Sterling Silver

- **Image:** [`pins/navajo-turquoise-chip-sterling-necklace.png`](navajo-turquoise-chip-sterling-necklace.png) ($245)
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

### 7. Vintage 14K Yellow Gold and Black Onyx Triple Strand Beaded Bracelet

- **Image:** [`pins/14k-gold-black-onyx-triple-strand-bracelet.png`](14k-gold-black-onyx-triple-strand-bracelet.png) ($285)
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

### 8. Ballou Sterling Silver Dogwood Earrings and Brooch Set with 18K Gold Centers

- **Image:** [`pins/ballou-sterling-dogwood-earrings-and-brooch-set.png`](ballou-sterling-dogwood-earrings-and-brooch-set.png) ($355)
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

### 9. Larimar 925 Sterling Silver Pendant and Earrings Set

- **Image:** [`pins/larimar-sterling-silver-pendant-earrings-set.png`](larimar-sterling-silver-pendant-earrings-set.png) ($155)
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

### 10. Blue Cubic Zirconia Flower Necklace and Earrings Set

- **Image:** [`pins/blue-cz-flower-sterling-necklace-earrings-set.png`](blue-cz-flower-sterling-necklace-earrings-set.png) ($125)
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

### 11. 950 Sterling Silver Tiger's Eye Necklace and Earrings Set

- **Image:** [`pins/tigers-eye-950-sterling-necklace-earrings-set.png`](tigers-eye-950-sterling-necklace-earrings-set.png) ($85)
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

### 12. Vintage Christian Dior Gold-Plated Pave Crystal Triangle Clip-On Earrings

- **Image:** [`pins/christian-dior-pave-crystal-triangle-clip-on-earrings.png`](christian-dior-pave-crystal-triangle-clip-on-earrings.png) ($260)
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

### 13. Vintage Ellen Designs Runway Gold-Tone Triple Heart Drop Clip-On Earrings

- **Image:** [`pins/ellen-designs-gold-triple-heart-drop-clip-on-earrings.png`](ellen-designs-gold-triple-heart-drop-clip-on-earrings.png) ($239)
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

### 14. Vintage Les Bernard Cleopatra-Style Enamel Cuff Bracelet

- **Image:** [`pins/les-bernard-enamel-cleopatra-cuff-bracelet.png`](les-bernard-enamel-cleopatra-cuff-bracelet.png) ($101)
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

## Notes

- Wording follows each listing. Maker and material claims (Dior, Ballou, Les Bernard, Ellen Designs, Navajo, larimar, 14K, 18K, tiger's eye) are the listing's, not independently verified. Check them before posting.
- Alt text is a draft and has not been checked against the photos, so verify it before use.
- Source photos for these pins are in `assets/sources/`. Most carry the IPTC AI-source tag, and `tools/make_pin.py` copies that tag into each PNG.
- Victorian and Vintage Bakelite boards stay empty: the site has no Victorian products, and the only Bakelite-collection listing is titled lucite.

### 15. Signed 925 Sterling Silver Statement Ring, Gold-Plated Diamond Filigree, Size 8

- **Image:** [`pins/signed-925-diamond-filigree-statement-ring.png`](signed-925-diamond-filigree-statement-ring.png) ($385)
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

### 16. Les Nereides Cherry Blossom Ring, Hand-Enameled Gold-Plated Adjustable, Retired

- **Image:** [`pins/les-nereides-cherry-blossom-ring.png`](les-nereides-cherry-blossom-ring.png) ($239)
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

### 17. Zuni Sterling Silver Turquoise and Black Onyx Swirl Inlay Pendant Necklace, Marked YLR

- **Image:** [`pins/zuni-turquoise-onyx-swirl-pendant-necklace.png`](zuni-turquoise-onyx-swirl-pendant-necklace.png) ($200)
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

### 18. Vintage Malachite Ball Drop Earrings, Solid 14K Gold, Stamped 14KP

- **Image:** [`pins/malachite-ball-drop-14k-gold-earrings.png`](malachite-ball-drop-14k-gold-earrings.png) ($145)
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

### 19. Sterling Silver 925 Wide Braided Rope Edge Cuff Bracelet, 18.7 g

- **Image:** [`pins/sterling-silver-braided-rope-wide-cuff-bracelet.png`](sterling-silver-braided-rope-wide-cuff-bracelet.png) ($143)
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

### 20. Vintage T. Sardelli & Sons 14K Gold Black Onyx Teardrop Earrings, Convertible 2-Way, 35 mm

- **Image:** [`pins/sardelli-14k-gold-black-onyx-teardrop-earrings.png`](sardelli-14k-gold-black-onyx-teardrop-earrings.png) ($245)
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

### 21. Miriam Haskell Vintage Purple Glass Seed Bead Torsade Necklace, Gilt Grape Leaf, Signed

- **Image:** [`pins/miriam-haskell-purple-glass-torsade-necklace.png`](miriam-haskell-purple-glass-torsade-necklace.png) ($675)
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

### 22. Julie Vos SoHo Link Necklace, 24K Gold Plate, Hammered Studded Links, Retired, 18 Inch

- **Image:** [`pins/julie-vos-soho-link-necklace.png`](julie-vos-soho-link-necklace.png) ($495)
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

## Pins already posted from the listing photo (23 to 32)

These ten pins were created earlier on Pinterest directly from listing photos, under the `vintage-estate` campaign, and had no entry in this sheet. Descriptions are copied from the live pins on 2026-12-15. Their tags and titles are not recorded here because Pinterest's public data does not expose them. Pin 30's description deliberately does not name a maker: the initials stamped on the back are not legible enough to attribute the pair.

### 23. Vintage 14K Yellow Gold Diamond-Cut Hoop Earrings, Made in Italy, 30 mm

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

### 24. Heavy Sterling Silver Byzantine King's Braid Cuff Bracelet, 60 g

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

### 25. Vintage 14K Gold Rhodochrosite, Pearl and Cloisonne Bead Necklace, Estate, 585 Stamped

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

### 26. Vintage Amethyst 14K Gold Heart Pendant Necklace, Faceted Bead, Designer Signed SF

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

### 27. Samuel Benham Handcrafted Silver and 18K Gold Gemstone Necklace, 90 g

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

### 28. Vintage 1980s 14K Yellow Gold Multi-Gemstone Swirl Ring, Size 8.75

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

### 29. Vintage Graduated Black Onyx Bead Necklace, Solid 14K Gold Spacers, 25 Inch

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

### 30. Vintage 14K Gold Filigree Post Earrings, Wavy Square Diamond-Cut Floral, 25 mm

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

### 31. Jacmel JCM 14K Yellow Gold Enamel Ladybug Bracelet, Multicolor, 7.25 Inches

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

### 32. HJ Italy 18K Two-Tone Gold 4 mm Sparkle Chain Necklace, 750, 9.13 g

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

## New pins for listings over $300 (33 to 40)

Eight in-stock listings priced over $300 had no pin on 2026-12-15. Their images carry no price, so they stay accurate if prices change. Every fact is from the listing; all are used condition. Re-check stock before posting. The alt text is a draft; no photo was checked against it, so verify it before use.

### 33. Authentic Vintage Effy Sterling Silver 18K Gold Diamond Half-Hoop Earrings

- **Image:** [`pins/effy-sterling-18k-gold-diamond-half-hoop-earrings.png`](effy-sterling-18k-gold-diamond-half-hoop-earrings.png) (no price; footer reads "One only")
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

### 34. Vintage Akoya Keshi Pearl Five-Strand Necklace, 14/20 Gold-Filled Clasp, 8 Inch Drop

- **Image:** [`pins/akoya-keshi-pearl-five-strand-necklace.png`](akoya-keshi-pearl-five-strand-necklace.png) (no price; footer reads "One only")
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

### 35. Vintage World Travelers Silver Charm Bracelet, 55 g, London, Las Vegas and Munich Charms

- **Image:** [`pins/world-travelers-silver-charm-bracelet.png`](world-travelers-silver-charm-bracelet.png) (no price; footer reads "One only")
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

### 36. Italian Lapis Lazuli 14K Gold Necklace, 16 Inch Chain

- **Image:** [`pins/italian-lapis-lazuli-14k-gold-necklace.png`](italian-lapis-lazuli-14k-gold-necklace.png) (no price; footer reads "One only")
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

### 37. Sterling Silver and 18K Gold Heart Amethyst and Pink Sapphire Dangle Earrings, Signed

- **Image:** [`pins/amethyst-pink-sapphire-heart-dangle-earrings.png`](amethyst-pink-sapphire-heart-dangle-earrings.png) (no price; footer reads "One only")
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

### 38. Lagos Sterling Silver Green Malachite Caviar Beaded Drop Earrings, 925

- **Image:** [`pins/lagos-malachite-caviar-drop-earrings.png`](lagos-malachite-caviar-drop-earrings.png) (no price; footer reads "One only")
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

### 39. Rare Handmade Sterling Silver Dogwood Cuff Bracelet, Signed Mountain Makers Asheville

- **Image:** [`pins/mountain-makers-dogwood-cuff-bracelet.png`](mountain-makers-dogwood-cuff-bracelet.png) (no price; footer reads "One only")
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

### 40. Genuine Aquamarine Gold-Plated Bezel Faceted Stone Statement Necklace, 36 Inch

- **Image:** [`pins/aquamarine-bezel-statement-necklace.png`](aquamarine-bezel-statement-necklace.png) (no price; footer reads "One only")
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
