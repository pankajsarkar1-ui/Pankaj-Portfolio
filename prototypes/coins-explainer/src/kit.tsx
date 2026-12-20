import type { CSSProperties, ReactNode, SVGProps } from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

/** The case study's two colours, plus white lines and a grey for "not enough". */
export const NAVY = "#121926";
export const GOLD = "#f7c04a";
export const GREY = "#8b8f98";
export const WHITE = "#ffffff";
export const SOFT = "rgba(255,255,255,0.72)";
export const FAINT = "rgba(255,255,255,0.3)";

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
export const Draw = ({ p, width = 5, ...rest }: { p: number; width?: number } & Omit<SVGProps<SVGPathElement>, "width">) => (
  <path
    fill="none"
    stroke={WHITE}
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

export const Canvas = ({ w, h, children }: { w: number; h: number; children: ReactNode }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0 }}>
    {children}
  </svg>
);

/** Text centred on a point, or hung from it. */
export const Label = ({
  x,
  y,
  size,
  color = WHITE,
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

/** A small gold box, for parcels on the move. */
export const Parcel = ({ cx, cy, r, opacity = 1, rotate = 0 }: { cx: number; cy: number; r: number; opacity?: number; rotate?: number }) => (
  <g opacity={opacity} transform={`rotate(${rotate} ${cx} ${cy})`}>
    <path d={hex(cx, cy, r)} fill={GOLD} stroke={GOLD} strokeWidth={r * 0.16} strokeLinejoin="round" />
    <path d={boxEdges(cx, cy, r)} stroke={NAVY} strokeWidth={r * 0.13} strokeLinecap="round" fill="none" />
  </g>
);

/** The finished Delhivery coin, from the product's own artwork. */
export const Coin = ({ x, y, size, opacity = 1, turn = 0 }: { x: number; y: number; size: number; opacity?: number; /** Half turns on its upright axis, as a tossed coin spins. */ turn?: number }) => (
  <Img
    src={staticFile("coin.png")}
    style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, opacity, scale: `${Math.max(0.03, Math.abs(Math.cos(turn * Math.PI)))} 1` }}
  />
);

/** A rival's coin: plain and round, so it is never mistaken for ours. */
export const RoundCoin = ({ x, y, size, opacity = 1, turn = 0 }: { x: number; y: number; size: number; opacity?: number; /** Half turns on its upright axis, as a tossed coin spins. */ turn?: number }) => (
  <svg
    viewBox="0 0 100 100"
    width={size}
    height={size}
    style={{ position: "absolute", left: x - size / 2, top: y - size / 2, opacity, scale: `${Math.max(0.03, Math.abs(Math.cos(turn * Math.PI)))} 1` }}
  >
    <circle cx={50} cy={50} r={46} fill="rgba(247,192,74,0.14)" stroke={GOLD} strokeWidth={4} />
    <circle cx={50} cy={50} r={34} fill="none" stroke={GOLD} strokeWidth={2.4} />
  </svg>
);
