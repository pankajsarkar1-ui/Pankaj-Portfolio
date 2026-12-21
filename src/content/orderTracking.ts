/**
 * Case study copy for the Order Tracking project, shaped for the page's visual
 * formats: short lines, structured data for the diagrams, quotes verbatim.
 * Every figure here comes from the project itself. Where the story needs a
 * number the user hasn't supplied yet, the content says `null` and the page
 * draws a dashed placeholder, so nothing invented reads as data.
 * The problem's escalation thread and knowledge gap are drawn from real
 * customer escalations, paraphrased and stripped of anything identifying.
 * Copy marked DRAFT was written to shape the story; the user confirms it.
 */

export const orderTracking = {
  slug: "order-tracking",
  title: "Unified Order Tracking System",
  subtitle:
    "Delhivery moves 3M+ shipments a day, and ~300K people track them on the app. Tracking told them where their parcel had been. I redesigned it to tell them when it will arrive, and why, whenever that changes.",
  meta: [
    { label: "Role", value: "Lead Product Designer" },
    { label: "Scale", value: "3M+ shipments · ~300K users a day" },
    { label: "Platforms", value: "Android · iOS · Web" },
    { label: "Duration", value: "3 months" },
  ],

  problem: {
    heading: "3M+ shipments a day. One question.",
    lede: "If you've ordered from Amazon, Flipkart, Myntra or Meesho, Delhivery has probably carried a parcel to your door. The order belongs to the brand. The wait belongs to us.",
    question: "Where is my package?",
    moment: {
      line: "A festive gift, 50 km from home, sitting still for days.",
      status: "In transit",
      detail: "Last scanned in Mumbai · Monday",
    },
    thread: {
      tally: "Five messages. Zero answers.",
      body: "The tracking page said “In transit” and nothing more. Support could only say the same.",
      caption: "Paraphrased from real escalations.",
      messages: [
        { from: "customer", day: "Day 1", text: "Where is my package? It's been in transit since Monday." },
        { from: "support", day: "Day 1", text: "Your shipment is in transit and will be delivered soon." },
        { from: "customer", day: "Day 2", text: "Same status as yesterday. Last scanned in Mumbai." },
        { from: "support", day: "Day 2", text: "There's been an uncontrollable delay. We regret the inconvenience." },
        { from: "customer", day: "Day 3", text: "That tells me nothing. When will it actually arrive?" },
      ],
      outcome: "Escalated",
    },
    gap: {
      title: "We knew more than we said",
      caption: "Tracking was built on the last scan, so it only ever reported the past. What would happen next was already in our systems, but it never reached the screen.",
      saw: "What the customer saw",
      knew: "What our systems knew",
      rows: [
        {
          saw: "In transit, with an uncontrollable delay",
          knew: "The truck was 130 km from Bangalore. Delivery was likely the next day.",
        },
        {
          saw: "Last scanned at Vadodara. Delivery by 27 Oct.",
          knew: "Expected in Goa by 25 Oct, two days before the date we showed.",
        },
        {
          saw: "A route from Delhi to Vadodara",
          knew: "A Vadodara to Goa parcel. Delhi was only where the order was manifested.",
        },
      ],
    },
    /** Why the page went quiet, in three causes; each one heads its evidence. */
    causes: {
      title: "Three root causes",
      gap: "It only looked backwards",
      drift: "Its promise kept moving",
      platforms: "Every surface told a different story",
    },
    platforms: {
      title: "One parcel, three stories",
      caption: "The same delivered parcel - on delhivery.com, direct.delhivery.com and the app.",
    },
    drift: {
      title: "A date that keeps moving",
      caption: "Worse than a late one - especially on a high-value parcel.",
      /** Day indices on a 5 → 10 Jun axis; `promise` is null once it slips past. */
      axis: ["5 Jun", "6 Jun", "7 Jun", "8 Jun", "9 Jun", "10 Jun"],
      rows: [
        { today: 0, promise: 2, note: "Arriving in 2 days" },
        { today: 1, promise: 5, note: "Arriving in 4 days" },
        { today: 2, promise: null, note: "Anxiety" },
      ],
    },
    statement: {
      label: "Problem statement",
      heading: "Customers couldn't tell when their parcel would arrive, or why it was late. So they asked us.",
      body: "Tracking reported where a parcel had been, never what would happen next. Every silence became a follow-up, and “Where is my package?” became our biggest source of tickets.",
      hmwLabel: "The design question",
      hmw: "How might we make tracking answer “when” with confidence, even when the journey goes wrong?",
      /** What tracking showed in the problem moment: the two answers it left blank. */
      screen: {
        status: "In transit",
        detail: "Last scanned in Mumbai · Monday",
        blanks: [
          { label: "Arriving", ask: "When?" },
          { label: "Reason for delay", ask: "Why?" },
        ],
        caption: "What tracking showed. The two things customers needed were blank.",
      },
      whoLabel: "One silence, three people",
      who: [
        { title: "The customer", body: "Refreshing the same status, with no idea what comes next.", then: "asks support" },
        { title: "The support agent", body: "Reading raw scans, sending stock replies.", then: "can't answer" },
        { title: "The brand", body: "Taking the blame for a wait it can't see.", then: null },
      ],
    },
  },

  goals: {
    heading: "Fewer tickets. More trust.",
    business: {
      label: "Business",
      title: "Cut the ticket count",
      body: "Most tickets ask one thing: where is my package, and when will it arrive?",
    },
    human: {
      label: "Experience",
      title: "Earn trust through clarity",
      body: "It's never just a package. It's a hope, a pride, a long-awaited watch. Share every detail, and earn that trust.",
      things: ["a hope", "a pride", "a long-awaited watch", "a book"],
    },
    /** What success means, defined before the design. Values come in Impact. */
    metrics: {
      title: "How we'd know it worked",
      items: [
        {
          kind: "Primary",
          name: "Tickets created per shipment",
          why: "The business goal: fewer people having to ask where their parcel is.",
        },
        {
          kind: "Experience",
          name: "Tracking-page revisits per order",
          why: "Anxiety shows up as refreshing. Fewer revisits means the answer landed the first time.",
        },
        {
          kind: "Guardrail",
          name: "Delivery-date accuracy",
          why: "Never promise a date operations can't keep. A confident wrong date is worse than none.",
        },
      ],
    },
  },

  research: {
    heading: "I went where tracking breaks.",
    intro: "Three steps: I questioned the brief, then talked to customer care, where failures land, and to the users waiting on a parcel.",
    /** The three steps at a glance, in the order they're told below; every figure is from the project. */
    plan: [
      { step: "01", title: "Questioning the brief", detail: "Do we even need a new tracking system?" },
      { step: "02", title: "Talking to customer care", detail: "5 failure modes mapped from their tickets" },
      { step: "03", title: "Talking to users", detail: "7 customer interviews" },
    ],
    alterEgo: {
      title: "Questioning the brief",
      dialogue: [
        {
          q: "Do we even need a new tracking system? Can't we just handle tickets better?",
          a: "I don't want users reaching the ticket page at all. Trust has to be won on the tracking page itself.",
        },
        {
          q: "Why can't the current design earn that trust?",
          a: "It looks fine when everything goes right. The moment there's a delay it gives you nothing - and web and app don't even match.",
        },
      ],
      verdict: "A system-level revamp is needed.",
    },
    support: {
      title: "Talking to customer care",
      body: "When a delivery goes wrong, people call customer care. I went through their tickets with the team to see why people call. Five reasons kept coming up:",
      /** In plain words; "Where is my package?" matches the problem question and is marked as the most asked. */
      tickets: [
        { text: "Where is my package?", icon: "pin" },
        { text: "My order is late", icon: "delay" },
        { text: "It's taking longer than promised", icon: "route" },
        { text: "The delivery partner posted a false update", icon: "cross" },
        { text: "My package arrived damaged", icon: "parcel" },
      ],
      mostAsked: "Most asked",
      verdict: "Tracking has to work when things go right, and explain itself when they go wrong.",
    },
    customers: {
      title: "Talking to users",
      /** Seven conversations; the first five had nothing to report. */
      total: 7,
      quiet: 5,
      key: { quiet: "Said they had no problem", spoke: "Told me what bothers them" },
      quietQuote: { text: "I don't have any problem.", aside: "What?" },
      quotes: [
        {
          who: "Customer 6",
          icon: "delay",
          text: "The FE says he'll reach in 2–3 hours. I wait, and I can't plan anything for those 2–3 hours.",
        },
        {
          who: "Customer 7",
          icon: "phone",
          text: "For a high-value order I check the app constantly, but I see the same information all day.",
        },
      ],
      verdict: "Reduce anxiety. Earn trust through clarity.",
    },
  },

  /** Research, distilled: each insight becomes the principle the design answers. */
  insights: {
    heading: "Four insights, four principles",
    intro: "Everything we heard came down to four truths. Each one became a rule the design had to follow.",
    items: [
      {
        id: 1,
        insight: "People don't want more updates.",
        evidence: "Customers 6 and 7: waiting out a 2–3 hour window, checking the app all day and seeing the same thing.",
        principle: "Lead with the promise",
      },
      {
        id: 2,
        insight: "Delays don't create tickets. Silence does.",
        evidence: "Delays, fake remarks, longer TATs: every top failure mode reached support because the page never explained it.",
        principle: "Explain every delay, in place",
      },
      {
        id: 3,
        insight: "Our systems already knew what came next. The screen never showed it.",
        evidence: "Line-haul data had the next hub and a likely date. Tracking only showed the last scan.",
        principle: "Show what's next, not just what's done",
      },
      {
        id: 4,
        insight: "Three surfaces telling three stories breaks trust.",
        evidence: "The same delivered parcel looked different on the app, delhivery.com and direct.delhivery.com.",
        principle: "One system on every surface",
      },
    ],
  },

  turn: {
    heading: "The map nobody wanted",
    /** DRAFT: the three versions, as the user confirms them. */
    directions: {
      title: "Three directions",
      body: "I explored three ways to put the answer at the top of the page: plain words, a brand banner, and the journey on a map.",
      items: [
        {
          name: "A · Date and reason",
          body: "The delivery date up top, and a plain line when it slips. Same page, clearer words.",
          pro: "Ships in weeks, answers when",
          con: "Still silent on where, and on why",
          shot: "/assets/work/tracking/screens/ideation-a.webp" as string | null,
        },
        {
          name: "B · Banner first",
          body: "A brand banner over the date card, using the top of the screen for what's coming.",
          pro: "Room for the brand and its news",
          con: "Pushes the answer down the screen",
          shot: "/assets/work/tracking/screens/ideation-b.webp" as string | null,
        },
        {
          name: "C · Map and journey",
          body: "The route on a map, with the delay pinned where it happens and the date beneath it.",
          pro: "Answers when, why and where",
          con: "The most effort, and new map infrastructure",
          shot: "/assets/work/tracking/screens/ideation-c.webp" as string | null,
        },
      ],
    },
    benchmarks: [
      { label: "Couriers", names: ["DHL", "Bluedart", "India Post"] },
      { label: "Consumer apps", names: ["Swiggy", "Zomato", "Amazon", "Flipkart"] },
    ],
    beats: [
      {
        title: "The pattern",
        body: "In quick commerce, the map is a pillar of trust. You always know where your order is.",
        tone: "plain",
      },
      {
        title: "The question",
        body: "Could a courier app carry a map - for the whole journey, not just the last mile?",
        tone: "plain",
      },
      {
        title: "Instant rejection",
        body: "Not feasible. Too much effort for the return. Three versions proposed; the map turned down.",
        tone: "rejected",
      },
      {
        title: "A month later",
        body: "I was asked to build the entire flow with a map view.",
        tone: "twist",
      },
    ],
  },

  execution: {
    figure: "7",
    unit: "days in Goa",
    body: "Before designing anything, my manager and I spent a week at our Goa head office. I sat with customer support to hear why people ask, talked to operations and the other stakeholders about what we really know about a parcel, and designed there, with them in the room.",
    scene: "A week on site in Goa",
    image: {
      src: "/assets/work/tracking/goa-team.webp",
      alt: "Four of us in a meeting room by the sea: one sketching ideas on a whiteboard, three at a table with laptops",
    },
    who: ["Customer support", "Operations", "Stakeholders", "Designed on site"],
  },

  anatomy: {
    heading: "Built from four parts",
    intro: "Direction C, built as a component system. Four parts, each answering one question, each with a state for every way a delivery goes.",
    /** Principle ids each part answers, from `insights.items`. */
    answers: { map: [3, 2], card: [1], timeline: [2, 3], instructions: [] },
    parts: [
      {
        id: "map",
        title: "The map",
        question: "Where is it?",
        body: "Two zoom levels, chosen by how close the parcel is. A delay sits on the map where it happens.",
        points: [
          { title: "Macro view", body: "Straight lines between hubs. No polylines, less noise." },
          { title: "Micro view", body: "Out for delivery: the real street map and the executive's live location." },
          { title: "Delay, on the map", body: "The cause, pinned to the hub it happened at." },
        ],
        states: [
          { src: "/assets/work/tracking/parts/map-macro.webp", w: 360, h: 573, label: "Macro · on the way" },
          { src: "/assets/work/tracking/parts/map-micro.webp", w: 360, h: 573, label: "Micro · out for delivery" },
          { src: "/assets/work/tracking/parts/map-delay.webp", w: 360, h: 573, label: "Delay · pinned in place" },
        ],
        extra: {
          title: "When the journey breaks, the header says what and where",
          states: [
            { src: "/assets/work/tracking/parts/alert-rain.webp", w: 360, h: 155, label: "Weather" },
            { src: "/assets/work/tracking/parts/alert-ops.webp", w: 360, h: 155, label: "Operations" },
            { src: "/assets/work/tracking/parts/alert-transit.webp", w: 360, h: 155, label: "Transit" },
          ],
        },
      },
      {
        id: "card",
        title: "The tracking card",
        question: "When will it arrive?",
        body: "The answer in one scan: the date in bold, days left beside it. It changes shape with the journey.",
        points: [
          { title: "Pickup date first", body: "A slow handover by the shipper shouldn't read as our delay." },
          { title: "A range when it slips", body: "An honest window, with a way to call us right on the card." },
          { title: "Who and what", body: "Consignee and contents, and an AWB that copies on a long press." },
        ],
        states: [
          { src: "/assets/work/tracking/parts/card-pickup.webp", w: 328, h: 209, label: "Before pickup" },
          { src: "/assets/work/tracking/parts/card-onway.webp", w: 328, h: 245, label: "On the way" },
          { src: "/assets/work/tracking/parts/card-delay.webp", w: 328, h: 249, label: "Delayed" },
          { src: "/assets/work/tracking/parts/card-delivered.webp", w: 328, h: 213, label: "Delivered" },
        ],
        extra: null,
      },
      {
        id: "timeline",
        title: "The timeline",
        question: "What happens next?",
        body: "The whole story in seconds: what's done, where it is now, and the next stop with the distance left.",
        points: [
          { title: "The bar is alive", body: "It fills as the parcel moves, and turns amber exactly where it ran late." },
          { title: "Only what still matters", body: "Past scans fold away. The next stop and its time stay in view." },
          { title: "The reason, in place", body: "A delay explains itself on the step it happened, with the new window." },
        ],
        states: [
          { src: "/assets/work/tracking/parts/tl-pickup.webp", w: 360, h: 308, label: "Out for pickup" },
          { src: "/assets/work/tracking/parts/tl-onway.webp", w: 360, h: 418, label: "On the way" },
          { src: "/assets/work/tracking/parts/tl-ofd-delay.webp", w: 360, h: 280, label: "Delivery delayed" },
          { src: "/assets/work/tracking/parts/tl-delivered.webp", w: 360, h: 224, label: "Delivered" },
        ],
        extra: null,
      },
      {
        id: "instructions",
        title: "Delivery instructions",
        question: "Can they find my door?",
        body: "A door photo and a voice note, added from tracking, so the executive finds you first time.",
        points: [
          { title: "Asked at the right time", body: "Once it's out for delivery, a chip on the timeline points here." },
          { title: "A photo of the door", body: "Door or main entrance, from the camera or gallery." },
          { title: "Directions by voice", body: "Up to 30 seconds on landmarks or gate rules." },
        ],
        states: [
          { src: "/assets/work/tracking/parts/di-card-empty.webp", w: 360, h: 152, label: "Nothing added" },
          { src: "/assets/work/tracking/parts/di-card-photos.webp", w: 360, h: 178, label: "Photos added" },
          { src: "/assets/work/tracking/parts/di-card-voice.webp", w: 360, h: 178, label: "Photos and voice" },
        ],
        extra: null,
      },
    ],
  },



  /** The same order at the same stage, on the old screen (Figma: C2C - Direct - Final Designs) and the new one. */
  beforeAfter: {
    title: "Before and after",
    body: "The same order, waiting for pickup, on the old screen and the new one.",
    sides: [
      {
        label: "Before",
        src: "/assets/work/tracking/screens/before.webp",
        h: 1556,
        alt: "The old order screen: a date, a status list and a help ticket",
        points: ["A date and a status, nothing else", "No map, so no way to see where the parcel is", "Help means opening a ticket"],
      },
      {
        label: "After",
        src: "/assets/work/tracking/screens/after.webp",
        h: 1571,
        alt: "The new order screen: the route on a map, the pickup date in a card, and a timeline",
        points: ["The route on a map, with hubs and expected dates", "The date up front, in its own card", "Every step with a time, and what happens next"],
      },
    ],
  },

  /** From the user's Figma Make prototype write-up (shipment-tracking-prototype.md). */
  prototype: {
    title: "The prototype",
    body: "A working React app, built in Figma Make. Pick a state, then use it like the real thing: drag the sheet, expand the map, record voice directions.",
    /**
     * The Figma Make app, built into public/ and served by this site (source in
     * prototypes/order-tracking; rebuild with `npm run build` there).
     */
    src: "/prototypes/order-tracking/index.html",
    /** The app's 12 journey states, in its own order (index = state), with what to look at in each. */
    states: [
      { group: "Happy flow", label: "Order placed", note: "The full route, with hubs and expected dates." },
      { group: "Happy flow", label: "Out for pickup", note: "The executive's live position and ETA, with Call Executive." },
      { group: "Happy flow", label: "In transit", note: "The truck between hubs: 28 Oct, 2 days left." },
      { group: "Happy flow", label: "At nearby facility", note: "Close to home, out for delivery soon." },
      { group: "Happy flow", label: "Out for delivery", note: "Arriving today, the executive on the route." },
      { group: "Happy flow", label: "Delivered", note: "Two days early, in a green card." },
      { group: "Delays", label: "Pickup delayed · rain", note: "A rain banner, and pickup moves to 25 – 26 Oct." },
      { group: "Delays", label: "Transit delayed · rain", note: "An amber badge on the truck: 30 Oct – 1 Nov." },
      { group: "Delays", label: "Delivery delayed · rain", note: "A missed attempt, rebooked for tomorrow, 2 – 5 PM." },
      { group: "Delays", label: "Operation issue", note: "An orange banner and an “Operation Error” callout." },
      { group: "Delays", label: "Network congestion", note: "A transit delay; the progress bar turns amber." },
      { group: "Edge cases", label: "Weight mismatch", note: "On hold at Nanded: 15.1 kg weighed against 5 kg declared, released with Pay ₹105." },
    ],
  },

  /** The same system on the web: delhivery.com/tracking on desktop and mobile web. */
  web: {
    heading: "One system, every screen",
    body: "The same map, card and timeline run on the desktop site and on mobile web, so customers get the same answer wherever they track.",
    desktop: {
      src: "/assets/work/tracking/web-desktop.webp",
      w: 1600,
      h: 1363,
      alt: "Tracking on delhivery.com in a desktop browser: the map with the route, the expected pickup date card and the timeline, beside a promo banner",
      label: "Desktop web",
    },
    mobile: {
      src: "/assets/work/tracking/web-mobile.webp",
      w: 360,
      h: 904,
      alt: "The same tracking page on mobile web: the map, the expected pickup date card and the Tracking and Order Details tabs",
      label: "Mobile web",
    },
  },

  /** User testing happened after design; its findings can't be published, only discussed. */
  testing: {
    label: "User testing",
    heading: "Tested with users before launch",
    body: "We tested the design with users before release. The findings are confidential, so they aren't shared here, but I'm happy to walk you through them in conversation.",
  },

  /** Outcome figures from the user's post-launch report (Delhivery, released 4 Feb). */
  impact: {
    question: "Where is my package?",
    lead: "The question that drove most of our support volume",
    answer: "now answers itself on the page.",
    stat: "~40%",
    statLabel: "fewer “where is my order?” tickets",
    /** WISMO tickets: per day and in the month. April covers 1–19 Apr only. */
    tickets: [
      { month: "Dec", perDay: 4351, total: 134894, after: false },
      { month: "Jan", perDay: 3287, total: 101927, after: false },
      { month: "Feb", perDay: 1997, total: 55941, after: true, note: "released 4 Feb" },
      { month: "Mar", perDay: 2104, total: 63133, after: true },
      { month: "Apr", perDay: 2507, total: 47635, after: true, note: "1–19 Apr" },
    ],
    launch: "Launch · 4 Feb",
    caption: "Tickets a day. Even as volume came back in March and April, it stayed 42% below the December peak.",
    secondary: [
      { value: "90%", label: "lower map-provider costs", unit: "Delhivery Maps · ~$108K saved a year" },
      { value: "~300K", label: "people track on the app every day", unit: "across 3M+ shipments a day" },
    ],
  },

  /** DRAFT: the user's reflections, to confirm in their own words. */
  learnings: {
    heading: "What I'd carry forward",
    items: [
      {
        title: "Design the broken path first",
        body: "The happy flow was never the hard part. Starting from support's failure modes gave us the states that actually earned trust.",
      },
      {
        title: "A no is often a not yet",
        body: "The map was turned down, then asked for a month later. Keeping the explorations alive meant we could move the moment priorities changed.",
      },
      {
        title: "Measure anxiety, not just tickets",
        body: "Tickets told us when trust broke. Next time I'd track revisits and time on page from day one, to see it breaking sooner.",
      },
    ],
    next: "Next: alerts that reach the customer before they think to check, and a confidence signal on every delivery date.",
  },
} as const;
