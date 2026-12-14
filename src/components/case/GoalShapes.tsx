/**
 * Bold flat shapes for the Order Tracking goal cards, after the finance-site
 * reference: a few big forms (a blob, a pebble, a ring) that the card's own
 * edge crops, plus one hand-drawn line. They decorate only (aria-hidden) and
 * sit behind the copy. The SVG slices to cover its box, anchored to the
 * right, so the crop holds at any card size.
 */

const LIME = "#c6f36b";
const INK = "#121926";
const CORAL = "#ff7d6e";
const BLUE = "#4354ee";

export function TicketShapes({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 320" preserveAspectRatio="xMaxYMid slice" aria-hidden className={className}>
      {/* a tall lime slab, rounded where it turns, running off the top and right */}
      <path d="M196 -20 H440 V340 H262 C236 340 222 324 218 300 L184 40 C180 8 186 -20 196 -20 Z" fill={LIME} />
      {/* a black pebble, cut by the bottom edge */}
      <path d="M78 340 L118 236 C130 204 162 196 190 212 L268 258 C290 271 296 298 286 340 Z" fill={INK} />
      {/* a small blue dot, the tickets' own marker, grown up */}
      <circle cx={356} cy={252} r={22} fill={BLUE} />
      {/* one loop of pen */}
      <path
        d="M236 170 C214 124 232 96 262 102 C300 110 304 152 270 162 C240 171 220 150 232 128"
        fill="none"
        stroke={INK}
        strokeWidth={4.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * The trust card's shapes are pinned to its corners at fixed sizes rather
 * than sliced to cover, because this card's height swings a lot (stacked on
 * phones, beside a phone on desktop) and a covering shape would balloon.
 */
export function TrustShapes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {/* a lime quarter disc in the top corner */}
      <svg viewBox="0 0 100 100" className="absolute top-0 right-0 size-[120px] sm:size-[170px]">
        <path d="M100 0 V100 A100 100 0 0 1 0 0 Z" fill={LIME} />
      </svg>
      {/* a coral ring, mostly outside the card, behind the phone */}
      <svg viewBox="0 0 100 100" className="absolute -right-[130px] -bottom-[150px] size-[360px] sm:size-[440px]">
        <circle cx={50} cy={50} r={44} fill="none" stroke={CORAL} strokeWidth={7} />
      </svg>
      {/* the pulse of a parcel moving: one drawn line, beside the phone */}
      <svg viewBox="0 0 170 110" className="absolute top-[58%] right-[330px] w-[150px] max-lg:hidden">
        <path
          d="M4 90 C26 40 46 36 60 76 C74 116 92 122 110 72 C124 32 142 16 166 36"
          fill="none"
          stroke={INK}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
