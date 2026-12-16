/**
 * The Selected Work section is three full-width banner cards (1000×437 in the
 * Figma frame). Geometry is kept in Figma pixels; BannerCard converts it to
 * percentages so a card scales as one piece at any width.
 */
export type BannerLayer = {
  src: string;
  /** Position/size relative to the 1000×437 card (Figma px). */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Baked-in rotation applied via CSS (deg). Stripes are upright PNGs rotated 30°. */
  rotate?: number;
  /** transform-origin x/y in % (defaults 0,0) — pivots rotation at the frame's corner. */
  originX?: number;
  originY?: number;
  /**
   * Hover translation in cqw units. For a rotated layer it is applied in the
   * rotated frame (translateY runs along the stripe's own axis).
   */
  move?: { x: number; y: number };
};

export type Project = {
  id: string;
  /** Title with explicit line breaks (rendered pre-line). */
  title: string;
  subtitle: string;
  readLabel: string;
  href: string;
  /** Natural card size in the Figma frame. */
  design: { w: number; h: number };
  theme: {
    /** Solid banner background. */
    bg: string;
    /** Optional override used only on the portrait (mobile) card. */
    bgMobile?: string;
    title: string;
  };
  layers: BannerLayer[];
  /**
   * Below `sm` the banner turns portrait: the artwork moves into a box at the
   * top and the copy stacks under it. Rather than a second set of layers, the
   * box is a window onto this same stage — a rect in Figma px that the card
   * scales up to fill the box. Its proportions also set the box's, so each
   * card's art keeps its own shape instead of being squeezed into one.
   */
  mobileCrop: { x: number; y: number; w: number; h: number };
  /** Plays over the illustration on hover. Box is in Figma px, like the layers. */
  animation?: {
    kind: "tracking" | "coins" | "levels";
    box: { x: number; y: number; w: number; h: number };
    hides: string[];
    /**
     * A single card lifted out of the stripe on hover, sitting exactly over its
     * baked position (render bounds, Figma px), that comes forward before the
     * live animation reveals — bridging the static → animated handoff.
     */
    lift?: { src: string; x: number; y: number; w: number; h: number };
  };
};

export const projects: Project[] = [
  {
    id: "order-tracking",
    title: "Unified Order\nTracking System",
    subtitle: "Redesigned tracking for ~300K daily users across 3M+ shipments a day. Won Delhivery's Bar Raiser award.",
    readLabel: "Read case study · 4 min →",
    href: "/work/order-tracking",
    design: { w: 1000, h: 437 },
    theme: {
      bg: "#4354EE",
      bgMobile: "#3D5375",
      title: "#96FF9A",
    },
    // Two upright card stripes exported from Figma (transparent gaps), rotated
    // 30° in CSS and placed so their top-left maps to the Figma instance origin.
    // On hover they slide along their own axis — S1 (left) up, s2 (right) down.
    // s2 renders first (behind); S1 paints on top, matching Figma z-order.
    // S1's PNG has a 60px left margin, offset via originX so it pivots correctly.
    layers: [
      { src: "/assets/work/stripe-s2.png", x: 1451.95, y: -724, w: 263, h: 1454, rotate: 30, move: { x: 0, y: 34 } },
      { src: "/assets/work/stripe-s1.png", x: 752.17, y: -145, w: 350.67, h: 1477.9, rotate: 30, originX: 12.5, move: { x: 0, y: -34 } },
    ],
    // A window on the stripes where they read as a run of screens.
    mobileCrop: { x: 622, y: 44, w: 360, h: 272 },
    // Timeline card lift/reveal is turned off for now. To re-enable, restore an
    // `animation: { kind: "tracking", box, hides, lift }` block (lift asset:
    // /assets/work/track-card-lift.png) and swap the stripes back to the baked
    // banner-track-cards*.png so the card sits over its rest position.
  },
  {
    id: "delhivery-coins",
    title: "Delhivery\nCoins",
    subtitle: "A loyalty programme built so coins get redeemed, not just earned.",
    readLabel: "Read case study · 3 min →",
    href: "/work/delhivery-coins",
    design: { w: 1000, h: 438 },
    theme: {
      bg: "#FF6C6C",
      title: "#FFF375",
    },
    // Coins has no baked static — CoinCardAnimation renders continuously (still
    // frame at rest, pointer parallax on hover), so there is no swap to smooth.
    layers: [],
    // The balance card fills the box, so the crop is the animation box itself.
    mobileCrop: { x: 452, y: 86, w: 480, h: 288 },
    animation: {
      kind: "coins",
      // Card size; the component draws the front coin (hidden on hover) + rear coin.
      box: { x: 452, y: 86, w: 480, h: 288 },
      hides: [],
    },
  },
  {
    id: "refer-and-earn",
    title: "Refer & Earn",
    subtitle: "Gamified referrals that bring in 6,000+ new users every month.",
    readLabel: "Read case study · 4 min →",
    href: "/work/refer-and-earn",
    design: { w: 1000, h: 438 },
    theme: {
      bg: "#7220BF",
      title: "#FF7779",
    },
    layers: [],
    // The level card draws taller than its declared box (its own stage is
    // 420x440 and it scales on width), so the crop follows the ink, not the box.
    mobileCrop: { x: 560, y: 62, w: 340, h: 364 },
    animation: {
      kind: "levels",
      box: { x: 560, y: 70, w: 340, h: 314 },
      hides: [],
    },
  },
];

/**
 * The rest of the app, under the three banners: three pieces of work without
 * a case study yet, each led by its result. Figures are Pankaj's own.
 */
export type AppHighlight = {
  id: string;
  stat: string;
  statLabel: string;
  title: string;
  body: string;
  /** The tile's colour: its number, a faint wash behind it, and its tag. */
  tone: string;
};

export const appHighlights: AppHighlight[] = [
  {
    id: "delhivery-local",
    stat: "₹60 Cr",
    statLabel: "ARR today",
    title: "Delhivery Local",
    tone: "#4354EE",
    body: "Intracity courier, designed from zero through field research, then multi-stop deliveries.",
  },
  {
    id: "courier-booking",
    stat: "50%",
    statLabel: "adoption",
    title: "Courier booking",
    tone: "#0B8A5F",
    body: "The courier booking experience, revamped end to end.",
  },
  {
    id: "cross-border",
    // no figures yet; the stat says what it was instead
    stat: "0 → 1",
    statLabel: "international booking",
    title: "Cross Border",
    tone: "#7220BF",
    body: "The entire international courier booking journey, designed for the app.",
  },
];
