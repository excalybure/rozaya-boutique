# Content Engine

One pipeline turns the product photos already on the website into content for
every channel. Photos are the only source material today, so the formats below
need no new shooting.

## Principles

- **Make once, post many times.** A 9:16 video becomes a Short, a TikTok, a Reel,
  a Facebook Reel, and a Pin.
- **Show the real item.** Photos come from the Shopify listing. Use the cover
  photo and the detail and hallmark shots.
- **Name facts only when the listing states them.** Copy captions from the
  description rather than writing new claims.
- **Honest brand voice.** Follow
  [docs/brand-and-storefront.md](../../docs/brand-and-storefront.md).

## AI Rules

Zeely and similar tools may be used for:

- slow zooms, pans, and transitions on real photos
- AI-generated models wearing the piece
- small touch-ups to photos (lighting, background, dust, minor cleanup)
- background music, captions, and voiceover
- caption and script drafts (always checked against the listing)

Not allowed:

- generating or redrawing the jewelry, or changing color, stones, engraving, or
  hallmarks
- any image-to-video effect that visibly warps the piece (review every clip)

Label realistic AI-generated or altered content only where the platform requires
it (YouTube, TikTok, and Meta each have a setting and their own rules). The
site's Legal Notice already discloses digitally edited photo backgrounds.

## Video Formats

Start with two. Add more only once those two are routine.

| Format                    | Length     | Shape                                                                                                 |
| ------------------------- | ---------- | ----------------------------------------------------------------------------------------------------- |
| **Piece of the day**      | 10 to 15 s | Slow push-in on the cover photo, then 2 to 4 detail photos, name and key facts as text, "link in bio" |
| **Hallmark spotted**      | 10 to 20 s | Zoom to a hallmark or signature photo, one line on what it is (only if verified), then the piece      |
| **New finds**             | 15 to 25 s | 3 items in quick cuts, one line each, ends on the collection name                                     |
| **Which would you wear?** | 10 s       | Two pieces side by side, ask for comments                                                             |
| **Collector's note**      | 20 to 40 s | One educational point (how to read a hallmark, how Bakelite is tested), photo-led                     |
| **Under $100 picks**      | 15 s       | Three affordable pieces, links to `/search/under-100`                                                 |

Hooks (first 2 seconds), as plain statements about the piece, such as the
material or hallmark stated on the listing, not claims that cannot be verified.

## Batch Workflow

1. **Pick pieces.** From the launch set, choose 6 to 8 in-stock items per week;
   mix collections.
2. **Collect assets.** Save the cover photo, hallmark/detail photos, title, URL,
   and listing facts per item in a working folder outside git. Use
   `product-images/` (untracked) or a dedicated local folder; do not commit
   images.
3. **Write copy.** One caption, one Pin title/description, three hashtags max for
   video, and the UTM link. Use the templates below.
4. **Make video.** Create a vertical 1080x1920 clip (Zeely, CapCut, or local
   ffmpeg).
5. **Review.** Compare each clip against the real photos; fix or discard
   anything that changes the item.
6. **Schedule.** Pinterest and Meta Business Suite offer free scheduling;
   YouTube and TikTok also allow scheduled uploads.
7. **Log.** Record piece, date, channel, and UTM in the weekly log.

## Caption Template

```text
[Piece name as in the listing]
[One or two verified facts: material/hallmark, size, condition note]
[One line on why it is interesting or how to wear it]
Link in bio · rozaya-boutique.com
#vintagejewelry #[category] #[era or style]
```

## Pin Template

```text
Title (up to 100 characters, keyword first):
  [Material/hallmark] [Type] [Era or maker if verified] | Vintage Jewelry
Description (up to 500 characters):
  Plain description from the listing, condition note, and the collection name.
Link: UTM-tagged collection or product URL
Board: matching collection board
```

## Brand Assets Needed

- [ ] Logo for avatars (square, readable at small size)
- [ ] Short bio (about 150 characters)
- [ ] A consistent handle across platforms
- [ ] A text-on-video style (font, color, position)
- [ ] A short list of music or sound options with usage rights, platform
      libraries are the safest choice for business accounts

Existing brand material lives in the untracked `brand-images/` folder.
