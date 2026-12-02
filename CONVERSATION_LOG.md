# Portfolio — Session Handoff Log

> **Purpose:** A living record of this working session so the work can be continued
> from any account/machine. Claude maintains and updates this file automatically;
> share it to resume elsewhere. **Last updated:** 2026-12-03.

---

## 0. START HERE (state as of 2026-12-03)

**To resume on another account:** open the project folder in Claude Code and say
*"Read CONVERSATION_LOG.md and continue from where we left off."* Read §0, §1, §2, §6 first.

- **Live site:** https://www.sarkarpankaj.com (custom domain on Vercel, apex → www). Vercel auto-deploys `main`.
- **Last pushed commits:** `cb662ce` (landing-page review round, details in §5 "Landing-page review fixes") and the Work page hero visual commit on top of it. Everything is pushed; only `public/assets/delhivery-logo.png` is left untracked on purpose.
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
- **Typography rule (current):** **Anek Devanagari** for headings/titles **only**; **Satoshi** for body and all smaller text. (See §4.)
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

- **Headings/titles:** `font-display` → Anek Devanagari (`--font-display: var(--font-anek), …`). Used only on headings (bold/semibold, large sizes).
- **Body + smaller text:** default `font-sans` → Satoshi (`--font-sans: var(--font-satoshi), var(--font-inter), …`).
- **Satoshi** is self-hosted via `next/font/local` in `layout.tsx`, weights **400 / 500 / 700**, files in `src/app/fonts/*.woff2`. Source OTFs came from `/Users/pankaj/Documents/Folio/Assets/Type/satoshi.zip`.
- **Removed:** the old `translate-y-[0.18–0.19em]` Anek baseline nudges on small UI labels (Nav, PillNav, TabChips) — Satoshi has symmetric metrics and sits centered without them.
- **Note / open question:** the Order Tracking section rail was set to *Anek regular* one turn, then to Satoshi the next (because "Anek only for headings"). It is currently **Satoshi**. If the user wants the rail to stay Anek as a deliberate exception, change `font-sans` → `font-display` on the rail `<a>` in `CaseNav.tsx:73`.

---

## 5. Order Tracking case study — structure

Route: `/work/order-tracking`. Page: `src/app/work/order-tracking/page.tsx`. Copy: `src/content/orderTracking.ts`.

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
- **Work page hero visual (committed):** `src/components/WorkHeroArt.tsx`, beside the headline from md (stacked under it on phones). It shows the headline's three words as a pile of real pieces: *shipped* = Order Tracking screen in a `Phone` with a blue glow, *sketched* = the colourful `beyond/artist/quick-sketch.jpg` as a photo print with pink tape, *played with* = the looping `ai` coins animation (`coins-animation.mp4`) in a yellow frame with blue tape. Colour round (user: "looks so black and white"): each word has its own colour in `VERB_INK` (blue #4354EE, pink #E5407A, orange #E27400). The handwritten (Caveat) labels use those colours on their own top layer (sized in `cqw`), and `MarkedHeadline` puts a matching highlighter mark behind each word in the h1. A soft pink/blue/yellow wash and a few marker doodles sit behind the pile. Hovering fans the pile out. Each piece is a button that switches to Product / Visual / Experiments and scrolls to the tabs (`#work-views`). Checked at 1440 and 375.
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
