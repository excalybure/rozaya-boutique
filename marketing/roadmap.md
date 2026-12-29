# Traffic Roadmap

Goal: bring qualified visitors to the website. Order matters: fix what turns
visitors away, then add channels one at a time so that each one's results can be
read in GA4.

## Phase 0: Foundations (week 0 to 1)

Most of this is already done; confirm it before sending traffic.

- [ ] Confirm Google Merchant Center free listings are approved and watch the
      weekly eligible/not approved count
      ([search/](search/README.md)).
- [ ] Confirm GA4 receives sessions with UTM parameters (open a UTM link in a
      private window, accept analytics, and check **Realtime**). For subsequent
      weekly attribution, use the [local GA4 report](measurement/README.md#local-ga4-report).
- [ ] Confirm a GA4 internal-traffic filter so owner visits do not hide real
      traffic ([docs/growth-and-conversion.md](../docs/growth-and-conversion.md#2-measurement-stack--known-blind-spots)).
- [ ] Pick the **launch set**: 20 to 30 in-stock pieces with good cover photos
      and complete listings, plus the 6 to 8 collection pages in
      [measurement/](measurement/README.md#landing-pages).
- [ ] Choose one brand handle and check it is free on Pinterest, Instagram,
      TikTok, YouTube, and Facebook. Use the same name, logo, and bio text on all.
- [ ] Confirm the signup (slide-in/footer) and discount code work end to end.

## Phase 1: Pinterest and Content Engine (weeks 1 to 4)

Pinterest first because it behaves like a search engine, links directly to the
site, and keeps sending traffic after the pin is posted.

- [x] Create a Pinterest business account and claim `rozaya-boutique.com`;
      verified in [Pinterest setup](social-media/pinterest/README.md).
- [ ] Create boards that match the collections.
- [x] Publish the initial Pinterest pin batch of 20–30 pins. The ledger records
      147 of 171 Batch 3 variants with Pinterest IDs, beyond that target; this
      is a record count, not a fresh account-wide live audit. See the
      [Pinterest Pin Ledger](social-media/pinterest/pins/README.md).
- [ ] Ongoing cadence of 5–10 new pins per week remains paused. Five of the
      one-time authorized Batch 3 group of 29 variants were published on
      2026-12-28; 24 remain. See the
      [Pinterest Pin Ledger](social-media/pinterest/pins/README.md).
- [ ] Set up the content engine: a folder of product photos per piece, a caption
      template, and a first test of photo-to-video in Zeely or CapCut
      ([content/](content/README.md)).
- [ ] Create the Instagram and Facebook profiles. Revive the Facebook Page with
      a first post and a complete About section.

**Exit check:** The 20+ pin milestone is documented by ledger IDs, but this is
not a fresh live audit. Batch 3 destinations are UTM-tagged; a full audit of
older account pins is not recorded. Pinterest-attributed GA4 sessions remain
unverified, so the measurement part of this check is still open.

## Phase 2: Short Video on All Channels (weeks 3 to 8)

One video, posted four times: YouTube Shorts, TikTok, Instagram Reels, Facebook
Reels.

- [ ] Create the TikTok and YouTube accounts.
- [ ] Start with two repeatable formats (for example **Piece of the day** and
      **Hallmark spotted**; see [content/](content/README.md#video-formats)).
- [ ] Target 3 videos per week across all four channels; keep to this for at
      least 6 weeks before judging the format.
- [ ] Every video gets a UTM link where a link is allowed (bio, description,
      Pin), and a spoken or on-screen call to action (**"Link in bio"**).
- [ ] Repost the best videos as Pins.

**Exit check:** 6+ weeks of posting; a clear read in GA4 on which channel and
format produced engaged sessions.

## Phase 3: Community and Authority (weeks 6 and later)

- [ ] Join and take part in a few collector communities
      ([reddit-and-communities/](social-media/reddit-and-communities/README.md)).
      Contribute before ever posting a link.
- [ ] Add a "Collector's guide" style content series (how to read hallmarks,
      Bakelite testing, Art Deco vs Victorian) that doubles as YouTube, blog,
      and Pin content. Only state facts you can verify.
- [ ] Package inserts: add the business card with the QR code to marketplace
      orders, where the platform's rules allow it
      ([marketplaces/](marketplaces/README.md)).
- [ ] Consider an occasional live show (Instagram or TikTok Live) only if video
      is already performing. Do not use Whatnot to redirect buyers.

## Email (Deferred)

No campaigns until a list exists. Until then:

- Keep the on-site signup and discount code visible on pages that receive
  campaign traffic.
- Track signups per source in GA4 if possible, or compare signups week over
  week against traffic.
- **Trigger to start email:** once the list is large enough to send a "3 new
  finds" message that people open. A suggested starting point is **50
  subscribers**; adjust to taste.

## Paid (Deferred)

Not before Phase 2 results exist **and** these blockers from
[docs/growth-and-conversion.md](../docs/growth-and-conversion.md#4-open-blockers--gaps)
are closed:

- Merchant Center approval is confirmed.
- Checkout purchase attribution is verified.
- A break-even cost per order is calculated from real margin.

Zeely's ad features and any Meta/TikTok/Pinterest ads need a tracking pixel, which
is **not approved**. Zeely is therefore used for creative (video, copy) only for
now.

## Weekly Cadence

| Day        | Time       | Task                                                                |
| ---------- | ---------- | ------------------------------------------------------------------- |
| Monday     | 15 min     | Metrics pulse ([measurement/](measurement/README.md#weekly-review)) |
| Mon to Tue | 60-90 min  | Batch-create the week's content from the launch set                 |
| Wed to Sun | 10 min/day | Post or schedule, reply to comments and messages                    |
| Friday     | 10 min     | Note what worked; pick next week's pieces and collections           |

## Decision Rules

- **Judge a channel after 6 weeks and at least 15 posts**, not after a single
  post.
- **Keep a channel** if it sends engaged sessions, views of 2+ pages, or
  signups, even if the volume is small. **Pause it** if it produces only likes
  and no site visits after 6 weeks.
- **Double down** on the format and the collection with the best engaged
  sessions per hour of effort.
- **Cap the channel count.** At most four channels active at once until one of
  them is clearly working.

## Risks

| Risk                                          | Mitigation                                                             |
| --------------------------------------------- | ---------------------------------------------------------------------- |
| Posting stops after a few weeks               | Small batches, a fixed weekly slot, reuse each asset on every channel  |
| Sold one-of-a-kind items waste a pin or video | Link mostly to collections; sold items stay live with a **Sold** badge |
| AI video misrepresents an item                | No change to the piece itself; owner reviews every clip against photos |
| Account suspended for off-platform steering   | Use the URL or QR code only where the marketplace's policy allows it   |
| Low-quality traffic from broad social         | Prefer Pinterest, collection pages, and collector communities          |
