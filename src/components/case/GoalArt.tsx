/**
 * Illustrations for the two Order Tracking goals. They stay abstract on
 * purpose: the Goals section comes before research, so it must not show the
 * product yet. Flat vector, the site's blue and lime, scaled as one picture
 * so labels and shapes keep their places at any width. Decorative
 * (aria-hidden): the card's own copy carries the meaning.
 */

const ACCENT = "var(--color-accent)";
const ACCENT_INK = "var(--color-accent-ink)";
const LIME = "var(--color-accent-lime)";
const INK = "var(--color-ink)";
const LINE = "var(--color-chip-idle-border)";

/** A ticket slip seen from above at the box's angle: flat 84×44, tilted into three-quarter view. */
const SLIP = { l: 84, w: 44, t: 7 };
const iso = (e: number, f: number) => `matrix(0.866 0.5 -0.866 0.5 ${e} ${f})`;

/** One slip in a pile: its edge, then its face; only the top slip shows its writing. */
function Slip({ e, f, top = false, done = false }: { e: number; f: number; top?: boolean; done?: boolean }) {
  return (
    <g>
      <rect transform={iso(e, f + SLIP.t)} width={SLIP.l} height={SLIP.w} rx={5} fill={done ? "#b9f5bc" : "#cfd5f7"} stroke="#fff" strokeWidth={0.8} />
      <rect transform={iso(e, f)} width={SLIP.l} height={SLIP.w} rx={5} fill="#fff" stroke={top ? (done ? "#5bd862" : ACCENT) : "#dfe3f6"} strokeWidth={top ? 1.4 : 1} />
      {top && (
        <g transform={iso(e, f)}>
          <circle cx={14} cy={22} r={4.2} fill={done ? "#36c13e" : ACCENT} />
          <rect x={26} y={15} width={40} height={4.2} rx={2.1} fill={INK} />
          <rect x={26} y={24} width={26} height={4.2} rx={2.1} fill="#cfd3e6" />
        </g>
      )}
    </g>
  );
}

/**
 * Goal 1: the same ticket, piled high today, a shorter pile after, one slip at
 * the goal, drawn at the parcel's angle. Reads as a bar chart made of tickets,
 * with the question that fills them riding on the tallest pile.
 */
export function TicketsArt() {
  const base = 198; // the lowest point of every pile
  const span = 0.5 * (SLIP.l + SLIP.w); // a slip's height on screen
  const shift = (0.866 * (SLIP.l - SLIP.w)) / 2; // centres the slip on its pile
  const piles = [
    { cx: 76, n: 11, label: "Today" },
    { cx: 200, n: 5, label: "" },
    { cx: 324, n: 1, label: "Goal" },
  ];
  const jitter = [0, 3, -2, 2, -3, 1, -1, 3, -2, 2];
  const topOf = (p: (typeof piles)[number]) => base - span - (p.n - 1) * SLIP.t;
  return (
    <svg viewBox="0 0 400 240" aria-hidden className="block h-auto w-full">
      {piles.map((p) => (
        <ellipse key={`floor-${p.cx}`} cx={p.cx + 8} cy={base - 4} rx={52} ry={9} fill={INK} opacity={0.06} />
      ))}
      {piles.map((p) =>
        Array.from({ length: p.n }, (_, i) => (
          <Slip
            key={`${p.cx}-${i}`}
            e={p.cx - shift + (i === p.n - 1 ? 0 : jitter[i % jitter.length])}
            f={base - span - i * SLIP.t}
            top={i === p.n - 1}
            done={p.label === "Goal"}
          />
        )),
      )}

      {/* the trend, curving down from the tall pile to the goal */}
      <path d="M140 58 C222 52 270 92 302 128" fill="none" stroke={ACCENT} strokeWidth={2.4} strokeDasharray="6 6" strokeLinecap="round" />
      <path d="M290 130 L304 130 L301 116" fill="none" stroke={ACCENT} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />

      {/* the question every ticket asks */}
      <g>
        <rect x={2} y={8} width={148} height={30} rx={15} fill={INK} />
        <path d="M54 37 L60 46 L66 37 Z" fill={INK} />
        <text x={76} y={28} textAnchor="middle" fill="#fff" fontSize={12.5} fontWeight={600}>
          Where is my package?
        </text>
      </g>

      {/* the goal pile wears a lime tick */}
      <circle cx={372} cy={topOf(piles[2]) + 4} r={13} fill={LIME} />
      <path
        d={`M366 ${topOf(piles[2]) + 4} l4.5 4.5 l7.5 -8`}
        fill="none"
        stroke={INK}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {piles
        .filter((p) => p.label)
        .map((p) => (
          <text key={p.label} x={p.cx} y={base + 26} textAnchor="middle" fill="#6e6e6e" fontSize={12.5} fontWeight={500}>
            {p.label}
          </text>
        ))}
    </svg>
  );
}

/**
 * An open carton in three-quarter view, split in two so the threads can rise
 * out of its inside: "back" is the far flaps, the dark inside and a glow;
 * "front" is the two near sides, a label and the near flaps.
 */
function OpenBox({ part }: { part: "back" | "front" }) {
  // the rim, a diamond: left, near, right and far corners; the box is H deep
  const L = [140, 140];
  const F = [200, 166];
  const R = [260, 140];
  const B = [200, 114];
  const H = 58;
  const pt = (p: number[], dx = 0, dy = 0) => `${p[0] + dx},${p[1] + dy}`;
  const poly = (...ps: string[]) => ps.join(" ");
  // a point on the near-left side: u runs from L to F, v runs down
  const onLeft = (u: number, v: number) => `${L[0] + u * (F[0] - L[0])},${L[1] + u * (F[1] - L[1]) + v}`;

  if (part === "back") {
    return (
      <g>
        <defs>
          <radialGradient id="parcel-glow" cx="50%" cy="60%" r="50%">
            <stop offset="0%" stopColor={LIME} stopOpacity={0.9} />
            <stop offset="100%" stopColor={LIME} stopOpacity={0} />
          </radialGradient>
          <clipPath id="parcel-mouth">
            <polygon points={poly(pt(L), pt(B), pt(R), pt(F))} />
          </clipPath>
        </defs>
        <ellipse cx={200} cy={218} rx={92} ry={10} fill={INK} opacity={0.08} />
        {/* the far flaps, folded back: we see their insides */}
        <polygon points={poly(pt(L), pt(B), pt(B, -30, -30), pt(L, -34, -24))} fill="#7f8bf5" />
        <polygon points={poly(pt(B), pt(R), pt(R, 34, -24), pt(B, 30, -30))} fill="#98a2f8" />
        {/* the inside: two far walls and the floor, seen through the rim */}
        <g clipPath="url(#parcel-mouth)">
          <polygon points={poly(pt(L), pt(F), pt(R), pt(B))} fill="#1d2687" />
          <polygon points={poly(pt(L), pt(B), pt(B, 0, H), pt(L, 0, H))} fill="#26319f" />
          <polygon points={poly(pt(B), pt(R), pt(R, 0, H), pt(B, 0, H))} fill={ACCENT_INK} />
          <ellipse cx={200} cy={146} rx={44} ry={20} fill="url(#parcel-glow)" />
        </g>
      </g>
    );
  }

  return (
    <g>
      {/* the near sides */}
      <polygon points={poly(pt(L), pt(F), pt(F, 0, H), pt(L, 0, H))} fill={ACCENT} />
      <polygon points={poly(pt(F), pt(R), pt(R, 0, H), pt(F, 0, H))} fill="#3243d4" />
      <line x1={F[0]} y1={F[1]} x2={F[0]} y2={F[1] + H} stroke="#fff" strokeOpacity={0.18} strokeWidth={1} />
      {/* a shipping label on the left side */}
      <polygon points={poly(onLeft(0.42, 16), onLeft(0.86, 16), onLeft(0.86, 36), onLeft(0.42, 36))} fill="#fff" opacity={0.92} />
      <polygon points={poly(onLeft(0.49, 22), onLeft(0.76, 22), onLeft(0.76, 24.6), onLeft(0.49, 24.6))} fill={ACCENT} />
      <polygon points={poly(onLeft(0.49, 28), onLeft(0.64, 28), onLeft(0.64, 30.6), onLeft(0.49, 30.6))} fill={ACCENT} opacity={0.45} />
      {/* the near flaps, folded out and down over the sides */}
      <polygon points={poly(pt(L), pt(F), pt(F, -36, 12), pt(L, -40, 4))} fill="#6372f3" />
      <polygon points={poly(pt(F), pt(R), pt(R, 40, 4), pt(F, 36, 12))} fill="#4f5fe6" />
      {/* the rim catches the light */}
      <polyline points={poly(pt(L), pt(F), pt(R))} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={1.2} strokeLinejoin="round" />
    </g>
  );
}

/**
 * Goal 2: an open parcel, and what is really inside it rising out on dashed
 * threads: a hope, a pride, a long-awaited watch, a book.
 */
export function ParcelArt({ things }: { things: readonly string[] }) {
  // pill positions, widest one on top; widths sized to the label (~6.4px a char at 12.5px)
  const spots = [
    { x: 30, y: 82 },
    { x: 292, y: 84 },
    { x: 104, y: 20 },
    { x: 268, y: 32 },
  ];
  const order = [0, 1, 2, 3];
  return (
    <svg viewBox="0 0 400 240" aria-hidden className="block h-auto w-full">
      <OpenBox part="back" />
      {order.map((i) => {
        const t = things[i];
        if (!t) return null;
        const s = spots[i];
        const w = Math.round(t.length * 6.4 + 38);
        const cx = s.x + w / 2;
        // pills level with the box take the thread at their inner end; the high ones at their foot
        const side = s.y > 60;
        const ex = side ? (cx < 200 ? s.x + w : s.x) : cx;
        const ey = side ? s.y + 15 : s.y + 30;
        const c2 = side ? `${ex + (cx < 200 ? 34 : -34)} ${ey}` : `${ex} ${ey + 24}`;
        return (
          <path
            key={`thread-${t}`}
            d={`M200 138 C200 96 ${c2} ${ex} ${ey}`}
            fill="none"
            stroke={ACCENT}
            strokeWidth={1.8}
            strokeDasharray="4 5"
            strokeLinecap="round"
          />
        );
      })}

      <OpenBox part="front" />

      {order.map((i) => {
        const t = things[i];
        if (!t) return null;
        const s = spots[i];
        const w = Math.round(t.length * 6.4 + 38);
        return (
          <g key={t}>
            <rect x={s.x} y={s.y} width={w} height={30} rx={15} fill="#fff" stroke={LINE} />
            <circle cx={s.x + 16} cy={s.y + 15} r={5} fill={i % 2 ? LIME : ACCENT} stroke={i % 2 ? INK : "none"} strokeWidth={1.2} />
            <text x={s.x + 28} y={s.y + 19.5} fill={INK} fontSize={12.5} fontWeight={600}>
              {t}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
