# Portfolio — Session Handoff Log

> **Purpose:** A living record of this working session so the work can be continued
> from any account/machine. Claude maintains and updates this file automatically;
> share it to resume elsewhere. **Last updated:** 2026-12-14.

---

## 0. START HERE (state as of 2026-12-03)

**To resume on another account:** open the project folder in Claude Code and say
*"Read CONVERSATION_LOG.md and continue from where we left off."* Read §0, §1, §2, §6 first.

- **Live site:** https://www.sarkarpankaj.com (custom domain on Vercel, apex → www). Vercel auto-deploys `main`.
- **Last pushed commit:** "Shared facts strip and hero banners for all case studies, joined problem story" (2026-12-15), covering every entry below marked "pushed 2026-12-14" or "pushed 2026-12-15". Only `public/assets/delhivery-logo.png` is left untracked on purpose.
- **Open questions for the user:**
  1. Courier booking tile: "50%" vs "+50%" (rate or increase?). CV says 60% — update the CV.
  2. Refer & Earn: card says 6,000+ new users/month (matches case study); CV says 11,000+ active in 3 months.
  3. Cross Border tile shows "0 → 1" until real data arrives.
  4. Testimonial: needs a real quote (name + role) — never invent one.
  5. Add the NBT internship (World Book Fair 2023) to "The road so far"?
  6. Turn on Analytics in Vercel → project → Analytics after the push.
  7. Hackathon place: About photo says "2nd Prize", CV says 3rd. Stamp caption "Enna Ernaux" vs CV's NDWBF 50th stamp.
- **Local builds:** `next build` (Turbopack) fails locally on Google Fonts at HEAD too — not caused by recent work; Vercel builds fine. Use `npx next build --webpack` to verify locally.

---

## 1. Project at a glance

- **What:** Pankaj Sarkar's personal design portfolio.
- **Location:** `/Users/pankaj/Documents/Folio/Code Base`
- **Stack:** Next.js 16.3.4 (App Router, Turbopack) · React 19 · Tailwind CSS v4 · TypeScript
- **Repo:** https://github.com/pankajsarkar1-ui/Pankaj-Portfolio.git — **personal** GitHub account, **public** repo.
- **Branch:** `main` (push target `origin/main`).
- **Dev server:** `npm run dev` (port 3000). In the Claude desktop app it's launched via the preview tool as the `folio` launch config.
- **Commit attribution:** commits end with a `Co-Authored-By: Claude …` line.

### Working rhythm
Typical loop: user gives a UI request → Claude edits source → verifies on localhost (browser preview, DOM/computed-style checks, screenshots) → user says **"commit and push"** as a separate explicit step. **Do not commit or push unless asked.**

---

## 2. Standing constraints & preferences

- **Public repo / privacy:** screenshots on the site must have personal data (home addresses, phone numbers) cropped or blurred before publishing. The site is public.
- **Dark mode:** a full dark-mode module exists but is **switched off**. Keep it disabled until the user explicitly says **"bring back"**. Re-enable steps live in `src/components/theme/README.md`.
- **Typography rule (current, since 2026-12-14):** **Satoshi everywhere** (user: "change the entire website with satoshi font"). Only exception: Caveat for the handwritten "Hi," on About. (See §4.)
- **Maintain this log:** keep `CONVERSATION_LOG.md` updated as work progresses so the session can be handed off. Share it on request.

---

## 3. Commit state (historical — see §0 for the current state)

Branch `main`, pushed to `origin/main` (+ this log). The session's work is
**committed and pushed** — a fresh clone now has all of it. Commits added this
session (newest first):

| Commit | Summary |
|---|---|
| `0bae75e` | Pill nav leads with the logo (held still), smaller cup. |
| `d258ea2` | Floating back-to-top button over the footer. |
| `ed0dbc1` | Contact footer as a café counter: menu board + printing receipt with Place order (section 5g). |
| `aeef30f` | Work page `/work` with Selected / Product / Visual / Experiments (section 5h). |
| `08e0cb4` | About page `/about`: plug profile, Beyond Work piles, timeline; frosted Lightbox; nav to new pages; Caveat (sections 5d–5f). |
| `20bd14d` | Handoff log update for Coins and Refer & Earn. |
| `80348a3` | Refer & Earn case study; homepage cards for Coins and Refer & Earn now link to their pages. |
| `9e8b00a` | Delhivery Coins case study (with illustrative Impact figures, flagged on the page). |
| `b0109b8` | Shared case-study blocks (`CasePrimitives`, `Phone`), image quality 90, More-work arrow fix. |
| `e4e7113` | Order Tracking: sharper problem statement (escalation thread, knowledge gap, problem-statement band, image placeholders). |
| `dd3a91b` | Case rail: back CTA once stuck; larger, spaced, clearer tabs. |
| `6be4fb1` | Add a session handoff log for cross-account continuation (`CONVERSATION_LOG.md`). |
| `170ecce` | Order Tracking: left-aligned back button, iteration placeholder, selectable map views (`page.tsx`, `orderTracking.ts`, `MapViews.tsx`). |
| `c7d9cb1` | Theme-aware favicon from the logo mark (`icon.svg` added, `favicon.ico` removed). |
| `cd6c109` | Self-host Satoshi for body, keep Anek for headings (`layout.tsx`, `globals.css`, `src/app/fonts/`, `Nav.tsx`, `PillNav.tsx`, `TabChips.tsx`, `CaseNav.tsx`). |
| `5b60ad2` | (prev session) Dark-mode module, switched off. |
| `df05c02` | (prev session) Rebuild the Order Tracking case study around visuals. |

**Now committed** (`dd3a91b`, `e4e7113`). Kept below for reference:
- `src/components/CaseNav.tsx` — the sticky rail now reveals a left-aligned
  "All work" back CTA (+ divider) once it's stuck to the top; tab font
  14px → 15/16px; tabs spaced out (gap 10/16px); unselected text darker
  (`text-ink-body`); selected tab semibold.
- **Problem section strengthened** (from an internal leadership escalation —
  used for patterns only; no names, emails or quotes on the page):
  - `src/content/orderTracking.ts` — new lede naming Amazon/Flipkart/Myntra/
    Meesho; new `moment`, `thread`, `gap`, `statement` blocks.
  - `src/components/case/EscalationThread.tsx` — customer vs support thread
    ending in "Escalated" ("Five messages. Zero answers.").
  - `src/components/case/KnowledgeGap.tsx` — "What the customer saw" vs
    "What our systems knew" (3 rows) + route-screenshot placeholder.
  - `src/components/case/ImagePlaceholder.tsx` — reusable dashed placeholder
    sized to the coming image (`tone` surface/white).
  - `CaseIcons.tsx` — added `image` glyph.
  - `page.tsx` — Problem order is now: heading/lede → "Where is my package?"
    → festive-gift moment (+ photo placeholder) → escalation thread → one
    parcel three stories → date that keeps moving → knowledge gap → blue
    problem-statement band ("Tracking only ever looked backwards." + customer
    / support agent / brand).
- `CONVERSATION_LOG.md` — this file (ongoing edits fold into the next commit).

**Untracked, left as-is:** `public/assets/delhivery-logo.png` (unreferenced,
pre-existing).

---

## 4. Typography system (current)

- **Satoshi is the only typeface** (2026-12-14). `--font-sans`, `--font-display` and `--font-mono` in globals.css all point at `--font-satoshi`, so the existing `font-display` / `font-mono` classes keep working but render Satoshi.
- Self-hosted via `next/font/local` in `layout.tsx`: 300, 400, 400 italic, 500, 500 italic, 700, 700 italic, 900. Files are in `src/app/fonts/*.woff2`. The new weights were converted from the user's `~/Downloads/satoshi.zip` with fontTools (same set as `Assets/Type/satoshi.zip`).
- Removed: Anek Devanagari, Inter, Manrope, Plus Jakarta Sans, IBM Plex Sans/Mono, DM Sans, Poppins. The three banner-card animations (`TrackingAnimation`, `LevelCardAnimation`, `CoinCardAnimation`) now use Satoshi too.
- Share card (`opengraph-image.tsx`): Satoshi Bold headline (`src/app/_og/Satoshi-Bold.otf`); `AnekLatin-Bold.ttf` deleted.
- Kept by choice: Caveat for the About "Hi," handwriting (user confirmed 2026-12-14: keep it handwritten).
- Satoshi sets wider than Anek. All pages were checked at 1440 and 390: no clipped headings and no sideways scroll. The Order Tracking meta value "Android · iOS · Web" now wraps at the dots (`<wbr>`) on phones.

---

## 5. Order Tracking case study — structure

Route: `/work/order-tracking`. Page: `src/app/work/order-tracking/page.tsx`. Copy: `src/content/orderTracking.ts`.

**Hero redesign (uncommitted; user: "looks very vanilla"):** the title now shares a row with `src/components/case/RouteHero.tsx` from lg (stacked below that). It shows a parcel riding a route across a faint Maharashtra map, Nashik → Nanded → a pulsing pin at Wardha (the places on the case-study screens). The covered road draws in (`routeDraw` keyframes in globals.css), the parcel moves with SVG `animateMotion` to 70% of the way, and an "Expected delivery · 28 Oct · 2 days left" card lands beside it. A "Live in the Delhivery app" chip with a pinging dot sits above the h1. The meta row is now a ruled 4-up strip (2×2 on phones) with values in the display face, and " · " separators get their own spacing. The blue band of five tilted, bare screens (user: "looks very bad") is rebuilt in `src/components/case/TrackingStates.tsx`, still as a banner (a journey-strip version was rejected: the user wants a banner). The blue is now lit from above (radial #5b6bff → #3a49e6 → #2330b0) with the grid floor at 30%. The five states (placed, pickup today, on the way, arriving today, delivered) stand in a shallow arc: the centre phone is largest, and the others step down to 0.9 and 0.8 with small drops and ±2.5°/±5° tilts. Each screen is in a real dark bezel with a soft deep shadow, cropped to its top (9:19) and running off the bottom edge. Phones show the middle three. Coins and Refer & Earn still use the old plain hero.

**Route hero map (pushed 2026-12-14):** `RouteHero.tsx` was first redrawn as a street-level city map with lollipop pins. The user then said it was too zoomed in for parcels crossing India and sent a regional maps-app view, so it is now at **regional scale**: mint land #eaf4f1 with greener terrain patches, the Godavari and Wainganga, dotted state borders, pale highways #c4cdf1, state names (MAHARASHTRA, TELANGANA, MADHYA PRADESH, CHHATTISGARH) and city dots and labels (Aurangabad, Amravati, Nagpur, Yavatmal, Chandrapur, Karimnagar, Raipur; positions approximate). The route follows highways: Nashik → Aurangabad → Nanded hub → Yavatmal → Wardha, with the parcel at 70%. Lollipop pins kept and scaled down: blue #2397fa for pickup, red #ee1c3a for the drop with a pulse. Tags: "Nashik · Picked up", "Nanded hub", "Drop · Wardha". Checked at 820 and 390.

**Hero spacing pass (pushed 2026-12-14; user: spacing off, facts too big, sections almost clashing):** hero column gap 32/40 → 40/64px, title-to-map gap lg 48 → 72px; the facts strip values went from 18/24 to 16/18px with a rule above and below and tighter padding; the phone banner sits 40/72px below the strip (was 8/16). Map labels de-cluttered: "Nashik · Picked up" above its pin, "Nanded hub" to the left of the hub (no longer under the ETA card), "Drop · Wardha" over its pin, MAHARASHTRA moved to the bottom-left, Telangana label dropped (its border stays).

**One facts strip for all case studies (pushed 2026-12-14):** Order Tracking's ruled facts strip is now `FactStrip` in `CasePrimitives.tsx`: four columns with drawn rules and dividers, two by two on phones, values 16/18px bold. Coins and Refer & Earn use it in place of their plain top-ruled `dl`, with the same hero rhythm as Order Tracking: the title block, then a 40/64px gap, then the strip, then the band at 40/72px.

**Order Tracking rebuilt as an interview case study (uncommitted, 2026-12-15):** The user said the story didn't state the exact problem, the research was unclear, and the result wasn't shown clearly. They asked for a "stellar" case study that answers interview questions, with placeholders for phone screens and vector scenes, and said to "fake it a bit". Figma MCP was still not connected, so the work used existing content.

New nav: Overview · Problem · Goals · Research · Insights · Directions · Solution · Impact · Learnings.
- **Overview** (new): a TL;DR of three cards (The problem / What I did / The outcome, with the outcome in accent blue) and a "My role" line.
- **Problem**: the festive-gift scene placeholder sits above the story in the chat panel, via a new `scene` slot on `EscalationThread`. "Three root causes" follow as numbered chips, then each piece of evidence under a "Root cause n" eyebrow, in this order: KnowledgeGap, EtaDrift, PlatformShots. The statement band now has a "Problem statement" label, a one-line statement, who it hurts, and "The design question: How might we make tracking answer 'when' with confidence, even when the journey goes wrong?"
- **Goals**: three metric cards added (Primary: tickets per shipment; Experience: tracking-page revisits; Guardrail: delivery-date accuracy).
- **Research**: retitled "I went where tracking breaks."; adds an intro and four stat cells (5 failure modes, 7 interviews, 7 apps, 1 week on site). "With my alter ego" became "Questioning the brief" (label "Devil's advocate"). The customer 6 and 7 quotes carry dark scene placeholders.
- **Insights** (new): four insight cards, each with its evidence and a principle P1–P4 (Lead with the promise / Explain every delay, in place / Show what's next, not just what's done / One system on every surface).
- **Directions** (was "The turn"): three direction cards A/B/C with phone placeholders and pro/con; C is marked Shipped. Then the StoryTrack, then the Goa band with a team scene under "7 days in Goa".
- **Solution** (`div#solution` wrapping anatomy, flow, a new prototype block and edge): every part carries P-chips (the `Answers` helper) from `anatomy.answers`. The flow band adds "The same system on the web" with a browser placeholder. The prototype shows three phone placeholders (Order placed, Delay alert, Map expanded), a swipe row on phones.
- **Impact**: the real 50% bars stay. Three secondary metric cards show dashed `Tbd` placeholders (−xx%, xx%, x.x → x.x) until `impact.secondary[].value` is filled. A "shipped" row shows real counts (3 surfaces, 6 journey states, 8 edge-case states).
- **Learnings** (new): three reflections and a "Next" line.
- Subtitle: "Tracking told 3M+ people a day where their parcel had been. I redesigned it to tell them when it will arrive, and why, whenever that changes."

New `src/components/case/Placeholders.tsx`:
- `ScenePlaceholder` draws SVG motifs (gift/clock/phone/rain/team) in light or dark, with a "Scene" chip;
- `ShotPlaceholder` draws a phone or browser skeleton with a "Screen" chip;
- `Tbd` is an inline dashed figure.

**Marked DRAFT in the content file, for the user to confirm:**
- `overview.role`;
- `turn.directions` (what versions A/B/C actually were);
- `learnings`.

Metrics have no invented numbers: missing figures are `null` and show as dashed boxes. Checked at 1440 and 375, with no overflow and no dev-overlay issues.

**Order Tracking: Goa scene is a real illustration (pushed 2026-12-21):** The user sent an illustration (four people in a meeting room by the sea, one at a whiteboard) to replace the "A week on site in Goa" scene placeholder, with the background taken from Figma (file "Practice DS", node 1603:88406: a soft wash, pale blue #e1f4fe from the top-left, a faint pink glow top-right and bottom-centre, over #f5faff). Saved as `tracking/goa-team.webp` (1672×941). The figure now shows it full-width on that wash, with `mix-blend-multiply` so the drawing's pale ground takes the wash's tint, and a white pill caption "A week on site in Goa". The left column widens from 360px to 440px so the wide image reads. `ScenePlaceholder` is no longer imported on this page. Content: `execution.image` (src, alt). Then "use this BG instead of blue": the whole "7 days in Goa" band now sits on that wash instead of the blue band (a new `.bg-wash` class in globals.css; the band uses the plain tone with a light ring, so no grid floor). Text turns dark to read on it: the heading in ink with the "7" in accent blue, the body in ink-body, the chips white with an ink outline. The image card keeps the wash with a light ring and a soft shadow. Then "keep the title on subtext not on illustration" and a white border instead of a shadow: "7 days in Goa" moves to the text column, above the paragraph (on phones the text column comes first, so the title still opens the section); the image card drops its shadow and ring for a 6px white border. Then "make the image bigger and reduce border stroke 60%": the image column grows from 440px to 580px on desktop (gap 64px to 56px), and the border goes from 6px to 2.4px. Then "the sides has too much white space. reduce the white space by 80%", cropping if needed: the band's padding around the image drops from 48px to 10px (22px to 10px on phones), and on desktop the image stretches to the band's full height and crops to fit (object-cover, anchored a little left of centre so the team stays in view). The text column keeps its own padding (48px top, bottom and right; 38px on tablets). Then "revert to prev one": undone, back to the 48px padding with the whole image uncropped.

**Order Tracking goal illustrations redrawn in 3D (pushed 2026-12-21):** "make a better openbox": the Goal 2 parcel (`GoalArt.tsx`, `ParcelArt`) is now a three-quarter view open carton: two shaded near sides, a dark inside seen through the rim with a soft lime glow, four flaps folded open, a shipping label and a floor shadow. It is drawn in two parts (`OpenBox` back and front) so the dashed threads rise out of the inside; the two pills level with the box now take their thread at their inner end instead of hanging in a U. Then "make better illustration" for Goal 1 (`TicketsArt`): the ticket piles are redrawn at the same angle as 3D stacks of slips (11, 5 and 1), the top slip of each showing its writing, the goal slip in green with the lime tick, the question bubble over the tall pile and the dashed trend arrow down to the goal. The unused `bg` prop is gone.

**Order Tracking: before and after, above the prototype (pushed 2026-12-21):** The user asked for "a before and after before prototype", sharing the old screen in Figma (file "C2C - Direct - Final Designs", node 7664:86661, "OrderDetails"). New white section just above the prototype: "Before and after" with the old screen (exported at 2x, grey side strips trimmed, saved as `tracking/screens/before.webp`) beside the new one at the same stage, waiting for pickup (the existing `tracking/screens/proto-placed.webp`). Each sits in a phone frame at its own height, under a Before/After pill, with three short points read off the screens: before has crosses ("A date and a status, nothing else", "No map, so no way to see where the parcel is", "Help means opening a ticket"), after has ticks ("The route on a map, with hubs and expected dates", "The date up front, in its own card", "Every step with a time, and what happens next"). Content in `orderTracking.ts` as `beforeAfter`. Then "make the borders slimmer" and the status bar "getting chopped off from left and right": the frames now copy the prototype's bezel (a 6px ink border, about 2% of the width like the prototype's 8px, with the same shadow) and use 24px outer / 18px inner corners, tight enough that the baked-in status bar (time 12px from the edge) clears the curve. Then "remove the black borders around the corners": the after screen (a capture of the prototype) carried a 5px dark strip down its left edge from the phone frame it was taken in; cropped off and scaled back to 720 wide as `tracking/screens/after.webp` (720×1571).

**Order Tracking prototype: Call Us placement (pushed 2026-12-21):** The user pointed out the "Call Us" button sat right after "Expected Pickup Date" instead of at the card's right edge, as in the design. Cause: the summary card's top area aligns its children left (`align-items: flex-start`), so the label row shrank to its content and `justify-content: space-between` had no room. Fix in `prototypes/order-tracking/src/index.css`: `.summary__status-block` gets `align-self: stretch`. Applies to both delay cards (pickup and delivery). Rebuilt into `public/prototypes/order-tracking/` (new hashed JS and CSS). Then "the icon is also red": the phone icon was the grey Figma export (#3D445C); Call Us now uses a red copy, `assets/phone-red.svg` (#ED4136, the button's text colour).

**Who books often enough: a timeline (pushed 2026-12-21):** The user asked for another visual representation (the three calendar cards looked like the three competitor rule cards above). `BookingWindow` is now one white panel with a lane per service across days 1 to 50: the coin is earned on day 1 (navy hex), its 30-day life is a gold stretch ending at a dashed line, bookings inside it are gold coin markers and bookings after it are hollow hexes. The count of chances (4, 1, 0) sits at the end of each lane; a day axis runs underneath, and a three-item legend sits below. New content labels: late, alive, gone. Same maths as before.

**Reflection made simpler (pushed 2026-12-21):** The user said "a simpler reflection would help". Was: "The best loyalty UI turned out to be mostly arithmetic: a toggle that starts off, a count of coins still to go, and a date on every coin." Now: "The fix was in the rules, not the screens. Once coins were within reach, the design just had to make them easy to see."

**Balance-state cards: grey frame removed (pushed 2026-12-21):** The user asked to "remove grey BG from the cards". The grey was baked into the four Figma exports, so each card is cropped out of its frame with rounded, transparent corners (`state-*-card.webp`) and shown on the page with a light ring and soft shadow instead of a grey tile. Then "remove the bulges from the cards": the exports carry the card's own grey border, which curves wider at the corners than the first crop, so slivers of it showed. Re-cropped with a 38px corner radius (19px on screen) that clears it, and the ring's radius matched (files now `state-*-clean.webp`). The old `state-*.png` files stay in public/ for now, unused.

**"What you can spend": iterations removed (pushed 2026-12-21):** The user said "the iterations are very similar, remove it", so the three booking-review rounds (Iteration 1, Iteration 2, Final) are gone, along with "It took three rounds to get there." in the intro. The section now goes from the intro straight to the four balance states. The image files are left in public/ for now, unused.

**Prototype: home address unblurred (pushed 2026-12-21):** The user chose "Unblur it too", so the home screen's pickup address is shown as designed (saved as `proto/home-nudge.webp`, a new name; the blurred `home.webp` is deleted). Nothing in the prototype is blurred now.

**Prototype: history unblurred, Show All page added (pushed 2026-12-21):** The user said the coin-history localities can be shown ("you can show the data, no need to blur"), so the balance page is re-saved without the blur (as `proto/existing-balance.webp`, a new name so cached copies don't linger). The Show All page (Figma 566:50700, "Coin History") is added: on "Existing user", "Show All" opens it (with a gold pulse on the link) and its back arrow returns to the balance. The home screen's pickup address stays blurred, since the user only spoke about the history.

**Coins prototype after "How the page is built" (pushed 2026-12-21):** The user asked for a prototype with two states, from the Figma file: "Landing page" (prototype start node 566:58076, the home screen with the "You've unlocked Delhivery Coins" nudge, leading to the landing page 566:59214) and "Existing user" (566:57361, "Coins available to use - Full Page": balance 342, earned 450 / redeemed 124 / expired 142, "20 coins expiring in the next 5 days", coin history, FAQs). New client component `CoinsPrototype`: a gold/white segmented switch, a note per state, and a phone; on "Landing page" a tap on the nudge or the Coins tab opens the landing page ("Start again" goes back); both long pages scroll inside the phone with their button pinned to the bottom. Screens exported at 2x into `public/assets/work/coins/proto/` (home, landing, existing, and the two button strips). Personal data blurred: the pickup address on the home screen and the pickup/drop localities in the coin history.

**"How the page is built": the landing page's structure, explained (pushed 2026-12-21):** The user shared the final coins landing page from Figma (frame "Empty State - Fullpage") and asked for the design decisions behind its structure. New block under the landing explorations in "The app": the full-length page (`screens/landing-full.webp`, 360x2053, status bar shows only the time) with five gold numbered markers, and a note level with each part on desktop (stacked under the page on phones). Intro: "One scroll answers four questions in order: what is it, how does it work, what will I get, and what's the catch. Then it asks for one booking." Parts: 01 Lead with the deal, 02 Two steps, no homework, 03 Show the maths (₹370 = three full ₹100s = 9 coins; 1 coin is ₹1, tying back to the benchmark), 04 Answer the doubts up front (ten folded questions), 05 End on one action ("Book Local Order - Earn Coins", pinned). Everything stated is read off the screen itself.

**Rule cards back to "2 -> 3" and "25 -> 10", made more beautiful (pushed 2026-12-21):** The user asked to keep the original representation and just make it more beautiful, so the two coin-count versions below are replaced. The competitor's number sits on a soft grey coin (radial shine, rim, dotted inner ring), struck out in navy; ours sits on a minted gold hexagon with a darker edge below it, a gradient face, a light sheen and an inner bevel line, with a warm shadow. Captions under each ("Competitor", "Delhivery Coins"), a white round arrow between them, a navy change badge in the corner (+50%, -60%), and a soft gold glow behind our coin. Both coins share one height so captions and arrow line up.

**Rule cards polished (pushed 2026-12-21):** The user asked to keep the coin representation but make it more visually appealing. Ours now uses the real Delhivery coin image; the competitor's are flat grey coins with a ring. Each side sits in its own white panel (ours with a gold ring and shadow), coins are grouped one cluster per ₹300 booking so "5 bookings" and "2 bookings" show as clusters, and each card has a navy change badge (+50%, -60%).

**Approach rule cards drawn as coins (pushed 2026-12-21):** The user found the two "2 -> 3" and "25 -> 10" cards blunt. Now "More coins per booking" (what one ₹300 booking earns: Competitor 6 round coins, Delhivery Coins 9 gold hexagons) and "Fewer coins to spend" (Competitor 25 coins, "5 bookings to earn"; Delhivery Coins 10, "2 bookings to earn"), each row with its rule ("2 per ₹100", "25 to spend") and a result pill. Coins are the same size in every row so the counts compare. Numbers come from `rules` in the content, not typed in.

**"Who books often enough" is now three 30-day calendars (pushed 2026-12-21):** The user asked to change the whole representation. One white card per service (Local, Part-truck, National courier): name and pace, a big count ("4 chances to spend", "1", a faded "0"), and a 30-day calendar a week to a row. Day 1 is navy (coin earned); booking days inside the 30 are gold box icons (Local 8, 15, 22, 28; Part-truck 25). Courier's card says "Next booking on day 46. The coin is gone by then." Legend: "Day 1: coin earned", "A booking where it can be spent". Replaces the timeline with the gold band.

**"Who books often enough" chart redrawn (pushed 2026-12-21):** The user asked for a better representation. The white box is gone: one light-gold band runs through all three rows, labelled "A coin lives for 30 days", ending at a navy "Coins expire" line. Each row starts at an open circle (the booking that earned the coin), next bookings are gold boxes inside the band, and a booking after day 30 is a grey dashed box. A day scale runs under the tracks (Day 0, 7, 14, 21, 30, 45). Results are pills: navy "4 chances", "1 chance", dashed "Too late".

**"Average shipper" chart made simple (pushed 2026-12-21):** The user still found it unclear ("i dont know just make it simpler"). The stacked batch chart (#1-#7 blocks, gold "still missing" fill, expired chips, four-item key) is replaced by plain bars: coins in hand at each weekly booking (0, 6, 12, 18, 24, 24, 24, 24), the count inside each bar, a dashed 25 line, the four stuck bars in navy with a gold label "Stuck at 24, 1 short". Body: "They book about once a week. Each booking adds 6 coins, but from the sixth booking the oldest 6 expire at the same time. So the total climbs to 24 and stops there." New `WeeklyCoins` in the page; RuleCompare still uses CoinRun.

**Bridge from the competitor study to our fix (pushed 2026-12-21):** Under "Coins expire before a weekly shipper can spend them." a quiet link to #approach: "So we kept the 30-day expiry and lowered the bar: 10 coins, reached by the second booking." The user asked whether the page solves this problem; it does (3 per ₹100 so 9 a booking, 10 to spend), but the answer only came two sections later.

**Rule cards aligned (pushed 2026-12-21):** The user said the alignment was off. Each card now has the number on its own line with the label under it ("coins to spend" replaces "coins needed to spend"), the coins are the same size in every card (one 13-column grid, its height set by an invisible 25), and the dividers and consequence lines sit at the same height across all three.

**Competitor study redrawn as rules with their consequences (pushed 2026-12-21):** The user said the "We studied the competitor's program" representation was not right (bare numbers 2/25/30 and 28 dashed circles). Now three white cards, one per rule, each with a coin picture and what it means for a ₹300 weekly booking: "A ₹300 booking earns 6 coins." (6 coins), "One booking gets you 6 of the 25." (6 of 25 filled), "Only 4 weekly bookings stay alive at once: 24 coins, 1 short." (24 of 25 filled, the last dashed). The real account is one line: 28 coins earned -> ₹0 spent -> 28 expired. Verdict: "Coins expire before a weekly shipper can spend them."

**Research opens with a benchmark of four loyalty programs (pushed 2026-12-21):** The user shared a Figma frame (Delhivery Coins file, section "CB") of four rewards screens to use as competitor benchmarking. New first Research step "We looked at four loyalty programs": CRED (16,028 coins, no rupee value shown, spent in a separate store or a rewards game), Zomato Gold (not coins, but shows savings in rupees: ₹572 across 12 deliveries), the competitor (0 coins to spend; coins must be turned into credits or gift cards first) and Flipkart SuperCoins (84 coins expired in one day, balance 0). Verdict: "Rewards get used when they show their worth in rupees and come off right at checkout." Screens saved as `public/assets/work/coins/benchmark-*.webp`, status bars cropped; the competitor's name is blurred (the user chose this) and so is the Flipkart order line (a personal purchase).

**Research heading reworded (pushed 2026-12-21):** "Before copying its coins, we checked if they work." is now "Before building our own, we checked if theirs get used." The user asked what "copying" meant and whether it was good; it made the team sound like imitators, and "work" was vague.

**Trip cards: tick and cross (pushed 2026-12-21):** On the problem statement's two trip cards, the phone icon is replaced by a green tick in a circle for the competitor (it gives coins) and a navy cross in a light grey circle for Delhivery (it gives nothing), as the user asked.

**"Rival" is now "competitor" (pushed 2026-12-21):** The user said: "dont use words like rival but competitor". Every visible use on the Coins page now says competitor (heading, lede, problem statement, the trips card, research title, the rules comparison, the proof note, the screen-reader text in NumberChange). Code names like `rules.rival` are unchanged. From now on the page says "a competitor", never "rival" and never the competitor's name.

**"Average shipper" chart made self-explaining (pushed 2026-12-21):** The user said the "What that means for our average shipper" chart wasn't clear. `CoinRun` has a new `explain` mode, used only there: each block is labelled with the booking that earned it (#1, #2 ...), the coins still missing up to the 25 line are filled in light gold, totals sit under each column, and the expired row names the batch that dropped out (#1, #2, #3, struck through). Title is now "Coins they can spend at each booking"; the body says plainly that from the sixth booking the oldest 6 expire as the newest 6 arrive, so the total stops at 24. The navy charts in the rules comparison are unchanged.

**Coins film in the reference's textured style, with a score (pushed 2026-12-21):** The user liked the story ("nice and relatable") and shared a reference illustration (flat shapes on cream, grainy stipple textures, no outlines, coral, teal, lime, mustard and slate blue, a white-and-grey two-tone house, a leaf tree, a cloud), asking to use that theme and add a background score.
- **Look:** warm paper background with a paper grain over the frame; every drawing is flat with no outlines and a risograph-style grain (roughened edges, a scatter of darker specks); shops have a lit front and a shaded side; the truck has a coral cab; parcels and the box are shaded kraft faces; a leaf tree and a drifting cloud; spoken highlights are coral.
- **Score:** `prototypes/coins-explainer/music.py` composes it (marimba, pad, bass, shaker): sparse minor-leaning chords while the problem is told, opening up on the bar where "We built Delhivery Coins" begins, a chime as the coin arrives, a rising run under the count, and a resolving chord at the end. It ducks under the voice. Composed in code, so no licence is involved.
- Pauses moved to `src/quiet.json` so the film and the score share them.

**Coins film remade as the context, on white (pushed 2026-12-21):** The user said the film should give the context: the problem is how to get users to use the service more and stay, and the solution is a coin program. They chose "Context only" (no rival rules, no "one coin short") and "a wider friendly palette" for thin-line illustrations on white.
- **Script (voice re-recorded, same Kokoro voice):** "Small businesses ship with us every week." / "But many book once, and don't come back." / "So how do we get them to ship with us more, and stay?" / "We built Delhivery Coins." / "Every booking earns coins." / "Coins turn into money off the next booking." / "Why a hexagon? It's the outline of a box." / "So far, 1.1 million coins have been spent." / end line.
- **Pictures:** a street of four shops (coral, sky, mint, lilac awnings); the truck collects a parcel from each in week 1; by week 3 only one still books and the rest turn grey. Then one lapsed shop and the truck with a "?" between them; ghost parcels for "more"; a loop that closes at "stay". The coin replaces the "?", the loop turns gold, the shop's colour comes back and the ghost parcels become real. Then three bookings fill a coin jar (9 coins each at 3 per ₹100), a checkout turns 27 coins into ₹27 off (₹300 to ₹273), the box becomes the hexagon and the coin, 1,100,000 coins count up, and the logo.
- **Files:** both cuts 32.5 s with audio (2.9 MB and 2.7 MB); posters show the coin in the loop. The player's title is now "The story in 30 seconds", "Play with sound" is navy so it shows on white, and `problem.film.script` matches the new voice.

**Box icon tape closed (pushed 2026-12-21):** The user said the tape's two loose ends on the box icon looked bad. The tape is now one closed strip with a cut edge on the side, in the page's box-to-coin row and in the film (both cuts rendered again).

**Coins entry rule reworded (pushed 2026-12-21):** The user found "Only regulars get in" unclear and picked "Coins are for repeat shippers". The line under it now reads "4 orders and ₹1,000 within 30 days. After that, coins stay on for good."

**Coins film rebuilt, with a voice-over (pushed 2026-12-21):** The user shared their list of animation skills and asked to "install these skills to make a better animation and add voiceover as well".
- **Skills:** the 15 Emil Kowalski skills from their list, `playwright-cli` and `taste-skill` were installed into `~/.claude/skills` from their public sources (emilkowalski/skills, microsoft/playwright-cli, Leonxlnx/taste-skill), read first. `design-md-library` and `tarmac-design-system` are the user's own and weren't available here.
- **Voice:** recorded with Kokoro, an open model that runs on this Mac (the user chose it over recording themselves or the Mac's voice). Voice `af_heart`, American English. `prototypes/coins-explainer/voice.py` records it and writes each word's timing; the film takes every cue from those timings.
- **Animation, reviewed against the skills:** no more fades to black between scenes; the rival's coin, the 25, the 10 and our coin travel from scene to scene. Blocks fall with weight, the camera pushes in on the missing coin, the truck makes four trips that speed up, the coin turns over to show the box, and the 38 spent coins gather into the end logo. Nothing scales in from nothing.
- **Script additions:** "3 coins per ₹100, and only 10 to spend" and the closing line are now spoken; `problem.film.script` matches the voice word for word.
- **Player:** starts muted (browsers block autoplay with sound); "Play with sound" starts it over with the voice, and a button in the bar mutes it. The play button's hover only runs with a mouse.
- **Files:** both cuts are 61 s with AAC audio (5.7 MB and 5.4 MB); the posters are the "one coin short" close-up. Checked: line starts land within 0.06 s of plan, speech at about -20 dBFS, contact sheets of both cuts, player on desktop and phone, types, lint and the production build.

**Coins page reads as a light page (pushed 2026-12-21):** The user said "use the coal BG on the important sections. now its so much, I was not able to understand if it's light or dark mode". Coal (navy #121926) is now kept for three key moments only: the film, the two sets of rules side by side, and the share of wallet result.
- Turned light: Research, the box-to-coin tiles, the coin build steps, "What you'll earn", the 38% card and the More work cards. On light grounds the threshold lines are navy, since gold is too pale there.
- `CoinRun` and `RunKey` take `light`; `BookingWindow`, `CoinGrid` and `BoxToCoin` are light only. `MoreWork` takes `light` in place of `cardBg`, used on this page only.

**Coins rebuilt as one story, with a one-minute film (pushed 2026-12-21):** The user shared the PRD and said the story wasn't clear: what is the problem statement, how was it researched, how was it approached, did it really solve the problem and where is the proof, why a hexagon (it's the silhouette of a box), with good visuals, and an explainer video in the style of a reel they linked. `page.tsx` and `delhiveryCoins.ts` are rewritten; the hero, facts strip and reflection are unchanged. Sections are now Problem, Research, Approach, The coin, The app, Proof, Reflection.
- **The thread:** one average shipper, a ₹300 trip every week, runs through the page, its charts and the film. All booking charts are computed from `c.rules`.
- **Problem:** the film, then a gold "Problem statement" band beside the same trip on two apps. **Research:** the rival's rules and one real account, what they mean for our average shipper (always one coin short), and which services book often enough; it ends in the reframed question. **Approach:** two changed numbers, the same shipper on both sets of rules with a booking-pace control, both tried on May 2026 orders, and who gets in. **The coin:** box, outline, coin, drawn on scroll, then the sketches and build steps. **The app:** what you'll earn, what you can spend, what's about to expire. **Proof:** 38% of coins spent, the share of wallet chart, then what it doesn't prove yet.
- **Corrected:** the old page said shippers can redeem by their second booking. It is the third (9 coins after one booking, 10 needed).
- **New components** in `src/components/case/`: `FilmPlayer`, `BoxToCoin`, `CoinRun`, `RuleCompare`, `BookingWindow`, `NumberChange`, `CoinShapes`. Visual language: the rival's coin is round, ours is a hexagon; gold is enough to spend, grey is not enough, dashed is expired.
- **The film:** silent with burned-in captions, 60 seconds, a wide cut and a tall one for phones. Source and README are in `prototypes/coins-explainer` (Remotion); `npm install && npm run render` writes both cuts and posters into `public/assets`. It loads near the screen, plays once when half visible, keeps a visitor's pause, and waits for a tap with reduced motion.
- **Shared fix:** `STRIP` and `BAND_STRIP` now have scroll padding, so on phones the first card no longer rests against the band's edge (also affects Refer & Earn).
- **Private on purpose:** the rival is "a rival app" on the site, and the PRD is never committed. How each number was worked out, and what stays off the page, is in `private/coins-story-notes.md`. Don't copy that list into tracked files.
- **Numbers settled by the user:** two figures on who qualifies were taken off the page ("keep the rest"); they are named only in the private notes. The other figures are approved to publish.
- **Waiting on the user:** whether any shipper interviews or tests should be added to Research.
- Checked: no overflow at 26 widths from 320 to 1728, stills from both film cuts (every half second wide, every second tall), player and pace control, lint on the changed files, types and the production build. `eslint .` still reports one older error in `SelectedWork.tsx`.

**Coins numbers overflowing their cards (pushed 2026-12-21):** The user sent a screenshot of 18,991 and 92.5% running out of their cards. It happened from 768 to 1024px wide, and on the results numbers up to about 820px. Both rows now size the number from the card's own width (`@container` with `cqi`), capped at the old desktop size.
- Same bug and same fix on Refer & Earn: "6,000+" ran out of its column at phone width.

**Coin animation on the Coins page (pushed 2026-12-21):** The user asked to use the "Delhivery Coins Animation" clip from Experiments "somewhere". It now plays in the Coin design section, right after the six build steps: a tall white tile on the left ("In motion"), with Active and Disabled stacked on the right. It reuses the same video file and poster (`c.coin.motion`), and it stays in Experiments too.
- New `LoopClip.tsx` for a clip that loops in place. The play/pause logic moved out of `MediaTile` into `useInViewVideo.ts`, so both share it: loads near the screen, pauses off screen, stays on the poster with reduced motion.

**Coins page down to two colours (pushed 2026-12-21):** The user said "The entire page uses different colours use only 2 colours". The page is now gold (#f7c04a) and navy (#121926), with white and light grey as neutrals; coral, coral-pink, yellow, cream and brown are gone. Gold was picked over coral because the coins, screens and banner are already gold. Gold is used as a fill or as text on navy, since it is too pale to read as text on white.
- `WalletShare` now sits on navy. `MoreWork` takes an optional `cardBg`, used on this page only, so its two cards are navy here instead of blue and purple.
- The six coin step images had a dark grey background baked in; it was cut to transparent so they sit on navy. They are renamed `coin-step-*.png` so no browser shows the old cached versions.
- The screenshots, sketches and hero banner keep their own colours.
- The Coins block on the homepage and its card on `/work` went from coral (#FF6C6C) to navy (#121926) to match the page. The user tried it and confirmed: "Keep navy".

**Coins results and share of wallet chart (pushed 2026-12-21):** The user sent two dashboard screenshots and asked for "a combined result & represent in graphically". The Coins `#outcome` section now opens with a cream band (`c.results`, new component `WalletShare.tsx`), above the existing "What shipped" band.
- Totals: 49,524 customers enrolled, 2,871,555 coins earned, 1,097,242 redeemed (38%).
- Share of wallet (SoW), coins active against not: all cities 15.08% vs 2.66% (467% higher, the same as 5.7x); light trucks (LCV) 18.51 vs 3.31 (+459%); two-wheelers (2W) 10.6 vs 2.19 (+384%). Shown as percentages at the user's request.
- A version with two 100-tile "wallets" and columns was tried. The user preferred the previous horizontal bars ("I like the previous one"), so the bars are back.
- City figures are not shown ("dont show the citi wise data but keep it"). They are saved locally in `private/coins-city-share-of-wallet.md`, with the snippet to bring them back. `/private/` is in `.gitignore` because the repo is public, so don't copy city numbers into tracked files, this log included. `WalletShare` draws cities again if a `cities` list is passed.
- The page notes that this compares two groups and isn't a controlled test.

**Hero subtext changes with the card (pushed 2026-12-20):** The user pointed out that the line under the home headline stayed on the Delhivery copy for every card. Each entry in `src/content/heroCards.ts` now has its own `sub`, and `Hero.tsx` re-animates it with the headline.
- Work: `site.proof`, unchanged.
- Comics: "Thought Circuit and Short Circuit, two anthologies with our collective, Brown Pencils." The user typed "Brownpencils"; the site already spells it "Brown Pencils" in `profile.ts`, so that was kept.
- Cat: "My little companion, by my side through thick and thin, and every Figma file in between." (from the user's "my little companion, who is there in my thick and thin").

**Insight 1 trimmed (pushed 2026-12-16):** At the user's request ("remove second line"), insight 1 now reads only "People don't want more updates." The sentence "They want a date they can plan around." was removed; its principle "Lead with the promise" is unchanged.

**Em dashes removed site-wide (pushed 2026-12-16):** The user said "remove m-dash everywhere and keep just dash -". All 120 em dashes in `src/` (content, pages, components, CSS and comments, plus the `\u2014` in the Contact mail draft) became " - ". `Timeline.tsx` now splits periods on " - " and shows them as written (it used to split on the em dash and show an en dash). Two comments that the regex had joined across lines were restored (Intro.tsx, PhotoStack.tsx). Page titles now read "Name - Role" and "Work - Pankaj Sarkar". The live pages (home, about, all three case studies) show 0 em dashes, and timeline durations still compute. En dashes in ranges ("2–3 hours", "1–19 Apr") were left alone, as they weren't asked about. **From now on, write " - ", never an em dash, in site copy.**

**Route illustration in Problem (pushed 2026-12-16):** The user supplied an isometric illustration (a Delhivery hub with parcels and a van, a winding road marked "50 km", a truck, and a house with a pin) and asked for it to replace the gift-and-hub `ScenePlaceholder` ("A festive gift, stuck at a hub 50 km from home") in the Problem section's `EscalationThread` scene. Saved as `public/assets/work/tracking/route.webp`: the empty sky at the top was cropped off (2000×875 from y=250), then resized to 1600×700. It renders as a `next/image` at aspect 16/7, max 520px wide, with the tile radius and a hairline ring, and has descriptive alt text. Checked at 1440 and 375.

**Research: customer care and users made clearer (pushed 2026-12-16):** The user said: "1. can't understand this section (Customer care), make it easy to understand 2. For talking to users, why, only 6& 7 highlightes and make 1-2 questions for that I got the remarks, & just use icons instead of illustration".
- **Customer care:** the intro now says plainly what happened ("When a delivery goes wrong, people call customer care. I went through their tickets with the team to see why people call. Five reasons kept coming up:"). The five tickets are rewritten as customer quotes in plain words, each with an icon: "Where is my package?" (pin; a full-width lime row tagged MOST ASKED, matching the problem question), "My order is late" (delay), "It's taking longer than promised" (route; was "Longer TAT than expected"), "The delivery partner posted a false update" (cross; was "Fake remark from the field executive"), and "My package arrived damaged" (parcel). The verdict became "Tracking has to work when things go right, and explain itself when they go wrong."
- **Users:** the drafted interview questions were added and then removed at the user's request ("remove questions"), so none are shown. Under the 7 dots there is now a key: grey "5 of 7 said they had no problem: 'I don't have any problem.' What?" and lime "2 of 7 told me what bothers them:". The two quote cards use a lime icon circle (delay / phone) instead of the ScenePlaceholder illustrations. The dots are 34px on phones so all seven fit on one line.

**User testing note before Impact (pushed 2026-12-16):** The user said: "The user testing after design can not be disclosed. before outcome (but we can discuss), add this before outcome". A new `#testing` section (content `c.testing`) sits right before `#impact`, outside the nav. It is a light blue (`bg-accent-soft`) card with a dashed accent border and a lock icon (`otp`), labelled "USER TESTING", with the heading "Tested with users before launch" and the body "We tested the design with users before release. The findings are confidential, so they aren't shared here, but I'm happy to walk you through them in conversation." No findings or figures are given. Checked at 1440 and 375.

**Prototype state picker restyled (pushed 2026-12-16):** The user asked for "1. dont use subtext 2. make selection blue outline and very light blue fill 3. make this section bit better". The state notes are no longer shown, either under the active row on desktop or as the paragraph under the chips on phones; `states[].note` stays in content but is unused. The selected state now has a `border-accent` outline on `bg-accent-soft` with ink text, and its number turns solid blue. Idle numbers are grey dots. On desktop the groups sit in two white cards with a hairline ring (Happy flow | Delays + Edge cases), each header showing its count. Previous/Next became one pill stepper: a ← icon button, the current state label with "n / 12", and a black → button. On phones, the chip row scrolls itself to centre the selected chip (row `scrollTo`, so the page doesn't move). Checked at 1440×900 (it fits beside the phone) and 375.

**Research aligned to its three steps (pushed 2026-12-16):** The user said the research had a mismatch and should be "1. Questioning the brief 2. Talking to customer care 3. Talking to users". Before, the intro promised support, customers and operations teams; the summary cards were figures (5 failure modes / 7 interviews / 7 apps benchmarked) that didn't map to the blocks; and the blocks were titled "With customer service" and "With our customers". Now the intro reads "Three steps: I questioned the brief, then talked to customer care, where failures land, and to the users waiting on a parcel." The summary is an ordered list of three step cards (01 Questioning the brief · "Do we even need a new tracking system?"; 02 Talking to customer care · "5 failure modes mapped from their tickets"; 03 Talking to users · "7 customer interviews"). The three blocks carry the same 01/02/03 numbers and titles, and "CS" became "customer care". The "7 apps benchmarked" figure was dropped from Research; benchmarks still live in Directions.

**Prototype fits the viewport (pushed 2026-12-16):** The user said the prototype was "so big, it cant fit into the viewport" (a screenshot from the live site on a short laptop window). `PrototypePlayer` now scales the phone to the window height from sm (640px) up. A `useSyncExternalStore` reads resize, and the scale is (innerHeight − 180) / 796, clamped to 0.6–1, set as an inline `--s`. Phones keep the CSS scale of 0.79. The desktop state list is now two columns (Happy flow | Delays + Edge cases), with tighter rows (py 7px, 14px labels), and the grid is `minmax(0,1fr)_auto` with a 48px gap. Checked with the section scrolled under the nav: at 1280×720 the phone sits at 129–667 and everything fits; at 1440×900 it is at 129–847. At 1024×600 the phone fits, but the "Open full screen" link and the Previous/Next buttons fall just below the fold. Phone layout is unchanged.

**Overview cards and My role removed (pushed 2026-12-16):** The user sent a screenshot of the three overview cards (01 The problem, 02 What I did, 03 The outcome) and the "My role." line, saying "remove this". The `#overview` section, its "Overview" nav link and `c.overview` content are gone. The page now goes from the hero banner straight to Problem, which is also the first nav item. The role sentence no longer appears anywhere on the page; the facts strip still says "Lead Product Designer".

**Scale corrected: 3M+ shipments, ~300K users (pushed 2026-12-16):** The user clarified: "3m shipments happen but among which 300k users uses the app for tracking. change the data everywhere". Changes: the Order Tracking subtitle is now "Delhivery moves 3M+ shipments a day, and ~300K people track them on the app. Tracking told them where their parcel had been. I redesigned it…". The meta Scale is "3M+ shipments · ~300K users a day". The problem heading is "3M+ shipments a day. One question." The Impact card reads "~300K people track on the app every day" with the unit "across 3M+ shipments a day". The projects.ts card reads "Redesigned tracking for ~300K daily users across 3M+ shipments a day. Won Delhivery's Bar Raiser award." The site.ts proof line is "Every screen of the Delhivery app passes through my desk, across 3M+ shipments a day." The OG image says "Order tracking for 3M+ shipments a day." profile.ts "millions of parcels" is kept, since it is true of shipments. This supersedes the earlier "3M+ is shipments, keep" note.

**Desktop and mobile web section after the prototype (pushed 2026-12-16):** The user shared a desktop delhivery.com/tracking screenshot (in a browser frame) and a mobile web one, asking to say "right after prototype" that desktop and mobile web are covered too, which makes it a unified solution. A new `#web` section inside `#solution` follows the prototype: "One system, every screen" with "The same map, card and timeline run on the desktop site and on mobile web, so customers get the same answer wherever they track." The desktop shot (`web-desktop.webp`, 1600×1363, from the user's 2000×1704) is on a grey panel, and the mobile shot (`web-mobile.webp`, 360×904) sits in a black phone frame overlapping its bottom-right (30% width, max 240px). Mono labels underneath read "Desktop web" and "Mobile web". Content lives in `c.web`. The screens show only the sample name Nikhil Ranka and an AWB, with no address or phone. Checked at 1440 and 375 with no overflow.

**Real outcome data in Impact (pushed 2026-12-16):** The user shared their post-launch report and asked for it to be presented simply. (1) Launching Delhivery Maps cut map-provider costs by 90% (~$108K a year). (2) WISMO queries fell ~40%: the release on 4 Feb dipped February tickets, and though March and April rose, April is still 42% below the December peak. Tickets per day: Dec 4,351, Jan 3,287, Feb 1,997, Mar 2,104, Apr 2,507 (1–19 Apr). Monthly totals: 134,894, 101,927, 55,941, 63,133, 47,635. (3) ~300K users every day. Changes: the Impact stat is "~40% fewer “where is my order?” tickets", and the new `TicketTrend` replaces the relative before/after bars (`TicketBars.tsx` deleted). It is a 5-month bar chart of tickets a day, with Dec and Jan muted and Feb on in lime, a dashed "Launch · 4 Feb" rule, values on Dec, Feb and Apr (others on hover), and an sr-only data table. Caption: "Tickets a day. Even as volume came back in March and April, it stayed 42% below the December peak." The secondary row is now two cards: "90% lower map-provider costs (Delhivery Maps · ~$108K saved a year)" and "~300K people use it every day (on the tracking page)". The placeholder revisits/date-accuracy/rating cards and the shipped row (3 surfaces / 6 states / 8 edge-case states) are gone, and the `Tbd` import was dropped. The overview's outcome line now reads "“Where is my order?” tickets fell by about 40%, and moving to Delhivery Maps cut map costs by 90%. …". The report says ~300K daily users while the hero, meta, problem heading, project card and site.ts say 3M+. **Decided:** the user says 3M+ is shipments; keep it as is.

**Exploded screen and edge cases removed (pushed 2026-12-16):** The user sent screenshots of the exploded tracking screen (numbered outlines and the parts list beside it) and the "Built for when it goes wrong" section (delay phone and eight case tiles), saying "remove this 2 sections". Both are gone. Anatomy now runs from its heading and intro straight into the four part articles, then the prototype, then Impact. Also removed: `ExplodedScreen`, `DIMS`, the `PopScreens` and `IconName` imports on the page, `anatomy.screen`, `anatomy.answers.edge` and the `edge` content. `public/assets/work/tracking/delay.png` and `parts/screen.webp` were deleted (`git rm`). `PopScreens.tsx` is now unused but kept. Impact's "8 edge-case states" figure is untouched.

**Prototype addresses made generic before first push (2026-12-16):** The prototype's Order Details showed two full sample addresses from the design ("Room no 202, Niles stayabode, Domlur…" and "Door No.104, Megna Apartments, Indiranagar…"). The user chose to swap them before the prototype went public: pickup is now "Flat 12, Sample Residency, Domlur, Bengaluru, Karnataka - 560071" and drop "Unit 4, Sample Business Park, Indiranagar, Bengaluru, Karnataka - 560038". The sample names (Akash Kumar, Vishal Singh) and the masked phones (79XXXXXX79) stay. Rebuilt.

**Prototype door-photo flow rebuilt from Figma (pushed 2026-12-16):** "Yes, do photos". The photo tile's old one-tap file picker and green "Photo added · Change" state were replaced with `PhotoFlow` in prototypes/order-tracking/src/App.tsx, matched to Figma 4353:144766, 4353:144773, 4353:144786/144811, 4519:150266, 4519:152293, 4519:153368, 4519:153702, 4519:158508 and 4519:154030. The steps: an "Add Photo" sheet (Use Camera / Photo library); a simulated full-screen camera (dark header with back, the design's building photo, shutter, white flash, then a check to confirm; back retakes); "Help your delivery partner" over the photo with My Door / Building or Main Entrance (selected = #feefef with a red border and red icon; `buildings-red.svg` is a recolour of 4d8d9d70…), Submit disabled until picked; then "Add Door/Building image" with up to 3 slots (80px, dashed blue add slots, a spinner overlay while uploading for ~1.4 s, a dark × to remove, a grey retry tile). The 2nd photo added fails once per page load, to show the designed "Failed to upload photo. Please retry." red toast over the button. Add Photos saves; × discards edits. Photo library uses the real file picker, and the chosen image shows behind the type sheet and in the slots. Once saved, the tile shows a red "Edit" and up to 3 overlapping 24px thumbnails; Edit reopens the list. The camera photo is public/assets/door-photo.jpg (97 KB, re-encoded from the Figma PNG). New icons: a7ed7163…, 483d01c6…, d2d006c1…, 56d7a91d…, 087c83be…, 4d8d9d70…, 593b8d1b…, 02f769b8…, 01974c97…, 748fc9b7…, 0ac387b8…, 75685992…. **Bug fixed along the way:** the photo and voice overlays render inside the draggable tracking sheet (`will-change: transform`), so `position: fixed` was pinned to the sheet and the dim missed the top of the screen. Both are now portalled to `document.body`. The old `.instr-card.is-done` / `__thumb` CSS was removed. Rebuilt; walked through camera, library, fail plus retry, 3 photos, save, Edit, remove, close-discards and the back paths at 360×800, and checked the camera inside the case-study phone (360×780).

**Part 4 trimmed; prototype voice flow rebuilt from Figma (pushed 2026-12-16):** The user asked to drop the full screens from part 4 ("we'll reveal it in the prototype") and make the text concise. Part 4 states are now only the saved-card crops (di-card-empty/photos/voice), shown 2 across (`cols` is 2 for `instructions`), `extra: null`, on the white panel. The di-nudge/photos/voice.webp files were deleted. Shorter copy: "A door photo and a voice note, added from tracking, so the executive finds you first time." plus the points "Asked at the right time", "A photo of the door", "Directions by voice". Part panels now `justify-center`. The prototype intro now ends "…expand the map, record voice directions." Then, from Figma 4353:131413 ("this is how we take audio instructions"), the prototype's DirectionsSheet (round mic, typed note, Cancel/Save) was replaced with `VoiceSheet` in App.tsx. It has a "Record voice directions" header with ×, a Record pill, recording (mm:ss, red level bars filling 22 slots, stop_circle), recorded (play, track with red dot, trash) and playing (pause, red time, red fill), a Max 30s help text in idle/recording, and Save (disabled grey until recorded, then black). Trash opens a confirm: "Delete voice directions" with Yes/No; Yes clears the note and the saved tile. The tile, once saved, shows a red "Edit" and a red `voice-badge` "▶ 00:30" (caret recoloured #DC2626 as `caret-right-red.svg`). `Recording` is now `{ seconds }`. New icons were copied into prototypes/order-tracking/public/assets (dfa31715…, 6cbce067…, f7477d06…, 357c6ad8…, 0b1fa0b7…, ed939635…). The old `.recorder*` CSS was removed. Rebuilt and walked through every path at 360×800.

**Part 4, Delivery instructions, added after The timeline (pushed 2026-12-16):** From Figma node 97:98403 (sections: Nudge, Add Landmark photos, Adding Voice notes). `anatomy.parts` gets a 4th part: id `instructions`, "Can they find my door?", three points (nudge chip once out for delivery; door photo from camera/gallery tagged door or main entrance, failed upload offers retry; voice directions up to 30 s with playback/delete, per the Figma help text "Max 30s"). States are full screens `di-nudge/di-photos/di-voice.webp` (360×800, frames 4572:135408, 4519:154017, 4519:155057); the extra row "Saved on the tracking screen, for the executive to see" uses `di-card-empty/photos/voice.webp` (4519:147520, 4519:149342, 4519:158207). It's styled like the map part (grey panel, rounded screens). `answers.instructions: []`, so no P-chip is shown (the Answers render is now conditional on length). The heading and intro say four parts. ExplodedScreen now shows the whole screen.webp (shown 100, no fade), and the outlines sit in an `inset-[6px]` layer so their percents match the image (they used to drift by the border). Bands: timeline [47.6, 86.3], instructions [87.6, 99.8]. The prototype now matches Figma's 30 s (user said "Yes, make it 30"): `MAX_VOICE_SECONDS = 30` in App.tsx caps the timer, a new effect stops recording at the cap, the re-record check uses it (it was 59), the sheet text says "Up to 30 seconds", and README.md is updated to match. Rebuilt; checked that it stops by itself at 0:30.

**Blue "Six states, one answer" section removed (pushed 2026-12-16):** The whole `#flow` Band is deleted from `page.tsx`: the JourneyRail of the six C2C screens, "Two journeys, same surfaces" (B2C screens) and "The same system on the web" (browser placeholder). Also removed: `c.flow` from `orderTracking.ts`, `anatomy.answers.journeys` (P4 no longer has a chip on any part), the DIMS entries for the 01–06 and b2c screens (only `delay.png` remains), and `src/components/case/JourneyRail.tsx` (git rm). The image files in `public/assets/work/tracking/` (01–06, b2c-*) stay on disk but nothing uses them now.

**Panels under the prototype removed (pushed 2026-12-16):** The user asked to remove the "Delays are states, not errors" panel (delay cases + five rules) and the black "Built to be touched" panel. Both are deleted from `page.tsx`, and `prototype.delays` / `prototype.interactions` are deleted from `orderTracking.ts` (nothing else used them). The prototype section is now just the PrototypePlayer card.

**Insights simplified, project renamed (pushed 2026-12-16):** The project title is now "Unified Order Tracking System" (`orderTracking.ts` title, `work.ts` card, `projects.ts` landing card as "Unified Order\nTracking System"). Insights: the four grey cards with nested white principle boxes became one divided list (`<ol>` with border-t/border-b rows): a mono 01–04 number in a fixed-width column, then the bold insight and its evidence, with the principle shown as the page's existing `<Answers ids={[it.id]} />` P-chip (right column at md+, under the text on phones). Checked at 1440 and 375.

**Weight mismatch added as prototype state 12 (pushed 2026-12-16):** The user shared Figma node 2646:110018 ("Before Pickup", a weight-mismatch screen) and chose "New state in prototype". In `prototypes/order-tracking/src/App.tsx`: the group union gains "Edge cases", and `JourneyState` gains `hold` {actual, declared, excess, amount}. A new state `weight-mismatch` was appended: the transit route plus a new `public/assets/route-hold-nanded.svg` (green only to Nanded); a warehouse marker at (152,214) with `badge` and `alert` using the new triangle icon `0d5da51c86b9c2da.svg` (from Figma), "Package on hold"; the `deliveryDate` card; and On the Way with progress 134, delayed, plus a `.transit__hold` note. A new `MismatchCard` renders under the SummaryCard when `state.hold` is set (Pay → toast "Payment flow opens here"; "Know More" is hidden in the design, so it was left out). The CSS for `.mismatch*` and `.transit__hold` uses the Figma values (#fff6ec, #ffd8c9, #ea580c, #fffbeb, #d97706). The build was redone. On the page, `c.prototype.states` gets a 12th entry (group "Edge cases"), and the interactions copy now says 12 states. Checked against the Figma frame at 360 wide.

**Prototype driven by a state list beside the phone (pushed 2026-12-16):** The user said it "does not feel like a prototype" and asked to put the journey states (the in-app switcher's list) on the left in place of the facts and hint. In `prototypes/order-tracking/src/App.tsx`, `EMBEDDED` (`?embed=1`) hides `StateSwitcher`, listens for same-origin `{type:"tracking:go", index}`, and posts `tracking:ready` and `tracking:state`. The build was redone. The new client component `src/components/case/PrototypePlayer.tsx` replaces LivePrototype (deleted). From lg it is a grid `[minmax(0,400px)_auto]`: the left column has the intro (children: Heading and body), then the states grouped Happy flow / Delays (active row black, with its note), then Previous / Next; the phone sits on the right. Below lg it shows a snap row of chips with the active note, then the phone. The iframe is `?embed=1` and `loading="lazy"`; a pick made before load is resent on `tracking:ready`. In the content, `c.prototype.facts` and `hint` were removed; `states` (11 items: group, label, note, in the app's order) was added, and the body was shortened. Checked: list click, Next, and phone chips all switch the app.

**Prototype self-hosted, no Figma (pushed 2026-12-16):** The user doesn't want it run from Figma ("it should be implemented inside the mobile screen") and gave the Make code as `~/Downloads/code.zip`. The Figma connector lists Make source files but can't read them in this setup, which is why the zip was needed. The source now lives in `prototypes/order-tracking/` (App.tsx about 1,840 lines, index.css, 161 assets in public/assets, README.md from the Make docs). It has its own minimal `package.json` and `vite.config.ts`: the Make plugins were dropped, `base` is `/prototypes/order-tracking/`, and `outDir` is `../../public/prototypes/order-tracking`. Two source edits: `const A` in App.tsx now uses `import.meta.env.BASE_URL`, and the IBM Plex fonts come from `@fontsource-variable/ibm-plex-sans` instead of static.figma.com. **To rebuild:** `cd prototypes/order-tracking && npm install && npm run build`. The built files are committed in public/. The root tsconfig excludes `prototypes`, eslint ignores `prototypes/**` and `public/prototypes/**`, and .gitignore has `/prototypes/*/node_modules`. `LivePrototype` is now a server component: a 360×780 iframe of `c.prototype.src` (`/prototypes/order-tracking/index.html`; Next doesn't serve directory index files), with `loading="lazy"` and no play button, scaled by `--s` (0.79 on phones, 1 from sm), plus "Open full screen". The content lost `link`, `embed` and `poster`.

**Live prototype in the page (pushed 2026-12-16):** The user wants visitors to interact with the prototype. New client component `src/components/case/LivePrototype.tsx`: a phone frame (300px, 376px from sm, 360:780) showing the still `proto-placed.webp` with a lime play button ("Try it live"). On click from 640px up it swaps in an iframe of `c.prototype.embed`; below 640px it opens `c.prototype.link` in a new tab. "Open full screen" sits under the frame. The three static prototype screens and the "Open the prototype" button were removed, `c.prototype.screens` was deleted, and `hint` was added under the facts. **Blocker:** the embed (`https://embed.figma.com/make/<key>/…?embed-host=share`) loads, but it shows Figma's "Log in to Figma to view this file" because the Make file isn't public. The user must either share it as "Anyone with the link can view" or publish the Make app and give the `*.figma.site` URL, which goes into `c.prototype.embed` (and `link`). A published site is the cleaner option: no Figma chrome, no login. `proto-delay.webp` and `proto-map.webp` are now unused.

**Prototype section filled from the Figma Make write-up (pushed 2026-12-16):** The user shared `~/Downloads/shipment-tracking-prototype.md` (a Figma Make React prototype, link set in `c.prototype.link`: 11 journey states, 6 normal and 5 delay, plus map, sheet and order-details interactions) and asked to add it to the prototype section. `c.prototype` now has a new body, `link` (the Figma Make URL; an "Open the prototype" button shows when set), `facts` (11 states / 3 sheet sizes / 360px / React), `delays` (5 cases with a rain-blue or ops-orange banner chip, what changes, and the revised date in amber, plus "Five rules for every delay") and `interactions` (Map, Bottom sheet, Summary card, Order details, Help and more). Layout: the existing grey card now carries the facts 2×2 under the copy; below it, a white "Delays are states, not errors" panel and a black "Built to be touched" panel (`lg:grid-cols-[1.2fr_1fr]`). The old DRAFT line "Built to test with support agents and customers" was dropped because the write-up doesn't say it. Checked at 1440 and 375.

**Goa week opens Research (pushed 2026-12-16):** The user said "7 days in Goa should come above. I went to goa to talk to customer service and talk to relevant stakeholders and design." The blue Goa band moved from the end of Directions to the top of `section#research`, above the black research band (the section is now a flex column with a 16/20 gap). The "1 week on site" stat was removed from `research.plan` because the band now says it; the stats grid is `sm:grid-cols-3`. In `execution`, the body was rewritten (support, operations and stakeholders, designed on site), a `scene` caption "A week on site in Goa" was added (short so it doesn't cut off on phones), and the chips are now Customer support / Operations / Stakeholders / Designed on site.

**Goals section: no UI, new illustrations (committed `58c1305`, 2026-12-16):** The user did not want the product UI revealed this early (the phone with the map and card in "Earn trust through clarity") and found the blob/pebble/ring shapes weak. They asked for a "goal" title. Now two equal cards (`lg:grid-cols-2`), each with an illustration on top and the label "Goal 1 · Business" / "Goal 2 · Experience" over the title and body. New `src/components/case/GoalArt.tsx`: `TicketsArt` shows support tickets as a bar chart (a tall pile "Today", a short pile, one slip at "Goal" with a lime tick), with the "Where is my package?" bubble and a dashed trend. `ParcelArt` shows an open blue parcel with dashed threads to pills for `goals.human.things` (a hope, a pride, a long-awaited watch, a book). `GoalShapes.tsx` was deleted (git rm). In the content, `goals.human` lost `lead` and `close` and gained one `body`. The `03-on-the-way.png` DIMS entry must stay, because JourneyRail uses it. Checked at 1440 and 375.

**"Built from three parts" rebuilt from the Figma component library (uncommitted, 2026-12-15):** The user said the current section was bad and shared the components page (node 1:5880). The old MapViews, AnnotatedCard, timeline Piece and PopScreens "Assembled" block are gone; their imports, the `Piece` helper and `MAP_ICONS` were removed.

The new layout:
- **Overview**: the real screen (`parts/screen.webp`) in a phone frame, 70% of its height. The map, card and timeline are outlined and numbered 1–3 via `anatomy.screen.bands`. Beside it, three linked rows give each part's question: Where is it? / When will it arrive? / What happens next?
- **One article per part** (`#part-map`, `#part-card`, `#part-timeline`):
  - left column, sticky on desktop: number, question at 26/40, body, P-chips, three points;
  - right panel: the part's real states in `States` (a swipe row on phones).

States exported from Figma into `public/assets/work/tracking/parts/`, at 1× (the API won't upscale):

| Part | States | Figma nodes |
|---|---|---|
| Map (grey panel) | macro, micro, delay | 45:13069, 45:13075, 45:13070 |
| Map, extra row | rain, operations and transit disruption headers | 45:13374, 45:13373, 351:39093 |
| Card (white panel, 2×2) | before pickup, on the way, delayed, delivered | 45:6016, 45:6013, 51:20381, 45:6014 |
| Timeline (2×2) | out for pickup, on the way, delivery delayed, delivered | 6:8593, 7:3496, 7:5782, 7:6708 |

"Delayed in transit" (7:4624) was dropped because it shows the template text "<disruption reason>". The disruption headers still say "<City>". Content now lives in `anatomy.parts[]` (title, question, body, points, states, extra); `anatomy.answers` is kept.

**Problem statement band redesigned, and real screens from Figma (uncommitted, 2026-12-15):**
- **Problem statement band**: the user liked the copy but not the layout.
  - "when" and "why" are highlighted in lime in the heading.
  - A `BlankAnswers` tracking card (content `problem.statement.screen`) shows "In transit" with Arriving and Reason for delay left blank, tagged When? and Why?.
  - The three people are a numbered chain (customer → asks support → agent → can't answer → brand).
  - The design question sits on its own lime card at heading size.
- **Figma**: the "Figma" connector now works. The file is `a0JhvF8fi9Sb9fGzVJjLlm`; section 97:97884 holds the in-app tracking designs.
- **Screens exported** with get_screenshot, then cropped to 9:19.5 from the top and saved as 720-wide webp in `public/assets/work/tracking/screens/`:
  - `direction-b.webp` from 97:98211 ("Happy Flow – Without Map");
  - `direction-c.webp` from 97:97926 (happy flow, on the way);
  - `proto-placed.webp` from 97:97896;
  - `proto-delay.webp` from 97:99704 (rain delay in transit);
  - `proto-map.webp` from the right phone of 901:226971 (map expanded).
- **Then replaced Directions with the user's own ideation screens** (`ideation-a/b/c.webp`). direction-b and direction-c were removed.
  - A · Date and reason: the plain date card with "Package slightly delayed".
  - B · Banner first: a "Launching soon" brand banner over the card.
  - C · Map and journey: a Heavy Rain pin on the route, marked Shipped.
  - Copy for all three is rewritten to match.
- `ShotPlaceholder` now takes `src` and `alt` and shows the real screen in the phone frame. The content has `directions.items[].shot` and `prototype.screens[]` as `{label, src}`.
- **Still placeholders**:
  - Direction A has no frame in the file;
  - the web screen, which isn't in the mobile file;
  - all the scenes.

**Full platform screenshots (uncommitted, 2026-12-15):** "One parcel, three stories" now uses the user's full screenshots in place of the cropped ones. They were processed with sharp (Python PIL is broken on this Mac: a missing liblzma).
- `app-full.webp` (929×1720) has the blank grey below the helpline trimmed.
- `order-full.webp` and `web-full.webp` (2000×1128) have the Chrome toolbar dropped, because it showed the user's avatar and the order URL.
- Both pickup/delivery addresses and the masked phones on direct.delhivery.com, and the delivery address on delhivery.com, are blurred unreadable.
- The IVR helpline is Delhivery's public number. The user's own name and waybill/tracking IDs stay, as before.

The old `app.png`, `order.png` and `web.png` are deleted. Layout at lg: the phone sits in a 0.387fr column spanning two rows, and the two web pages stack in the 0.613fr column, so all three line up (frame 833 vs image 831 at 1440). Below lg they stack in one column, the phone at max 300px wide.

**One title scale on Order Tracking (uncommitted, 2026-12-15):** The user said "All the title font sizes are different". Order Tracking titles now use five levels, phone/desktop:
- page title 40/72;
- statements 32/56 (the question, "7 days in Goa", the impact question, the 56 stats);
- section titles 26/40, every `Heading`;
- block titles 18/22 (every sub-block h3, the festive line and "Five messages. Zero answers.", "Assembled", the "a hope / a pride" list);
- card titles 17/20.

The `lead` prop on `Heading` is removed, so "3M+ users a day. One question." is now 40 like every other section title. The 22/28 block statements dropped to 18/22. Only the shared MoreWork cards (24/32) sit outside the scale. Checked in the browser: desktop sizes are 72/56/40/22/20, with no overflow at 375.

**Problem story in a chat screen (uncommitted, 2026-12-15):** The user asked for the thread inside a dummy chat screen, a shorter story and fewer text sizes. `EscalationThread` now draws a mock support chat at max 360px: a status bar, a "Customer support" header, the parcel's "In transit / Last scanned in Mumbai · Monday" pinned as the order context, Day 1/2/3 divider pills (in place of a label on every message), bubbles at 13px, a closing red "Ticket escalated" note, a composer, and the "Paraphrased from real escalations" caption at the foot. The left column now uses two sizes only: the gift line and "Five messages. Zero answers." at 22/28, with one body line at 15/16 between them: "The tracking page said 'In transit' and nothing more. Support could only say the same." The "Every silence becomes a ticket" kicker and `moment.lead` were removed from the content. The columns are 1fr/1fr and vertically centred. To fit the viewport (the user asked to see it whole): the status bar is dropped and the bubbles, gaps and header are tightened. The panel is lg py 24px. On lg the phone is capped at `calc(100svh-136px)` as a flex column whose message list scrolls only if the screen is too short. At 1440×900 the panel is 667px with nothing scrolling. At 1280×720 the panel fits under the 73px sticky nav and the messages scroll by about 35px.

**Refer & Earn hero banner (pushed 2026-12-15):** The purple band with fanned phones and two crowns is replaced with the user's Figma banner: the Earn ₹100 referral home and the Level 4 milestone journey, with a truck of crowns. It is saved as `public/assets/work/refer/banner-desktop.webp` (2000×990). The tall phone export followed; the user's final one is `banner-mobile-v2.webp` (1218×2000). `CaseBanner`'s `mobile` prop is now optional: without it the wide image shows at every width. `c.hero` stays as data. The referral code on screen (ARPI-000023) is sample data.

**Coins hero banner (pushed 2026-12-14):** The coral band with three fanned phones under the Coins hero is replaced with the user's Figma banners: the coin balance and Book Order, Earn Coins screens, and a truck of coins on a pale sky. They are `public/assets/work/coins/banner-desktop.webp` (2000×990) and `banner-mobile-v2.webp` (1218×2000, the user's second export). The banner code is now shared as `CaseBanner` in `src/components/case/CaseBanner.tsx`, with desktop, mobile and alt props, and `TrackingStates` is a thin wrapper over it. `c.hero` in `delhiveryCoins.ts` is now unused data. On-screen data is locality names and sample amounts only, with no address or phone.

**New mobile banner (pushed 2026-12-14):** The user supplied a new mobile banner: a pickup phone and a Delay Alert phone over a truck on an arc, 1218×2000. It is saved as `public/assets/work/tracking/banner-mobile-v2.webp` and `TrackingStates` `SRC_MOBILE` points to it. The new name avoids a stale image cache. The old `banner-mobile.webp` is deleted. On-screen data is the sample name and AWB only, with no address or phone.

**Problem scenario joined into one story (pushed 2026-12-14):** The "festive gift" moment and its "In transit" status card were a separate row above the support thread, and the two didn't read as connected. `EscalationThread` now takes a `moment` prop. The left column reads: kicker, then the gift line, then the body (which now opens with "'In transit' was all the tracking page could say, so the customer asked."), then "Five messages. Zero answers." On the right the status card is the first item on the timeline ("Tracking page · Day 1"), followed by the messages, ending in Escalated. The left column is sticky at lg. The copy was changed to match: the status detail is now "Last scanned in Mumbai · Monday", in line with the customer's messages.

**Case hero landing animation (pushed 2026-12-14; user: "construct the lines" + "subtle apple style"):** new `.intro-rise` / `.intro-x` / `.intro-y` in globals.css. Rise = fade + 16px up + 10px blur clearing, 1.1s, ease-out-expo. Draw = a 1px rule scaling from 0, left or top origin. Delays come in through the `--d` CSS variable. The order:
- 0ms: the nav rule draws.
- 120 / 180ms: Back and the logo rise.
- 260 / 360 / 480ms: the tag, title and subtitle rise.
- 420 / 560ms: the facts strip's top and bottom rules draw.
- 760ms + 90ms each: the dividers drop in and each fact settles.
- 900ms: the banner rises.

The facts strip's borders are now absolutely placed 1px spans, so they can be drawn. Reduced motion turns it all off. `CaseHeroNav` is shared. Coins and Refer & Earn got the same treatment on the user's yes: title at 260ms, subtitle at 380, the facts rule draws at 460, the facts rise at 640 + 90ms each, and the coral/purple band rises at 860.

**/work hero: centred arc (pushed 2026-12-14; after a reference with photos fanned on an arc above a centred headline):** the hero is now centred. The intro subtext is removed (`work.intro` still feeds the page's meta description). The headline uses the homepage h1 sizes (28 / 48 / lg `clamp(30px,2.7vw,48px)`). On lg it tucks up under the arc's crown (`lg:-mt-[11%]`); below lg it sits under the arc. `WorkHeroArt.tsx` was rewritten: 7 cards (5 on phones) swing about one pivot far below the row (`origin-[50%_var(--pivot)] rotate-[var(--a)]`), so they tilt and drop along a curve. Angles ±17/34/51°; cards 12.5% wide with a 3.3-card pivot from md, 19% with 2.6 on phones. Media: mountain sketches, Comin'21 still, quick sketch, tracking phone (crown), exploding-shapes clip, coins phone, Nayan Sukh painting. Each opens its tab. A faint ring of radial ticks traces the arc (md+). The previous hand-of-three-cards version is replaced. Later in the session: the cards are dealt in right to left (`dealIn` keyframe in globals.css: from 28px right, 14px down, 6° tilt and 6px blur, 95ms apart). On scroll the fan closes: a scroll listener sets `--s` from 1 down to 0.72 over the first 60% of the viewport, ease-out, and every card rotates by `--a × --s`. Off under reduced motion.

**Project card type (pushed 2026-12-14):** card titles are white on all three banner cards (`BannerCard.tsx`) and the "more work" cards (`MoreWork.tsx`). The per-project `theme.title` colours (lime, yellow, coral) in `projects.ts` are no longer used for titles. Card subtext went from light (300) to regular (400). Desktop (landscape) card titles cut 20%: `--title-size` max 64 → 51.2px (45px on the 1440 page). Phones unchanged at 32px. Desktop subtext +2px: `--body-size` is `clamp(12px, cq(14) + 2px, 17px)` (12.3 → 14.3px on the 1440 page); phones stay 14px.

**One name for the project (pushed 2026-12-14):** the cards said "Live Order Tracking" while the case study says "Order Tracking System". Now "Order Tracking System" everywhere: `src/content/projects.ts` (homepage and /work card, "Order Tracking\nSystem") and `src/content/work.ts`. Keep these in step with `orderTracking.ts` `title`.

**"All work" → "Back" (pushed 2026-12-14; user: "make it just back. and land on the previous page"):** new `src/components/BackLink.tsx`. `BackLink` is a Link to `/work` that, when the visitor came from another page of this site, does `router.back()` instead (lands on the previous page at its scroll position). `NavMemory`, mounted in `layout.tsx`, keeps `folio:path` / `folio:prev` in sessionStorage. Keyed on the path, not a counter, because React runs effects twice in dev. A same-origin `document.referrer` also counts. Arriving cold (shared link, new tab), Back falls back to /work. Used in the hero bar (`CaseHeroNav`) and the sticky rail's back CTA (`CaseNav`) on all three case studies. Tested: home → case → Back lands on home; new tab → Back goes to /work; /work → case → Back returns to /work.

**Route map hidden (pushed 2026-12-14; user: "hide map"):** `<RouteHero />` is no longer rendered in the Order Tracking hero, so the title, tag and subtitle stand alone above the facts strip. `RouteHero.tsx` (the regional map) is kept in the repo, unimported, in case it comes back.

**Hero banner swapped for the Figma one (pushed 2026-12-14):** the user exported their banner (Figma "Practice DS", node 1603-88406; Figma MCP was not signed in, so they pasted it) and it replaces the PopScreens phone banner. `public/assets/work/tracking/banner-desktop.webp` (2000×990, re-exported once): picking up + rain-delayed "on the way" screens, a truck on its route to the right. `TrackingStates.tsx` is now just that image in a rounded, ringed tile; phones show the user's own tall export, `banner-mobile.webp` (1218×2000: the two screens on top, the truck underneath), below `sm`. No border ring on the tile (user asked). PopScreens is still used by Anatomy, Edge cases and the Goals card. Screens show the sample name Nikhil Ranka and an AWB, same as the existing exports; no address or phone number.

**Order Tracking type scale (pushed 2026-12-14; user: "there is no font hierarchy"):** too many heads sat at 40-48px, so every level shouted. Now, desktop (phone): page title 72 (40) → display statements 56 (32), e.g. "Where is my package?" → section `Heading` 40 (26) → `Heading lead` / sub-heads 28 (22) for set-up lines like "A festive gift…" and "Five messages. Zero answers." → block titles 22 (18) → small card titles 20 (17) → body 16 → captions 13. The escalation thread's "Every silence becomes a ticket" is now a 13-14px grey kicker. Stat numbers 72 → 56. `Heading` (CasePrimitives) gained a `lead` prop; it is shared, so the other case studies' section heads also dropped from 48 to 40.

**Goals cards redesigned (pushed 2026-12-14):** after finance-site references (bold flat shapes cropped by the card edge; a phone breaking out of a card). The two cards are now stacked full width. `src/components/case/GoalShapes.tsx`: `TicketShapes` (lime #c6f36b slab, ink pebble, blue dot, pen loop; sliced to cover the right 44%, and a 120px strip under the copy on phones) and `TrustShapes` (fixed-size lime quarter disc top-right, coral #ff7d6e ring off the bottom-right, a pulse squiggle on lg only; fixed sizes because that card's height swings). The "Earn trust" card holds a `PopScreens` phone (03 on the way, rotated 3°) that runs past the card's top and bottom on lg (`-my-[96px]`, card `lg:my-[40px]`) and past the bottom on phones, with its tracking card lifting off to the left. Checked at 1440, 708 and 390.

**Pop-out screens (pushed 2026-12-14):** from a reference clip the user sent (a finance landing page whose phone screens overlap on a lime panel, with a card and buttons lifted off the screens), the arc of five phones was replaced. New engine `src/components/case/PopScreens.tsx` + `.pop-*` styles/keyframes in globals.css: bare screens in a thin dark bezel, placed in % of a fixed-aspect stage; "pieces" are crops of the same export (box in export px) that sit exactly over their own pixels, then lift on a springy ease, scale up and float, while the group drifts in 3D (`popDrift`). Lifts are in cqw of the phone. Starts when 20% in view; loops pause off-screen; reduced motion shows the end state. Used in three places:
  - `TrackingStates.tsx` (hero banner): blue panel, phones break out of it top and bottom. Desktop: pickup (Call Executive pops), on the way in front (tracking card pops left, Drop: Wardha pin tile pops up-right), delivered (Book Again slides out below). Phones: pickup + on the way only.
  - Anatomy "Assembled": the on-the-way screen with the map, the tracking card and a timeline row lifting off.
  - Edge cases: the delay screen on an accent-soft panel, with the Delay Alert banner, the rain chip and the "Order has left Nanded" timeline row lifting off. Copy column no longer sticky (centred instead).
  Crop boxes were measured from the exports (the user's screens, no new assets). Checked at 1440 and 390.
  **Toned down (same day; user: "tone it down, the blue is too in your face", pointed at the canvas-design skill, which is for static poster art; took its restraint rules: limited palette, margins, no collisions, quiet labels, refine rather than add):** panels are now a pale blue tint (#f3f4fe → #e9ecfc, hairline ring) in the hero and Edge cases; one lift per phone (hero: only the tracking card off the middle phone; Call Executive, the pin and Book Again removed); smaller offsets, scale ≤1.04 (rain chip 1.15), no overshoot (ease-out 1.3s); float 1cqw/5s; drift ±2°/28s; softer navy shadows; tilts ±2°. Hero phones carry quiet labels underneath (01 Picking up today · 02 On the way · 03 Delivered, `label` prop, `.pop-label`). Anatomy: map + card only. Edge: alert banner + rain chip only.

**Section rail order** (`SECTIONS` in page.tsx): Problem · Goals · Research · The turn · Anatomy · The flow · Edge cases · Impact. (The Iteration placeholder was removed in the site cleanup; add it back with real content.)

**Case components** (`src/components/case/`): `PlatformShots`, `EtaDrift`, `StoryTrack`, `JourneyRail`, `TicketBars`, `CaseIcons`, `AnnotatedCard`, and the new **`MapViews`**.

### Landing-page review fixes (committed `cb662ce`)
- **Hero proof line** under the rotating headline (`site.proof` in `site.ts`): "Every screen of the Delhivery app passes through my desk, seen by 3M+ people a day." (user's pick; ₹60 Cr deliberately left out of the hero). Stays fixed while the deck swaps headlines.
- **Project card subtitles** now state role + outcome (`projects.ts`): Bar Raiser + 3M+; coins "redeemed, not just earned"; Refer & Earn 6,000+/month (matches its case study; CV says 11,000+ active in 3 months — user to reconcile).
- **Share preview:** `src/app/opengraph-image.tsx` (1200×630, built at build time with Anek/Satoshi from `src/app/_og/`, portrait from `public/assets/hero/portrait.png`); `metadataBase` + openGraph/twitter in `layout.tsx`. Applies to every route.
- **Videos load on approach:** `MediaTile` sets the video `src` only within 300px of the viewport (`preload="none"` before); play/pause effect keyed on `near` because an earlier `pause()` clears autoplay.
- **Homepage order:** Experience now before Beyond Work.
- **Beyond Work tiles** placeholder is light grey (`#e9e9e7`); AI tiles keep `#141414` on the dark slab.
- Kept by choice: "Will update soon" Utility tab.
- **Round 2 (user: "make the changes"):**
  - `AppHighlights.tsx` ("More from the app", under the banners; data `appHighlights` in `projects.ts`): ₹60 Cr Local, 50% adoption courier booking (user's figure; CV says 60%), Cross Border 0→1 international booking (no data yet; replaced Onboarding), each "Case study coming", "All work →" to /work. Phones: lead tile full row, other two paired; 3 across from sm. Each tile has a `tone` (Local #4354EE, booking #0B8A5F, cross border #7220BF): coloured stat, faint tinted wash + border, tinted tag. (Not the case-study footer `components/MoreWork.tsx`.)
  - Banner pills: "Read case study · N min →".
  - Phones: hero deck max-w 240px; `ScrollReveal` threshold 0 so the first card peeks in at the fold.
  - Experience rows carry a `note` (what the role produced), homepage list only; `experience` typed as `ExperienceTab[]`.
  - Beyond Work removed from the homepage (still on About and /work; `sections/BeyondWork.tsx` now unused, kept).
  - Intro: waits for DOMContentLoaded + fonts (not full load), cap 1200ms, any pointerdown/keydown skips; gate failsafe 3s.
  - `@vercel/analytics` added (`<Analytics />` in layout). Needs enabling in Vercel → project → Analytics.
  - Skipped: a testimonial — needs a real quote from the user.
- **Work page hero visual — redone (uncommitted):** the user called the pile with tape, doodles, handwriting and headline highlights "very cheap". `src/components/WorkHeroArt.tsx` is now three equal 3:4 cards fanned like a hand, with no ornament and no labels (the tab chips below name them). Left is the painting `beyond/artist/quick-sketch.jpg`, full bleed. The centre card, in front, is the tracking screen in a `Phone` on a soft mist gradient (white to #e2e5ec; the banner blue was dropped because the user found it unattractive). Right is the looping `exploding-shapes.mp4` on black. Hovering spreads the hand, and each card opens its tab. `MarkedHeadline`/`VERB_INK` are removed, so the h1 is plain again. Checked at 1440 and 375.
- **Refer & Earn level card (`LevelCardAnimation.tsx`):** tilt/parallax only while the desktop card is hovered (phones: flat and still, tap opens the case study; desktop at rest no longer tilts with the cursor elsewhere). Phone crop corners = 16px (`16 / scale`) to match the other banners. Crown's `rlSwap` runs only on level-up — the phone card's paused animations had frozen it at 15% opacity.

### Recent work this session
1. **Favicon** → theme-aware SVG from the logo mark (`src/app/icon.svg`); deleted `favicon.ico`.
2. **Case nav** → back button ("All work") moved to the left, logo to the right.
3. **Iteration section** → placeholder added before Anatomy. *Removed in the site cleanup (§5h); comes back only with the real story.*
4. **Selectable map views** → `MapViews.tsx`. *Since the cleanup it is static: one real image (macro) with the three behaviours listed beside it, because Micro/Delay had no images of their own.*
5. **Typography** → Anek headings / Satoshi body (see §4).
6. **Problem opener** → "Where is my package?" now sits directly under "3M+ users a day. One question." (heading sets it up, question lands next); the lede paragraph moved below the question. Uncommitted.

---

## 5b. Delhivery Coins case study (second project) — committed `9e8b00a`

Route: `/work/delhivery-coins`. Page: `src/app/work/delhivery-coins/page.tsx`.
Copy: `src/content/delhiveryCoins.ts`. Source design: Figma "Practice DS",
node `1513:96747` ("Delhivery Coins — Case study"), file key
`oHMCMxarWktahzACl6ZsrJ`.

- **Assets:** 31 exports in `public/assets/work/coins/`, re-exported at
  **2×** (coins at **3×**) with the Figma MCP `download_assets` tool
  (`defaultScale`), which is the only route above 1× (`get_screenshot` caps at
  native size). Sources: the Practice DS case-study nodes (vector, so they scale
  cleanly) — same screens as the final UI file `mhNcYinqRpiTVOp6Fw2ccY`
  ("Final Design - Tarmac | 29 June 2026", node `566:50698`). Sketch photos
  originate in that file's Ideations section (`1:2`, rasters 1204×1600).
  Exports carry their frame's background (`#f9f9fb` mist, white, `#3a3a3a`
  step tiles, `#fff7eb` cream); tiles behind them match. `state-ready.png` is
  cropped to drop a stray strip.
- **Image quality:** `next.config.ts` allows `images.qualities: [75, 90]`; UI
  screens render with `quality={90}` and explicit `sizes`, because the default
  q75 WebP re-encode softened small interface text. Verified a 2× screen gets
  ≥2× pixels for every image.
- **Video:** the Figma "Video" node (`726:12995`, in the final UI file) can't
  be exported through the API — only a still poster comes back. The MP4 must
  come from the user.
- **Colour + spacing pass:** warm, celebratory palette led by the project's
  coral `#FF6C6C` (its homepage card). Coral bands with the grid floor: hero
  banner, The program, Reflection. Navy `#121926` (`--color-ink` is overridden
  to navy on this page): Context, Landing page, Outcome. Cream: Coin design.
  Soft coral `#ffe4df`: Experience. Yellow `#fff375`: How-might-we panel and
  the lead Impact stat (since removed). Coral result tile ("Five weeks, no
  gaps." since the cleanup). Checkout stays white as a rest. Text on coral is full navy (white fails contrast).
  Spacing: section gap 96/160px, roomy band padding 24/56/72px, wider grids.
- **Phones drawn in code:** `src/components/case/Phone.tsx` frames bare
  720×1600 screen exports (`public/assets/work/coins/screens/`, from each
  phone's `Screen` child node at ~3.5–3.85×) so screens sit on any colour.
  Used in hero (fanned on coral), landing explorations (slate bezel on navy)
  and experience. Checkout phones/cards and balance states still use the
  framed exports on a mist tile. The floating hero coin was dropped: exports
  are composited on opaque backgrounds and colour-to-alpha made its pale
  highlights translucent.
- **Band API:** `Band` now takes `tone="plain"` (caller supplies the colour
  class), `floor` (grid on any tone) and `roomy` (bigger padding).
- **Theme:** the page overrides `--color-accent` (`#a15c07` gold),
  `--color-accent-soft` (`#fff7eb` cream) and `--color-accent-lime`
  (`#f7c04a` bright gold) on `<main>`, so the shared rail/bands go gold.
- **Rail:** Problem · Context · The program · Coin design · Landing page ·
  Checkout · Experience · Outcome · Reflection.
- **Impact section — REMOVED in the site cleanup (§5h).** It showed invented
  numbers; add a real one back only with launch data. Former contents:
  `content.outcome.impact` holds invented figures — 4,000 / 7,200 / 9,600 /
  11,400 cumulative enrolment over weeks 1–4 (60% of the 18,991 eligible),
  62% of earned coins redeemed, 41% redeemed within 30 days, 18% expired
  unused, +14 pts 30-day repeat bookings. `illustrative: true` shows an
  "Illustrative figures until launch data is in." note; replace the numbers
  and set it false before presenting them as results. Chart is
  `src/components/case/EnrolmentBars.tsx` (single series, gold validated with
  the dataviz palette script on white and cream, hover tooltip, sr-only table).
  Reflection is now its own black band; the old "Launch numbers to come" chip
  under Measuring was removed.
- **Tweaks vs the Figma:** dropped the uppercase eyebrows (the rail does that
  job); hero stats (3 per ₹100 / 10 to redeem / ₹1 / 30-day) moved into a
  "The program, in four numbers" section with an added line ("A weekly ₹300
  order now earns 9 coins, so a shipper can redeem by their second booking");
  added the heading "The shippers worth keeping." for the context numbers;
  "How might we" as a cream panel; video slot and launch numbers as
  placeholders.
- **Shared refactor:** `src/components/case/CasePrimitives.tsx` now holds
  `Shell`, `Heading`, `Band` (blue/black/cream) and `CaseHeroNav`; Order
  Tracking imports them (no visual change). `ImagePlaceholder` gained an
  `icon` prop (`image` | `play`); `CaseIcons` gained `play`.
- **Also fixed:** `MoreWork` showed a doubled arrow ("4 min read → →").
- `src/content/projects.ts`: Coins card `href` → `/work/delhivery-coins`.

## 5c. Refer & Earn case study (third project) — committed `80348a3`

Route: `/work/refer-and-earn`. Page: `src/app/work/refer-and-earn/page.tsx`.
Copy: `src/content/referAndEarn.ts`. Sources: Figma "Practice DS" node
`1529:116476` ("Refer & Earn — Case study", file `oHMCMxarWktahzACl6ZsrJ`) for
copy and screens; final design file `1D2lYHdilVCNpEyjnIwH0H` ("08 - Referral",
node `3269:72798`) for the four level crowns (transparent originals, Assets
section `3269:96992–96998`).

- **Assets:** `public/assets/work/refer/screens/*.png` — 26 bare screens
  exported from each phone's `Screen` node at ~2× (720×1600; the six
  "fills up" screens are 684×1520, capped at 4× scale). `breakdown-page.png`
  is the full scrolling page (702×3798). `crown-1..4.png` trimmed to ink.
- **Theme:** purple `#7220BF` (homepage card) leads; pink `#FF7779` and yellow
  `#FFF375` from the card as highlights; lavender `#f3ebfc` soft; navy ink.
  Purple bands carry white text; pink carries navy.
- **Rail:** Problem · How it works · Ideation · Design breakdown · Levels ·
  New user · Touchpoints · Results.
- **Sections:** purple hero with three fanned phones + Level 1/Level 4
  crowns; cost bars (`src/components/case/CostBars.tsx`, paid ₹600–700 vs
  referral ₹240, slate vs purple, direct labels); pink HMW; lavender
  "How it works" with 3 steps and a navy "Then it becomes a game" panel with
  all four crowns; navy Ideation (4 phones); Design breakdown with numbered
  markers on the long page and sticky numbered notes; purple Levels band (5
  phones) + "fills up" row (6 phones with big counts); soft-pink New user (5);
  Touchpoints (4); navy Results (30k / 6,000+ / 12k / 40%, Jan–May 2026);
  purple "What's next" close.
- **Tweaks vs Figma:** no uppercase eyebrows; hero stats removed (they repeat
  in Results); results period shown under the heading.
- **Shared:** `STRIP`, `BAND_STRIP`, `Lede`, `Intro` moved into
  `CasePrimitives.tsx` (Coins page now imports them).
- `src/content/projects.ts`: Refer & Earn card `href` → `/work/refer-and-earn`.

## 5d. About / profile section (plug to connect) — committed

- Source: user's design `Project Animation/Plug Profile Connection.zip`
  (blue plug + black socket + "Pull to connect") and a sketch (title, text,
  photo in a corner). User asked: dramatic connection; on hover the plug moves a
  bit and the black socket moves the same direction; copy concise and less
  serious; photo at the bottom-left corner.
- User then asked for About as a **separate page**: `src/app/about/page.tsx`
  (PillNav + Profile card + Contact). Removed from the homepage. The Profile
  card carries the site `Nav` on top (as in the user's design) and `id="top"`
  so PillNav appears on scroll; the flood stays below the bar.
- `site.nav` is now `/#work`, `/about`, `/#experience`; Nav/PillNav use
  `next/link`; Nav highlights the current page (`aria-current`), logo → `/#top`.
- `src/components/sections/Profile.tsx` (client), `src/content/profile.ts`.
- Interaction: one rAF loop writes SVG attributes (no per-frame renders).
  Plug dangles and sways, leans toward the mouse; socket follows the same
  direction on a shorter leash. Drag down to connect (magnet 38 units); a
  tap/click or Enter on the plug pulls it in automatically. Arcs flicker across
  the gap as the prongs near, plus a blue glow.
- Connect: jolt, card shake, spark rays and ring, lime current along both
  cables, then a blue circle flood from the joint followed by the white profile
  panel (WAAPI `clip-path: circle()`). "Unplug" reverses it and the plug pops
  back up. Keyboard: focus moves to the heading on connect, back to the plug on
  unplug. Reduced motion: plain fade. Loop pauses off-screen and once connected.
- Follow-up: card is sized to the viewport (stage `clamp(380px,
  100svh-170px, 640px)` on sm+, `clamp(520px, 100svh-104px, 760px)` on phones)
  so both plugs always show, and the profile fits that same height (user's
  ask): panel is `absolute inset-0` with `container-type:size`; from md the
  text takes the left 63%, vertically centred, type scales with `vh`; the
  portrait is `w-[min(34cqw,75cqh)]`; phones stack text over a height-capped
  photo. Very short screens scroll the text column instead of cropping.
  Intro paragraph is now the user's own line ("I design the Delhivery app... well-placed loading state"); copy tightened again; the Now/Studied/From facts were dropped (they repeated
  the paragraphs). Idle electric pulse: a lime glowing segment runs down the
  blue cable, then lights the neck ribs, the prongs and a crackle at the tips;
  faster as the plug nears the socket.
- Hint reads "Pull to connect" (user disliked "Plug me in"). Connected status
  reads "Live from Bengaluru" with a pinging dot (user rejected "Fully charged
  (mostly on chai)"); Unplug is a small muted text button
  with a plug glyph in the panel's top-right corner.
- Panel: "Hi, I'm Pankaj.", three short paragraphs, cutout `public/assets/hero/portrait.png` standing in the bottom-right
  corner (moved from bottom-left: the image's cropped right edge now meets the
  card edge) on an accent-soft circle.

## 5e. About page: Beyond Work piles — committed

- Source: `Project Animation/Folder stack hover spread.zip`. Iterations: black
  folder tiles → one big 3D deck (user: "bad execution", too noisy, not on one
  ground, only the front image visible) → current design.
- `src/components/sections/FolderStacks.tsx`, after the Profile card on
  `/about`: **four piles of square prints, one per category** (Fun me, Artist
  me, Proud me, Me in Motion; images from `src/content/beyondWork.ts`), all
  standing on one shared floor line on the white page. Fixed hand-placed
  scatter (`PILE`). Every print pivots on its own foot, so piled or spread they
  stay on the floor.
- Hover a pile: its column widens (flex-grow 1.9) and it deals out its first
  **4** prints in a gentle fan (`DEAL = 4`; the rest stay piled behind the
  fourth); the other categories **blur (4px) and fade (35%)**. Hovering the
  **last dealt print** moves on to the next four (state `start`; badge "+N" on
  that print shows how many remain); hovering the **first dealt print** goes back
  to the previous four ("+N" badge top-left); leaving the pile resets. The "BEYOND
  WORK" eyebrow label was removed from this section.
  Hover a print: it lifts, scales 1.07 and tilts toward the pointer (CSS vars
  `--rx/--ry` written on mousemove); label shows its caption.
- Prints have a subtle 1px white border (white/50) (photo-print look, separates overlapping cards).
- Ground: faint short reflection under each print (flipped, counter-rotated,
  16% opacity, masked) + a barely-there contact shadow; card shadow subtle.
- Click a print: `Lightbox` with `backdrop="blur"` (frosted page) and `origin`
  (grows out of the print), opened on that category; chips switch categories,
  thumbnails along the bottom. Labels are buttons (keyboard path). Touch: tap a
  pile opens its category. Phones: 2×2 grid of piles.
- Homepage still has the original Beyond Work carousel (not removed).

## 5f. About page: career + education timeline — committed

- `src/components/sections/Timeline.tsx`, after the Beyond Work piles on
  `/about` (before Contact). Data from `src/content/experience.ts` (both tabs),
  parsed into stops and sorted oldest → newest, ending at Delhivery "Now".
- One spine: studies on the left, work on the right (legend: ring = studying,
  blue dot = working); the opposite side shows the start year in big pale
  numerals (each year once). Durations computed from the periods (month-precise
  ends count the whole month); the current role shows no duration (today's date
  would differ between the prerendered page and the visit).
- Scroll-drawn: a blue line with a glowing head runs down the spine (head at
  62% of the viewport), ends exactly on the "Now" dot; each stop lights up and
  its card slides in from its own side. Imperative scroll updates (style height
  + `data-on`), no re-renders. Current role card is accent blue with a pulsing
  lime "Here now". Phones: spine on the left, cards to the right.

## 5g. Contact footer redesign ("Drink's on me.") — committed

- User: "feels very boring, make it superb, change anything that doesn't fit".
  Shared footer (homepage + About), `src/components/sections/Contact.tsx`.
- Now a café counter: big headline + line ("Pick your poison and place the
  order. I bring the opinions; the bill is on me."), the "LET'S TALK" eyebrow
  removed. Drinks are a **menu board** (radio group): numbered rows, big name,
  dotted leader, mono "price" = time (2 hours / 60 min / No cap), title + blurb;
  the picked row lights up (lime number/time).
- The drink Lottie (white) + the existing bean/steam/fizz burst sit above a
  **printer slot**; a paper **receipt** feeds out of it (`receiptPrint`
  keyframes in globals.css, short stuttering pulls) the first time the footer
  scrolls into view and again on every new pick. Receipt (mono, zig-zag edge
  via conic mask): PANKAJ & CO., order # per drink (C-024 / T-017 / B-009),
  1 × drink, Honesty (Diplomatic / Candid / Brutal), Opinions Unlimited, Paid by
  Pankaj, TOTAL ₹0.00, optional "On the agenda" textarea, **Place order** button
  (mailto with subject "Order #… : Drink (time)" and the agenda in the body),
  barcode, "ETA: soon-ish · thank you, come again".
- Layout: stacked below xl; from xl menu (vertically centred) left, receipt
  right, drink above the receipt beside the headline. Bottom row unchanged.
  The subtext is capped at xl so it stays ~175px clear of the drink animation.

- About page section spacing: `<main>` gap 72px / 128px (sm) / 160px (lg).

## 5h. Work page (`/work`) — committed

- User picked Option 2: Selected · Product Design · Visual Design · Experiments
  (I recommended Selected as the default view, discipline tabs as filters,
  origin as tags, and "Experiments" instead of "Others").
- `src/app/work/page.tsx` (PillNav + `WorkExplorer` + Contact),
  `src/components/sections/WorkExplorer.tsx`, `src/content/work.ts`.
- Hero card: site `Nav` on top (Work highlighted) + headline "Things I've
  shipped, sketched and played with." at the homepage hero's size (28/48px; the
  user rejected a giant "Work" title as redundant and off-system) + intro.
  `TabChips` + count of the current view sit **below** the hero card. View is
  in the URL hash (`#product`, `#visual`, `#experiments`; Selected = bare URL)
  via `useSyncExternalStore` + `history.replaceState`.
- Selected: the homepage `BannerCard`s. Product: 2-col cards, two framed screens
  on the project colour that fan apart on hover, title, read time, blurb, tags;
  Order Tracking / Coins / Refer link to case studies; app revamp, Delhivery
  Local, PTL show "Case study in the works" (dashed placeholder). New crops
  `public/assets/work/tracking/screen-on-the-way.png` / `screen-placed.png`
  (720×1600 from the long tracking screens). Visual: Artist me + Stamp design
  as square tiles with type tags. Experiments: AI experiments + Motion groups,
  clips play on hover. Visual/experiments open the frosted `Lightbox` grown from
  the tile.
- `site.nav` Work → `/work`; case-study "All work" links → `/work`; Nav marks
  the current page for `/work` and its sub-pages. Homepage Selected Work section
  unchanged.

- Profile hero polish ("make it stunning"): sketchbook dot-grid paper behind
  the panel; title renders as a handwritten blue "Hi," (Caveat, now loaded in
  `layout.tsx` as `--font-caveat`) + "I'm Pankaj." with a marker underline that
  draws in; `**…**` phrases in `profile.paragraphs` get a lime highlighter that
  sweeps across in turn (millions of parcels / from zero / Brown Pencils);
  portrait stands on the dot-grid paper with doodled spark lines by the head
  and a soft drop shadow (a blue circle, then a comic panel + yellow caption
  were tried and removed at the user's request). After the flood the blue
  wipe is shut and the plug stage hidden so no sliver shows at the edges.

- `Lightbox`: clicking anywhere in the empty frosted/dark space closes it; only
  the media, buttons and links hold a click (all viewers, homepage too).

- Floating **Back to top** (`src/components/BackToTop.tsx`, rendered by Contact):
  appears while the footer is ≥15% on screen, bottom-right, black (ink, faint
  white ring) with two
  chevrons climbing in turn (`chevronClimb` keyframes); smooth scroll to top.
- PillNav now leads with the p logo (→ `/#top`, `Logo still` so its hover
  stretch can't overlap the links) + divider; coffee cup 24/26px.
- Nav hand-off is now a scroll-scrubbed **morph** (uncommitted until asked):
  the moment the hero card's top reaches the viewport top, PillNav sits exactly
  over the hero bar (`data-hero-nav` on Nav; its items go `invisible` while
  `data-docked=true`) and, over ~1.25× the bar's height of scroll, shrinks
  into the pill: width/height/padding/radius/offset written per frame in px,
  inner items (logo, cup, link gap, dividers, shadow, phone menu glyph) read
  `--p` in calc. Scroll back unwinds it. Verified at 1440 and 390.
  Smoothed: the run is 2× the bar height, and the drawn `--p` trails the
  scroll target with an exponential follow (TAU 140ms), so wheel steps glide;
  while unwinding the pill rides down with the card and hands back exactly.
- Beyond Work piles: fixed hover jitter on the 4th print. Hover now lives on
  the non-lifting slot (so the lift can't slide the print out from under the
  pointer), and a page turn waits 650ms and 24px of pointer travel after the
  previous one (`turned` ref, event timestamps), which stops the forward/back
  ping-pong when the "go back" print is dealt under a still pointer.
- Timeline decluttered: school rows (HS, Secondary) carry `school: true` in
  `experience.ts` and are filtered out of the About timeline only (homepage
  list unchanged). All cards now sit left of the spine (right-aligned toward
  it), year numerals only on the right; cards use `bg-beyond-surface` (#f6f6f6)
  instead of an outline. Studying vs working is told by the dot + legend.
- Project banner cards: the decorative "reading progress" strip beside the
  read pill (pin/sparkle/crown + dashes) is removed from all cards;
  `BannerTimeline.tsx` deleted and `theme.timeline` dropped from projects.ts.
- Contact footer: wrapped in a div holding a full-window black "field" (sm+)
  cut down by a clip-path inset; `useWidenOnScroll` opens it to the window
  edges, and down to the page bottom, as the footer scrolls in (t 0.05→0.4)
  and it STAYS open (user: don't shrink back). Footer content never reflows;
  the blue glow lives in the field (--cl/--cw vars). From xl the card steps out
  of the page column to min(1190px, 100vw-48px).
  Height cut 1061→709px at desktop: agenda textarea removed (mailto body no
  longer carries an agenda); the drink Lottie sits beside the headline (burst
  scaled 0.7 to stay inside); only the picked drink's blurb shows (others fold
  via grid rows); receipt top-aligns beside headline+menu; tighter receipt and
  footer padding (sm p-56, lg px-74.667 py-64).
  Phones: edge to edge, square corners, px 24 / py 48, runs to the page bottom
  (`max-sm:-mx-[16px] -mb-[40px]`); headline 36px + 72px cup on one line.
- Plug (About hero) now drags with a finger on phones: a non-passive
  `touchstart` on the plug and `touchmove` on the svg (while dragging) call
  preventDefault, because `touch-action` on SVG children isn't honoured
  everywhere (iOS Safari) and the page scroll was cancelling the drag.
  Swipes elsewhere on the card still scroll. Tap-to-connect is unchanged.
- Lightbox (all viewers): finger swipe on touch screens. Media sits in a
  `dragRef` wrapper that follows the finger (translateX + slight rotate +
  fade); release past min(90px, 22% width) or faster than 0.5px/ms turns
  page (new one slides in from that side), else springs back. Axis locks
  after 8px; only horizontal claims the pointer (stage is `touch-pan-y`).
  A swipe ending on empty space doesn't close the viewer (`swiped` flag eats
  the click). Mouse and arrows unchanged; YouTube iframes can't be swiped.
- **Type scale unified site-wide** (all titles in `font-display`, Anek):
  hero 40/72 (case h1, closing h2, big stats 48/72) · page title 28/48 (home
  + work heroes, case section titles, About hero now clamp(28px,6vh,48px),
  reflection quotes 28/48) · section title 24/36 leading 1.1 (Experience
  "The road so far" was body font 20/37.33, AI 26/26, others 20/36) ·
  sub-head 28/40 leading 1.08 · card title 22/28 leading 1.1 (was 20/24,
  22/26, leading 1.15 in places) · small 18/22 (timeline card titles,
  per the user: 22/28 read too big).
  HMW statements 22/32 → 24/36; small tile stats 36/52 → 36/48; Work
  placeholder numeral 34 → 36. Left alone: BannerCard/MoreWork banner art
  titles, Contact headline 36/60, menu labels, timeline year numerals.
- Timeline: on phones cards wait 12px (was 24px) right of their spot before
  revealing; the 24px pushed About 8px wider than the screen.
- Homepage label "Selected Work" → "Selected Works" (and the hero jump
  button's aria-label). Work page tab still says "Selected" (asked user).
- Refer banner: the "Tap Fast!" cursor tip now shows only while the mouse is
  over the gold level card (`overCard` via pointerenter/leave on the card
  host), not anywhere on the banner.
- AI Experiments "Utility" coming-soon card: the sad face is now an inline
  SVG (yellow tile + 3 strokes) instead of `/assets/ai/utility-face.jpg`
  (deleted); `placeholder.image` dropped from the type. Zero requests, so it
  shows the instant the tab opens.
- **Site cleanup after the hiring audit** (user: "just do the site cleanup";
  audit saved outside the repo at `Claude try Fable/HIRING_AUDIT.md`):
  - Order Tracking: removed both image placeholders (the "relatable moment"
    photo slot, and the "misleading route" slot inside `KnowledgeGap`, whose
    hint said "Blur any address or phone number."), the Iteration stub and
    its rail entry. `MapViews` is static now (one real map + three listed
    behaviours) — no switcher showing the same image three times. Edge-case
    tiles lost their hover tint (they were never clickable). The moment block
    is now the line on the left, the old status chip on the right.
  - Coins: removed the explainer-video placeholder and the whole invented
    "first month" Impact section (+ rail entry, content, `EnrolmentBars.tsx`).
    Result tile corrected from "You never get there." to "Five weeks, no
    gaps." — with 6/week, 25 to redeem and 30-day expiry, five straight weekly
    batches reach 30 on day 28; any gap caps you at 24.
  - Coin-hub numbers now add up (balance 342 = earned − 124 − 142): the
    homepage card derives Earned from the balance (608 at rest, 632 at the
    hover peak), and `coins/screens/exp-track.png` had "450" redrawn as "608"
    (Open Sans at 28px + 0.5px embolden, the closest local match to the app's
    Noto Sans SemiBold; ~80% pixel overlap on the original digits).
  - `tracking/delay.png`: "Heavy rain in <city>" → "Heavy rain in Nanded"
    (the map on the same screen says Nanded), whole line redrawn in IBM Plex
    Sans 36px, centred, rain streaks restored outside the old letters.
  - Privacy blurs (standing rule): the mobile number in the contact list of
    `refer/breakdown-page.png` (3×), and the delivery address + driver's
    number plate in `refer/screens/touch-delivery.png`. Removed the literal
    address/number strings from this log.
  - `ImagePlaceholder.tsx` deleted (no users left). Summary copy fixed:
    "largest logistics platforms — from…".
- Project banner cards on phones: the artwork box inset cut by 60%
  (`mx-[21px] mt-[23px]` → `mx-[8px] mt-[9px]` in `BannerCard.tsx`).
- **Nav is its own card** (home, About, Work): `#top` is now a flex column
  (gap 8/12px) holding the Nav card (rounded, bordered; `data-[docked=true]:
  invisible` hides the whole card while the pill has it) and a separate
  content card. The phone menu opens as a floating card under the bar.
  `PillNav` measures the bar card itself (not its parent) and morphs all four
  corners from the card radius to the pill; hand-off verified to the pixel.
  About's stage height subtracts the new gap (104→112px, 170→182px).
  **Revised (user: "keep them connected like before but once scrolled make
  them separate"):** no gap; at rest the bar is the top of one card (rounded
  top, `border-b-nav-border` divider) and the content card below has a square,
  transparent-bordered top. The bar carries `peer`; once docked the content
  card gets `peer-data-[docked=true]:rounded-t-[…] border-t-shell-border`
  (300ms transition), and the pill morphs from the bar's own corners (rounded
  top, square bottom) to a pill. About stage heights now 105/171px.
  **Then scroll-linked:** the content card's top no longer toggles on
  `peer-data-[docked]`; PillNav writes `--dock` (the morph's p, 0–1) on `#top`
  and the card uses `rounded-t-[calc(var(--radius-card)*var(--dock,0))]` and a
  top border mixed in with `color-mix(… calc(var(--dock)*100%) …)`, so its
  corners square off in step with the pill on the way back up (on phones the
  two radii match to the pixel at every step).
- **Resume PDF added:** `public/Pankaj-Sarkar-Resume.pdf` (copy of the user's
  "Pankaj CV - 2026.pdf", 1 page, 1.5 MB). `site.ts` exports `RESUME` and
  `opensFile()`; the nav "Resume" item (bar, mobile menu, pill, footer) now
  opens the PDF in a new tab (`prefetch={false}` on Links). The homepage
  Experience section has a "Download résumé ↓" pill beside its title.
  Note: the CV carries the user's mobile number (now public), and says Order
  Tracking reaches "3M+ daily users"; the case study now matches it
  (subtitle, Scale meta and problem heading changed from "2M+ daily visits").
- Project banner cards on phones are still (user: "no hover, keep the cards
  steady"): the IntersectionObserver auto-play is gone, `start()` is a no-op
  on the portrait layout (a tap only opens the case study), the lift is
  `sm:hover:` only, and every CSS loop inside the artwork (coin float, crown
  glow/sparks/floor) is paused via `[&_*]:![animation-play-state:paused]`.
  `LevelCardAnimation` only swallows the click when hovered, so tapping the
  gold card on a phone opens Refer & Earn. Desktop hover is unchanged.

## 6. Pending / awaiting the user

- "Six years in" (user's line) checks out against work since Oct 2018.
- **Profile copy:** "the Delhivery app" is used for what the user wrote as
  "Delivery app"; confirm the app name. Photo is bottom-left per the message
  (the sketch drew it bottom-right).

- **Refer & Earn: reward amounts disagree** (needs the shipped values from
  the user; NOT changed in the cleanup). Copy says ₹100 each + a ₹200 bonus
  every 5 referrals. The "How to Earn?" card in the design-breakdown image
  says "you get ₹100 · they get ₹150"; level screens show other totals. Also
  "Total Succesful Refers" (typo) is baked into the level screen exports.
- **Addresses/phones blurred (done):** the delivery-address lines in
  `coins/screens/exp-unlock.png`, `coins/checkout-final.png`,
  `coins/checkout-iter-1.png`, `coins/checkout-iter-2.png`,
  `refer/screens/referee-nudge.png`, `refer/screens/touch-rating.png`,
  `refer/screens/touch-delivery.png` (+ number plate); the contact-list
  mobile number in `refer/breakdown-page.png`. Re-blur if any are re-exported.
  `refer/screens/referee-code.png` still shows a personal Gmail
  (sapankaj29@…) in the sign-up form; left as is, likely the user's own.
- **Coins assets still wanted:** problem explainer video (16:9 MP4) and the
  coin intro animation (MP4 for node `726:12995`); their slots were removed,
  so add sections back when the files exist. Real launch numbers would allow
  an Impact section again.
- **Order Tracking images still wanted:** a relatable 4:3 photo and the
  misleading-route screenshot (old app drawing Delhi → Vadodara for a
  Vadodara → Goa parcel); real Micro/Delay map crops; an iteration story.
- **Escalation chronology:** confirm whether the escalation predates the
  redesign. The page frames it as the *problem the redesign answers*; if it
  came after launch, reframe (e.g., as the next phase).
- **Confidentiality check:** cities, dates and "130 km" come from an internal
  escalation; the user may want to clear this with their team before it ships
  on the public site.
- **Deliberately left out:** IVR issues and hub-ageing ops failures (not in
  the redesign's scope), apart from the festive-gift hook line.

- **Mono labels elsewhere:** the IBM Plex Mono face still appears on small data labels (ETA-drift axis, platform labels, Before/After, some chips). User changed the rail only; open whether to convert these to Satoshi too.
- **Rail font exception:** see §4 note.
- **`public/assets/delhivery-logo.png`:** untracked, unreferenced — decision still open (keep/remove).
- **Commit:** see §0 — everything is pushed.

---

## 7. Known environment quirks

- **Stale `subtitle.join` 500 in one preview tab:** a long-lived preview tab's console keeps replaying a `orderTracking.subtitle.join is not a function` error from a chunk (`1nufh6z`) that no longer exists. It is **stale buffer**, not a real error — a fresh tab shows a clean console, the live page returns HTTP 200, and `subtitle` is a plain string in source. Clears on a new tab / full reload.
- **Browser-pane rendering:** IntersectionObserver and CSS animations pause while the pane is hidden; local SVGs always render in light mode in the pane; occasional stale HMR CSS (bust with a `?cache` query); front the tab before screenshotting.
- **Turbopack dev cache:** if genuinely corrupted, `rm -rf .next/dev .next/cache` then restart the dev server.

---

## 8. How to continue from another account

1. Clone: `git clone https://github.com/pankajsarkar1-ui/Pankaj-Portfolio.git` → `cd` in → `npm install`.
2. `npm run dev` → open `http://localhost:3000`.
3. **Note:** the §3 uncommitted changes live only on the original machine until committed & pushed. If resuming elsewhere *before* a push, the font files (`src/app/fonts/*.woff2`), `src/app/icon.svg`, `MapViews.tsx`, and the edits won't be present — re-apply from this log, or have them committed/pushed first. The Satoshi OTFs are in `Assets/Type/satoshi.zip` (outside the repo).
4. Read this file + `src/components/theme/README.md` (dark-mode re-enable) for full context.

---

*Claude updates this log as the session continues. Ask "share the md file" to get it.*
