/**
 * Case study copy for Delhivery Coins, told as one story: the problem, how we
 * checked it, what we changed, the coin, the app, and whether it worked.
 *
 * Sources: the screens and coin art come from the Figma case study frame
 * ("Delhivery Coins - Case study", Practice DS; 2x exports, coins at 3x); the
 * rules, order frequency and May 2026 figures come from the product brief; the
 * live figures come from the program dashboard.
 * How each figure was worked out, and what stays off the page, is in
 * private/coins-story-notes.md (git-ignored).
 */

const A = "/assets/work/coins";
const V = "/assets/video";

/** What a coin program pays, and what it asks for before paying out. */
export type CoinRules = { per100: number; minimum: number };

export const delhiveryCoins = {
  slug: "delhivery-coins",
  title: "Delhivery Coins",
  subtitle: "Loyalty that gets redeemed, not just earned.",
  meta: [
    { label: "Role", value: "Senior Product Designer" },
    { label: "Timeline", value: "May to June 2026" },
    { label: "Platforms", value: "Android, iOS and BD dashboard" },
    { label: "Design system", value: "Tarmac Design System" },
  ],

  /**
   * One shipper runs through the whole page, its charts and the film: a ₹300
   * trip every week, which is our average Local business shipper (4.39 orders a
   * month). The charts work everything out from these numbers.
   */
  rules: {
    fare: 300,
    /** Days a coin lasts, on both programs. */
    life: 30,
    rival: { per100: 2, minimum: 25 },
    ours: { per100: 3, minimum: 10 },
  },

  problem: {
    heading: "Our regulars were booking with a rival for its coins.",
    lede: "Small businesses book a bike or a truck with us every week. A rival app gave them coins on every booking. We gave them nothing for coming back.",
    /** Made with Remotion; source in prototypes/coins-explainer. */
    film: {
      title: "The story in one minute",
      wide: { src: `${V}/coins-explainer-wide.mp4`, poster: `${A}/explainer-wide.jpg` },
      tall: { src: `${V}/coins-explainer-tall.mp4`, poster: `${A}/explainer-tall.jpg` },
      /** The voice-over, word for word, for anyone who can't watch or hear it. */
      script: [
        "Every week, a small shop books a truck with us. ₹300 a trip.",
        "A rival app gave coins on every trip. We gave nothing. So our regulars began booking there.",
        "Should we copy its coins? First, we checked if they work.",
        "A ₹300 trip earns 6 coins. You need 25 to spend any. By its fifth booking, the shop holds 24. One coin short.",
        "Then the oldest coins expire. 24 again. And again.",
        "So we changed two numbers. 3 coins per ₹100, and only 10 to spend. Now the same shop can spend by its third booking.",
        "At checkout, one toggle turns coins into money off.",
        "Why a hexagon? We move boxes, and that's the outline of a box.",
        "So far, 1.1 million coins have been spent: 38% of all coins earned.",
        "Delhivery Coins. Loyalty that gets redeemed, not just earned.",
      ],
    },
    statement: {
      title: "Problem statement",
      text: "Frequent shippers had a reason to book with a rival, and no reason to stay with us.",
      then: "The obvious fix was to copy the rival's coins.",
      trips: [
        { app: "A rival app", coins: "+6 coins" },
        { app: "Delhivery", coins: null },
      ],
      fare: { label: "Trip fare", value: "₹300" },
      back: { label: "You get back", none: "Nothing" },
      caption: "The same trip, booked on two apps.",
    },
  },

  research: {
    heading: "Before copying its coins, we checked if they work.",
    rival: {
      title: "We studied the rival's program",
      rules: [
        { value: "2", body: "coins per ₹100" },
        { value: "25", body: "coins needed to spend" },
        { value: "30", body: "days until they expire" },
      ],
      account: {
        title: "One real account",
        earned: 28,
        body: "28 coins earned over several months. ₹0 spent. Every one expired.",
      },
      verdict: "The promise wins bookings. The payout rarely comes.",
    },
    average: {
      title: "What that means for our average shipper",
      body: "One ₹300 booking a week earns 6 coins. They last 30 days, so every new batch pushes out the oldest.",
      chart: "Coins in hand at each booking",
      callout: "1 coin short, every time",
      keys: { held: "Coins in hand", gone: "Expired since the last booking", needed: "Needed to spend" },
      verdict: "Book every week, and you still never get to spend.",
      note: "Our average business shipper books 4.39 Local orders a month, at about ₹300 each.",
    },
    frequency: {
      title: "We checked who books often enough",
      body: "Coins only work if the next booking comes before they expire.",
      start: "Coins earned",
      end: "Coins expire",
      /** Days between two bookings: 30 divided by orders a month. */
      services: [
        { name: "Local", every: 30 / 4.39, pace: "Books every 7 days" },
        { name: "Part-truck", every: 30 / 1.25, pace: "Every 24 days" },
        { name: "National courier", every: 30 / 0.67, pace: "Every 45 days" },
      ],
      verdict: "Local gets four chances to spend. So coins are for Local only.",
      note: "Orders a month: 4.39 on average for Local, about 1.25 for part-truck, and 0.67 at the median for courier.",
    },
    reframe: {
      from: "How do we match the rival's coins?",
      lead: "How might we",
      to: "reward frequent shippers with coins they actually get to spend?",
    },
  },

  approach: {
    heading: "We changed two numbers.",
    lede: "A coin is still worth ₹1 and still lasts 30 days. Shippers earn a little more on each booking, and need far fewer coins to start spending.",
    changes: [
      { label: "Coins earned per ₹100", from: 2, to: 3 },
      { label: "Coins needed to spend", from: 25, to: 10 },
    ],
    compare: {
      title: "The same shipper, on both sets of rules",
      paceLabel: "Books a ₹300 trip",
      paces: [
        { label: "Twice a week", days: 3.5 },
        { label: "Every week", days: 7 },
        { label: "Every two weeks", days: 14 },
      ],
      rival: "The rival's rules",
      ours: "Our rules",
      keys: { short: "Not enough yet", enough: "Enough to spend", gone: "Expired" },
      note: "Coins in hand at each booking, if none are spent along the way.",
    },
    /** May 2026 orders, run through both sets of rules. */
    model: {
      title: "Then we tried both on 18,991 real shippers",
      label: "Could spend their coins by the end of the month",
      rows: [
        { name: "The rival's rules", value: 50.5 },
        { name: "Our rules", value: 83.1 },
      ],
      note: "Modelled on May 2026 orders from the shippers who'd qualify, before any coins are spent.",
    },
    entry: {
      title: "Coins are for repeat shippers",
      body: "4 orders and ₹1,000 within 30 days. After that, coins stay on for good.",
      /** Shown from its lower half, where the unlock card sits. */
      screen: { src: `${A}/screens/exp-unlock.png`, alt: "The Home screen, with a one-time card: You've unlocked Delhivery Coins" },
    },
  },

  coin: {
    /** Two sentences, so the line breaks between them. */
    heading: ["Why a hexagon?", "It's the outline of a box."],
    lede: "Delhivery moves boxes. Look at one from its corner and the silhouette is a hexagon, so that became the coin.",
    origin: { box: "A box", outline: "Its outline", coin: "The coin" },
    /** The real sketchbook, where the box first turned into the coin. */
    sketches: {
      title: "It started in my notebook",
      items: [
        { src: `${A}/sketch-1.png`, w: 1176, h: 880, alt: "Notebook page of shape sketches: hexagons, a cube drawn from its corner and a teardrop D" },
        { src: `${A}/sketch-2.png`, w: 1176, h: 880, alt: "Notebook spread: a small taped box with an arrow to a hexagon coin with a D, beside a wireframe of the coins page" },
      ],
    },
    build: {
      title: "Then built up, layer by layer",
      steps: [
        { src: `${A}/coin-step-1-shape.png`, label: "1. Shape" },
        { src: `${A}/coin-step-2-rim.png`, label: "2. Rim" },
        { src: `${A}/coin-step-3-depth.png`, label: "3. Depth" },
        { src: `${A}/coin-step-4-face.png`, label: "4. Face" },
        { src: `${A}/coin-step-5-facets.png`, label: "5. Facets" },
        { src: `${A}/coin-step-6-mark.png`, label: "6. Mark" },
      ],
    },
    /** The same clip as "Delhivery Coins Animation" under Experiments. */
    motion: {
      video: `${V}/coins-animation.mp4`,
      poster: "/assets/ai/posters/coins-animation.jpg",
      alt: "The finished gold coin spins, tilts and settles above the Delhivery Coins logo",
      title: "In motion",
      body: "The finished coin spins, then settles into the logo",
    },
    finals: [
      { src: `${A}/coin-active.png`, title: "Active", body: "Coins you can spend" },
      { src: `${A}/coin-disabled.png`, title: "Disabled", body: "Expired or unavailable" },
    ],
  },

  app: {
    heading: "Easy to earn. Easier to spend.",
    lede: "Better rules only help if shippers can see them. I designed the screens around three questions: what will I earn, what can I spend, and what's about to expire?",
    landing: {
      title: "What you'll earn",
      body: "Early directions went dark and dense. The final page is light, works the earn rate through with an example, and asks for one thing: a booking.",
      explorations: [
        { src: `${A}/screens/explore-1.png`, label: "Exploration 1" },
        { src: `${A}/screens/explore-2.png`, label: "Exploration 2" },
        { src: `${A}/screens/explore-3.png`, label: "Exploration 3" },
        { src: `${A}/screens/explore-4.png`, label: "Exploration 4" },
      ],
      final: { src: `${A}/screens/landing-final.png`, label: "Final" },
    },
    checkout: {
      title: "What you can spend",
      body: "The coin card sits inside the booking review: one toggle, with the saving in rupees. It starts off, and it's never switched on for you. It took three rounds to get there.",
      rounds: [
        { phone: `${A}/checkout-iter-1.png`, card: `${A}/card-iter-1.png`, title: "Iteration 1", when: "June 15 to 22" },
        { phone: `${A}/checkout-iter-2.png`, card: `${A}/card-iter-2.png`, title: "Iteration 2", when: "From June 23" },
        { phone: `${A}/checkout-final.png`, card: `${A}/card-final.png`, title: "Final", when: "Shipped on Tarmac, June 29" },
      ],
      states: {
        title: "Every balance gets a clear answer",
        items: [
          { src: `${A}/state-no-coins.png`, h: 476, title: "No coins yet", body: "The toggle stays disabled; the card shows what this order will earn." },
          { src: `${A}/state-under-10.png`, h: 476, title: "Under 10 coins", body: "Progress, not a dead end: exactly how many more coins you need." },
          { src: `${A}/state-ready.png`, h: 476, title: "Ready to use", body: "One toggle, off by default, with the saving shown in rupees." },
          { src: `${A}/state-expiring.png`, h: 544, title: "Expiring tonight", body: "A nudge only when coins are about to lapse." },
        ],
      },
    },
    expiry: {
      title: "What's about to expire",
      body: "The coins tab keeps the balance, the history and the next expiry in one place. On the last morning, a reminder opens the booking screen instead of the coins page, because booking is where coins get spent.",
      /** The reminder's wording and timing, from the brief. */
      reminder: { app: "Delhivery", time: "8:00 AM", text: "20 coins (₹20) expiring today - book a Local order to use them." },
      screens: [
        { src: `${A}/screens/exp-track.png`, title: "Track", body: "Balance, totals, what's expiring" },
        { src: `${A}/screens/exp-review.png`, title: "Review", body: "Every coin earned, spent or expired" },
      ],
    },
  },

  /**
   * Live figures from the program dashboard. City figures are kept out of the
   * repo, in private/coins-city-share-of-wallet.md; that file says how to add them.
   */
  proof: {
    heading: "Did it solve the problem?",
    lede: "Mostly, yes. Coins had to get spent, and they do. Regulars needed a reason to stay, and the early signs are strong.",
    spent: {
      title: "Coins get spent",
      /** 1,097,242 redeemed of 2,871,555 earned, by 49,524 enrolled. */
      percent: 38,
      label: "of all coins earned have been spent",
      body: "1.1M of 2.87M coins so far, across 49.5K enrolled customers. The rival account we studied had spent none.",
    },
    wallet: {
      title: "Shippers with coins choose us more",
      body: "Share of wallet is how much of a shipper's local shipping comes to Delhivery. With coins active it's 15.1%; without, it's 2.7%.",
      chart: {
        total: { active: 15.08, inactive: 2.66 },
        totalLabel: "All cities combined",
        statLabel: "higher share of wallet when coins are active",
        vehiclesLabel: "By vehicle",
        vehicles: [
          { name: "Light trucks", active: 18.51, inactive: 3.31 },
          { name: "Two-wheelers", active: 10.6, inactive: 2.19 },
        ],
        keys: { active: "Coins active", inactive: "Not active" },
        note: "This compares two groups, it isn't a controlled test.",
      },
    },
    open: [
      {
        title: "What it doesn't prove yet",
        body: "Shippers who book often are also more likely to have coins, so part of that gap may have been there before. To settle it, I'd compare shippers who just made the entry bar with those who just missed it.",
      },
      {
        title: "What we're still measuring",
        body: "First redemption within 30 days of enrolment, the share of coins that expire unused, and how many enrolled shippers keep booking.",
      },
      {
        title: "What's still open",
        body: "How much of a bill coins can cover. The cap sits between 5% and 10% of an order, and I'd settle it with live data before scaling.",
      },
    ],
  },

  reflection: {
    title: "Reflection",
    text: "The best loyalty UI turned out to be mostly arithmetic: a toggle that starts off, a count of coins still to go, and a date on every coin.",
  },
} as const;
