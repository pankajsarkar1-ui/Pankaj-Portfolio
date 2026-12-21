import type { CSSProperties, ReactNode, SVGProps } from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

/**
 * Flat, grainy shapes on warm paper, with no outlines: each colour has a light
 * and a deep tone, and things are shaded with a second, darker face.
 */
export const BG = "#f4ead8";
export const PAPER = "#fffaf0";
export const STONE = "#ddd6c8";
export const INK = "#2a3a44";
export const MUTED = "#8a8273";
export const LINE = "#e2d5bd";
export const GOLD = { light: "#f8d98a", deep: "#ecb43c" };
export const CORAL = { light: "#f6b2a6", deep: "#e8675d" };
export const MINT = { light: "#a3d9c5", deep: "#3ea78d" };
export const SKY = { light: "#aacbdc", deep: "#2f6e8c" };
export const LIME = { light: "#dbeb9b", deep: "#9ccb3b" };
export const KRAFT = { light: "#f3d6a3", mid: "#e5bb77", deep: "#d29b52" };
/** The highlight colour for spoken words: coral, dark enough to read on the paper. */
export const AMBER = "#d4564b";
export type Tint = { light: string; deep: string };
/** The few lines left (the ground, loops, paths) are this thin. */
export const STROKE = 3.5;

export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
/** Falling: the one place motion may start slow, since gravity does. */
export const FALL = Easing.in(Easing.quad);

/** A clamped tween: 0 before frame `a`, 1 after frame `b`. */
export const t = (frame: number, a: number, b: number, from = 0, to = 1, easing = OUT) =>
  interpolate(frame, [a, b], [from, to], { easing, extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/**
 * A spring's path from 0 to 1. `response` is how quickly it gets there, in
 * seconds; damping 1 settles without bounce, 0.6 to 0.8 overshoots a little.
 */
export const spring = (frame: number, at: number, response = 0.4, damping = 0.72) => {
  const s = (frame - at) / 30;
  if (s <= 0) return 0;
  const w = (2 * Math.PI) / response;
  if (damping >= 1) return 1 - Math.exp(-w * s) * (1 + w * s);
  const wd = w * Math.sqrt(1 - damping * damping);
  return 1 - Math.exp(-damping * w * s) * (Math.cos(wd * s) + ((damping * w) / wd) * Math.sin(wd * s));
};

/** The shudder after something lands: 0, a quick dip, and back to rest. */
export const jolt = (frame: number, at: number, hz = 5) => {
  const s = (frame - at) / 30;
  return s <= 0 ? 0 : Math.exp(-8 * s) * Math.sin(2 * Math.PI * hz * s);
};

export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

type Spot = { x: number; y: number; size: number };
/** Carries one object through the film: it rests at `from`, then makes each move in turn. */
export const carry = (frame: number, from: Spot, moves: { at: number; for: number; to: Spot; arc?: number }[]) => {
  let now = from;
  for (const m of moves) {
    const p = t(frame, m.at, m.at + m.for, 0, 1, INOUT);
    now = { x: mix(now.x, m.to.x, p), y: mix(now.y, m.to.y, p) - Math.sin(p * Math.PI) * (m.arc ?? 0), size: mix(now.size, m.to.size, p) };
  }
  return now;
};

/** A layer that clears by dropping away, while whatever it hands over travels on. */
export const Leave = ({ at, children }: { at: number; children: ReactNode }) => {
  const frame = useCurrentFrame();
  const p = t(frame, at, at + 14, 0, 1, INOUT);
  return <div style={{ position: "absolute", inset: 0, opacity: 1 - p, translate: `0 ${p * 70}px` }}>{children}</div>;
};

/** A line that draws itself; `p` runs from 0 to 1. */
export const Draw = ({ p, width = STROKE, ...rest }: { p: number; width?: number } & Omit<SVGProps<SVGPathElement>, "width">) => (
  <path
    fill="none"
    stroke={INK}
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    pathLength={1}
    strokeDasharray="1 1"
    strokeDashoffset={1 - p}
    opacity={p <= 0.001 ? 0 : 1}
    {...rest}
  />
);

/**
 * The print texture: edges roughened a touch and a scatter of darker specks,
 * as on a risograph. Put filter="url(#grain)" on any group inside a Canvas.
 */
const GrainDefs = () => (
  <defs>
    <filter id="grain" x="-4%" y="-4%" width="108%" height="108%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed="7" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="rough" />
      <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  12 0 0 0 -7.3" result="specks" />
      <feFlood floodColor="#3b2a24" floodOpacity="0.16" />
      <feComposite in2="specks" operator="in" />
      <feComposite in2="rough" operator="in" result="ink" />
      <feMerge>
        <feMergeNode in="rough" />
        <feMergeNode in="ink" />
      </feMerge>
    </filter>
  </defs>
);

export const Canvas = ({ w, h, children }: { w: number; h: number; children: ReactNode }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0 }}>
    <GrainDefs />
    {children}
  </svg>
);

/** Paper grain over the whole frame. */
export const PaperGrain = ({ w, h }: { w: number; h: number }) => (
  <svg width={w} height={h} style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", opacity: 0.5, pointerEvents: "none" }}>
    <filter id="paper">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="2" />
      <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.3  0 0 0 0.55 -0.12" />
    </filter>
    <rect width={w} height={h} filter="url(#paper)" />
  </svg>
);

/** Text centred on a point, or hung from it. */
export const Label = ({
  x,
  y,
  size,
  color = INK,
  weight = 500,
  align = "center",
  opacity = 1,
  scale = 1,
  width = 900,
  children,
}: {
  x: number;
  y: number;
  size: number;
  color?: string;
  weight?: number;
  align?: "center" | "left" | "right";
  opacity?: number;
  scale?: number;
  width?: number;
  children: ReactNode;
}) => {
  const style: CSSProperties = {
    position: "absolute",
    top: y,
    left: align === "center" ? x - width / 2 : align === "right" ? x - width : x,
    width,
    textAlign: align,
    fontSize: size,
    lineHeight: 1.15,
    fontWeight: weight,
    letterSpacing: size > 80 ? "-0.03em" : "-0.01em",
    color,
    opacity,
    scale: String(scale),
    translate: "0 -50%",
    transformOrigin: align === "left" ? "left center" : align === "right" ? "right center" : "center",
    fontVariantNumeric: "tabular-nums",
    textWrap: "balance",
  };
  return <div style={style}>{children}</div>;
};

/** A pointy-top hexagon: the outline of a box seen from its corner. */
export const hex = (cx: number, cy: number, r: number) =>
  `M${[-90, -30, 30, 90, 150, 210]
    .map((a) => `${(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(cy + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`)
    .join("L")}Z`;

/** The three edges that turn that hexagon back into a box. */
export const boxEdges = (cx: number, cy: number, r: number) =>
  [210, 330, 90]
    .map((a) => `M${cx} ${cy}L${(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(cy + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`)
    .join("");

/** The three faces of a box from its corner: top, left and right. */
export const boxFaces = (cx: number, cy: number, r: number) => {
  const p = (a: number) => `${(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(cy + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
  return {
    top: `M${p(-90)}L${p(-30)}L${cx} ${cy}L${p(210)}Z`,
    left: `M${p(210)}L${cx} ${cy}L${p(90)}L${p(150)}Z`,
    right: `M${cx} ${cy}L${p(-30)}L${p(30)}L${p(90)}Z`,
  };
};

/** A parcel: a small kraft box from its corner, shaded on two sides. */
export const Parcel = ({ cx, cy, r, opacity = 1, rotate = 0, ghost = false }: { cx: number; cy: number; r: number; opacity?: number; rotate?: number; ghost?: boolean }) => {
  if (ghost)
    return (
      <g opacity={opacity} transform={`rotate(${rotate} ${cx} ${cy})`} fill="none" stroke={MUTED} strokeWidth={3} strokeDasharray="6 7" strokeLinecap="round" strokeLinejoin="round">
        <path d={hex(cx, cy, r)} />
        <path d={boxEdges(cx, cy, r)} />
      </g>
    );
  const f = boxFaces(cx, cy, r);
  return (
    <g opacity={opacity} transform={`rotate(${rotate} ${cx} ${cy})`} filter="url(#grain)">
      <path d={f.top} fill={KRAFT.light} />
      <path d={f.left} fill={KRAFT.mid} />
      <path d={f.right} fill={KRAFT.deep} />
    </g>
  );
};

/** The finished Delhivery coin, from the product's own artwork. */
export const Coin = ({ x, y, size, opacity = 1, turn = 0 }: { x: number; y: number; size: number; opacity?: number; /** Half turns on its upright axis, as a tossed coin spins. */ turn?: number }) => (
  <Img
    src={staticFile("coin.png")}
    style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, opacity, scale: `${Math.max(0.03, Math.abs(Math.cos(turn * Math.PI)))} 1` }}
  />
);

/** A shop with a striped awning, standing on the ground at `x`: a lit front and a shaded side, no outlines. */
export const Shop = ({ x, ground, s, tint }: { x: number; ground: number; s: number; tint: Tint }) => (
  <g transform={`translate(${x} ${ground}) scale(${s})`} filter="url(#grain)">
    <rect x={-100} y={-152} width={164} height={152} fill={PAPER} />
    <path d="M64 -152h36V0H64Z" fill={STONE} />
    <rect x={-80} y={-118} width={20} height={34} fill={SKY.deep} />
    <rect x={-50} y={-118} width={20} height={34} fill={SKY.deep} />
    <rect x={76} y={-112} width={12} height={30} fill={SKY.deep} opacity={0.8} />
    <rect x={8} y={-96} width={36} height={96} fill={GOLD.deep} />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} fill={i % 2 ? tint.light : tint.deep}>
        <rect x={-115 + i * 46} y={-210} width={46} height={52} />
        <path d={`M${-115 + i * 46} -159a23 23 0 0 0 46 0Z`} />
      </g>
    ))}
    {/* grass at its feet */}
    <g stroke={MINT.deep} strokeWidth={3.2 / s} strokeLinecap="round">
      {[-122, -112, 108, 118, 128].map((gx, i) => (
        <path key={gx} d={`M${gx} 0l${i % 2 ? 5 : -4} -14`} />
      ))}
    </g>
  </g>
);

/** The delivery truck, standing on the ground at `x`, facing right unless `left`. */
export const Truck = ({ x, ground, s, left = false, wheel = 0, tilt = 0 }: { x: number; ground: number; s: number; left?: boolean; wheel?: number; tilt?: number }) => {
  const logo = boxFaces(-49, -98, 30);
  return (
    <g transform={`translate(${x} ${ground}) scale(${left ? -s : s} ${s})`} filter="url(#grain)">
      <g transform={`rotate(${tilt} 0 -32)`}>
        <rect x={-132} y={-164} width={166} height={132} rx={6} fill={PAPER} />
        <rect x={-132} y={-50} width={166} height={18} fill={STONE} />
        <path d={logo.top} fill={GOLD.light} />
        <path d={logo.left} fill={GOLD.deep} />
        <path d={logo.right} fill={KRAFT.deep} />
        <path d="M34 -32V-114H82L116 -78V-32Z" fill={CORAL.deep} />
        <path d="M46 -104H77L100 -80H46Z" fill={SKY.light} />
        <rect x={34} y={-50} width={82} height={18} fill={CORAL.light} />
      </g>
      {[-92, 72].map((cx) => (
        <g key={cx} transform={`rotate(${wheel} ${cx} -20)`}>
          <circle cx={cx} cy={-20} r={21} fill={INK} />
          <circle cx={cx} cy={-20} r={8} fill={STONE} />
          <rect x={cx - 2} y={-38} width={4} height={8} fill={STONE} />
        </g>
      ))}
    </g>
  );
};

/** A tree: a big leaf and a round bush, the way the reference draws them. */
export const Tree = ({ x, ground, s }: { x: number; ground: number; s: number }) => (
  <g transform={`translate(${x} ${ground}) scale(${s})`} filter="url(#grain)">
    <path d="M-4 0C-6 -40 -2 -80 8 -120" stroke={CORAL.deep} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M10 -96C-58 -112 -66 -214 -18 -262C10 -290 58 -280 70 -236C82 -192 66 -120 10 -96Z" fill={MINT.deep} />
    <path d="M10 -110C4 -160 6 -210 20 -258M10 -150l-30 -22M12 -190l32 -24" stroke={LIME.light} strokeWidth={3} fill="none" strokeLinecap="round" />
    <circle cx={34} cy={-62} r={52} fill={LIME.deep} />
    <path d="M-30 0c4 -18 22 -26 30 -14c6 -14 26 -12 28 14Z" fill={SKY.deep} />
  </g>
);

/** A soft cloud. */
export const Cloud = ({ x, y, s, opacity = 1 }: { x: number; y: number; s: number; opacity?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#grain)" opacity={opacity}>
    <path d="M-150 30C-150 6 -128 -2 -110 8C-106 -24 -70 -34 -50 -12C-40 -48 4 -54 22 -22C36 -52 84 -46 88 -10C112 -16 140 2 150 30Z" fill={PAPER} />
  </g>
);
