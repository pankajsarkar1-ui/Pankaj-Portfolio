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

/** One support ticket: a slip with notched sides, a marker dot and two text lines. */
function Ticket({ x, y, rot = 0, strong = false, bg }: { x: number; y: number; rot?: number; strong?: boolean; bg: string }) {
  const w = 104;
  const h = 24;
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
      <rect x={x} y={y} width={w} height={h} rx={6} fill="#fff" stroke={strong ? INK : LINE} strokeWidth={strong ? 1.6 : 1.2} />
      <circle cx={x} cy={y + h / 2} r={5} fill={bg} />
      <circle cx={x + w} cy={y + h / 2} r={5} fill={bg} />
      <circle cx={x + 16} cy={y + h / 2} r={3.2} fill={ACCENT} />
      <rect x={x + 26} y={y + 8} width={46} height={3.2} rx={1.6} fill={strong ? INK : "#cfcfcf"} />
      <rect x={x + 26} y={y + 14} width={30} height={3.2} rx={1.6} fill="#e2e2e2" />
    </g>
  );
}

/**
 * Goal 1: the same ticket, piled high today, a short pile after, one slip at
 * the goal. Reads as a bar chart made of tickets, with the question that
 * fills them riding on the tallest pile.
 */
export function TicketsArt({ bg = "#f6f6f6" }: { bg?: string }) {
  const base = 206;
  const step = 27;
  const piles = [
    { cx: 82, n: 5, label: "Today" },
    { cx: 200, n: 3, label: "" },
    { cx: 318, n: 1, label: "Goal" },
  ];
  const tilt = [-1.5, 1.8, -2.4, 1.2, -1, 2];
  return (
    <svg viewBox="0 0 400 240" aria-hidden className="block h-auto w-full">
      <line x1={14} x2={386} y1={base + 4} y2={base + 4} stroke={LINE} strokeWidth={1.5} />
      {piles.map((p) =>
        Array.from({ length: p.n }, (_, i) => (
          <Ticket
            key={`${p.cx}-${i}`}
            x={p.cx - 52}
            y={base - (i + 1) * step + 3}
            rot={tilt[(i + p.n) % tilt.length]}
            strong={i === p.n - 1}
            bg={bg}
          />
        )),
      )}

      {/* the trend, curving down from the tall pile to the goal */}
      <path d="M150 64 C214 70 236 122 290 160" fill="none" stroke={ACCENT} strokeWidth={2.4} strokeDasharray="6 6" strokeLinecap="round" />
      <path d="M278 160 L292 162 L288 148" fill="none" stroke={ACCENT} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />

      {/* the question every ticket asks */}
      <g>
        <rect x={16} y={20} width={148} height={30} rx={15} fill={INK} />
        <path d="M72 49 L80 58 L86 49 Z" fill={INK} />
        <text x={90} y={40} textAnchor="middle" fill="#fff" fontSize={12.5} fontWeight={600}>
          Where is my package?
        </text>
      </g>

      {/* the goal pile wears a lime tick */}
      <circle cx={360} cy={168} r={13} fill={LIME} />
      <path d="M354 168 L358.5 172.5 L366 164.5" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />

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
      {order.map((i) => {
        const t = things[i];
        if (!t) return null;
        const s = spots[i];
        const w = Math.round(t.length * 6.4 + 38);
        const cx = s.x + w / 2;
        return (
          <path
            key={`thread-${t}`}
            d={`M200 150 C200 122 ${cx} ${s.y + 64} ${cx} ${s.y + 30}`}
            fill="none"
            stroke={ACCENT}
            strokeWidth={1.8}
            strokeDasharray="4 5"
            strokeLinecap="round"
          />
        );
      })}

      {/* the parcel: back, flaps, front, tape and a label */}
      <rect x={140} y={140} width={120} height={14} fill={ACCENT_INK} />
      <path d="M140 148 L98 124 L150 112 L198 148 Z" fill="#7d88f4" />
      <path d="M260 148 L302 124 L250 112 L202 148 Z" fill="#7d88f4" />
      <rect x={140} y={148} width={120} height={78} rx={4} fill={ACCENT} />
      <rect x={192} y={148} width={16} height={78} fill="#fff" opacity={0.22} />
      <rect x={222} y={196} width={28} height={18} rx={3} fill="#fff" opacity={0.9} />
      <rect x={226} y={201} width={16} height={2.6} rx={1.3} fill={ACCENT} />
      <rect x={226} y={206} width={10} height={2.6} rx={1.3} fill={ACCENT} opacity={0.5} />
      <ellipse cx={200} cy={230} rx={78} ry={5} fill={INK} opacity={0.08} />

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
