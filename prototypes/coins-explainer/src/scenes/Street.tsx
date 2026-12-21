import { Easing, useCurrentFrame } from "remotion";
import { CUT, on, START } from "../cues";
import { BG, Canvas, Cloud, CORAL, Draw, GOLD, INOUT, jolt, Label, LIME, LINE, MINT, mix, MUTED, Parcel, PAPER, Shop, SKY, spring, STROKE, t, Tree, Truck } from "../kit";
import { layout } from "../layout";

const TINTS = [CORAL, SKY, MINT, LIME];
/** The one shop that keeps booking. */
const REGULAR = 1;
/** The lapsed shop the question is about. */
const LAPSED = 2;

/**
 * The problem in one street: every shop books in week 1, then only one comes
 * back. Then the question, asked of one lapsed shop and the truck, and the coin
 * arriving as its answer.
 */
export const StreetScene = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const l = layout(tall);
  const { ground, street, duo, loop } = l;

  // week 1: the truck collects a parcel from every shop
  const drive = { from: 24, to: START.leave - 12 };
  const truckX = (f: number) => mix(-240, l.W + 260, t(f, drive.from, drive.to, 0, 1, Easing.linear));
  const reach = (x: number) => {
    for (let f = drive.from; f <= drive.to; f++) if (truckX(f) >= x - 250 * street.s) return f;
    return drive.to;
  };
  const hops = street.x.map(reach);

  // weeks 2 and 3: only the regular books
  const weeks = [10, START.leave - 6, START.leave + 28];
  const greyed = t(frame, weeks[1] + 4, weeks[2] + 18, 0, 1, INOUT);

  // the question
  const ask = CUT.ask;
  const regroup = t(frame, ask + 2, ask + 26, 0, 1, INOUT);
  const more = on("ask", "more");
  const stay = on("ask", "stay");
  const built = on("built", "Delhivery") - 6;
  const truckIn = t(frame, ask + 6, ask + 32);
  const duoTruck = mix(l.W + 280, duo.truck, truckIn);

  const rise = (at: number) => spring(frame, at, 0.5, 0.78);
  const bubble = spring(frame, START.ask - 6, 0.45, 0.62) * t(frame, built - 6, built + 4, 1, 0);
  const colourBack = t(frame, built + 4, built + 22, 0, 1, INOUT);
  // a loop round the question, clockwise from the top, open just before it closes
  const tip = { x: loop.x - loop.r * Math.sin(Math.PI / 7), y: loop.y - loop.r * Math.cos(Math.PI / 7) };
  const ring = `M${loop.x} ${loop.y - loop.r}A${loop.r} ${loop.r} 0 1 1 ${tip.x} ${tip.y}`;

  return (
    <>
      {/* the sky and the ground */}
      <Canvas w={l.W} h={l.H}>
        <Cloud x={mix(tall ? 700 : 1380, tall ? 560 : 1150, t(frame, 0, CUT.earn, 0, 1, INOUT))} y={tall ? 170 : 130} s={tall ? 0.9 : 1.1} opacity={t(frame, 4, 20)} />
        <Draw p={t(frame, 2, 28, 0, 1, INOUT)} d={`M${tall ? 40 : 120} ${ground}H${l.W - (tall ? 40 : 120)}`} stroke={LINE} />
      </Canvas>

      {street.x.map((x0, i) => {
        const lapsed = i === LAPSED;
        const away = lapsed ? 0 : t(frame, ask, ask + 14, 0, 1, INOUT);
        const x = lapsed ? mix(x0, duo.shop, regroup) : x0;
        const s = lapsed ? mix(street.s, duo.s, regroup) : street.s;
        const p = rise(6 + [0, 5, 11, 15][i]);
        const grey = i === REGULAR ? 0 : greyed * (lapsed ? 1 - colourBack : 1);
        return (
          <div key={i} style={{ position: "absolute", inset: 0, opacity: Math.min(1, p * 1.6) * (1 - away) * (1 - grey * 0.35), translate: `0 ${(1 - p) * 40 + away * 60}px`, filter: `grayscale(${grey})` }}>
            <Canvas w={l.W} h={l.H}>
              <Shop x={x} ground={ground} s={s} tint={TINTS[i]} />
            </Canvas>
          </div>
        );
      })}

      {/* who booked, week by week */}
      <div style={{ position: "absolute", inset: 0, opacity: t(frame, ask - 4, ask + 8, 1, 0) }}>
        <Canvas w={l.W} h={l.H}>
          {street.x.map((x, i) =>
            [0, 1, 2].map((w) => {
              const at = w === 0 ? hops[i] + 4 : weeks[w] + 2;
              const booked = w === 0 || i === REGULAR;
              const p = spring(frame, at, 0.35, 0.6);
              const cx = x + (w - 1) * 40 * (tall ? 0.85 : 1);
              return (
                <g key={`${i}${w}`}>
                  <circle cx={cx} cy={street.dots} r={13} fill="none" stroke={LINE} strokeWidth={2.5} opacity={t(frame, 14 + i * 3, 26 + i * 3)} />
                  {booked ? (
                    <circle cx={cx} cy={street.dots} r={13 * mix(0.6, 1, p)} fill={TINTS[i].deep} opacity={Math.min(1, p * 2)} />
                  ) : (
                    <circle cx={cx} cy={street.dots} r={13} fill={BG} stroke={MUTED} strokeWidth={2.5} strokeDasharray="4 5" opacity={Math.min(1, p * 2)} />
                  )}
                </g>
              );
            }),
          )}
        </Canvas>
        {weeks.map((at, w) => (
          <Label key={w} x={l.cx} y={street.week} size={tall ? 46 : 44} weight={700} opacity={t(frame, at, at + 8) * (w < 2 ? t(frame, weeks[w + 1] - 2, weeks[w + 1] + 4, 1, 0) : 1)} scale={1}>
            <span style={{ display: "inline-block", translate: `0 ${t(frame, at, at + 12, 22, 0)}px` }}>Week {w + 1}</span>
          </Label>
        ))}
      </div>

      {/* the truck: week 1 parcels, then the regular's */}
      <Canvas w={l.W} h={l.H}>
        {frame >= drive.from && frame <= drive.to + 2 ? (
          <>
            {[0, 1, 2].map((k) => (
              <path key={k} d={`M${truckX(frame) - 170 * street.s - 30 - k * 14} ${ground - (60 + k * 32) * street.s}h${-40 - k * 10}`} stroke={LINE} strokeWidth={STROKE} strokeLinecap="round" />
            ))}
            <Truck x={truckX(frame)} ground={ground} s={street.s} wheel={frame * 24} tilt={Math.sin(frame * 0.9) * 0.6} />
          </>
        ) : null}
        {street.x.map((x, i) => {
          const p = t(frame, hops[i], hops[i] + 12, 0, 1, INOUT);
          if (p <= 0 || p >= 1) return null;
          const to = { x: truckX(hops[i] + 12) - 50 * street.s, y: ground - 170 * street.s };
          return <Parcel key={i} cx={mix(x + 48 * street.s, to.x, p)} cy={mix(ground - 60 * street.s, to.y, p) - Math.sin(p * Math.PI) * 110 * street.s} r={20 * street.s} rotate={p * 140} />;
        })}
        {weeks.slice(1).map((at, k) => {
          const p = t(frame, at, at + 20, 0, 1, INOUT);
          if (p <= 0 || p >= 1) return null;
          const x = street.x[REGULAR];
          return <Parcel key={k} cx={x + p * 320 * street.s} cy={ground - 60 * street.s - Math.sin(p * Math.PI * 0.8) * 230 * street.s} r={20 * street.s} rotate={p * 200} opacity={t(frame, at + 12, at + 20, 1, 0)} />;
        })}

        {/* the question: one lapsed shop and the truck */}
        {/* a tree beside the shop once it stands alone */}
        {tall ? null : (
          <g opacity={t(frame, ask + 14, ask + 30)} transform={`translate(0 ${(1 - spring(frame, ask + 14, 0.5, 0.75)) * 40})`}>
            <Tree x={duo.shop - 250} ground={ground} s={1.15} />
          </g>
        )}
        {frame >= ask ? <Truck x={duoTruck} ground={ground} s={duo.s} left wheel={-truckIn * 520} tilt={jolt(frame, ask + 30, 3) * -3} /> : null}

        {/* the bookings we'd like back: ghosts, made real by the coin */}
        {[0, 1, 2].map((k) => {
          const p = spring(frame, more - 4 + [0, 4, 9][k], 0.42, 0.66);
          const real = t(frame, built + 10 + k * 3, built + 20 + k * 3);
          const cx = duo.shop + (k - 1) * 58 * duo.s;
          const cy = ground - 252 * duo.s - (k === 1 ? 34 : 0) * duo.s;
          return (
            <g key={k} opacity={Math.min(1, p * 1.8)} transform={`translate(0 ${(1 - p) * 30})`}>
              <Parcel cx={cx} cy={cy} r={24 * duo.s} ghost opacity={1 - real} />
              <Parcel cx={cx} cy={cy} r={24 * duo.s} opacity={real} />
            </g>
          );
        })}

        {/* the loop we want: dotted until "stay", then drawn; gold once the coin arrives */}
        <circle cx={loop.x} cy={loop.y} r={loop.r} fill="none" stroke={LINE} strokeWidth={3} strokeDasharray="2 12" strokeLinecap="round" opacity={t(frame, START.ask, START.ask + 12) * t(frame, stay + 6, stay + 14, 1, 0)} />
        <Draw p={t(frame, stay - 6, stay + 14, 0, 1, INOUT)} d={ring} stroke={SKY.deep} width={6} />
        <Draw p={t(frame, built, built + 16, 0, 1, INOUT)} d={ring} stroke={GOLD.deep} width={7} />
        <path
          d={`M${tip.x - 4} ${tip.y - 16}L${tip.x + 14} ${tip.y + 1}L${tip.x - 8} ${tip.y + 13}`}
          fill="none"
          stroke={frame >= built + 14 ? GOLD.deep : SKY.deep}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={t(frame, stay + 10, stay + 15)}
        />

        {/* the coin's arrival */}
        {Array.from({ length: 8 }, (_, k) => {
          const a = (k / 8) * Math.PI * 2 + 0.2;
          const p = t(frame, built + 2, built + 22);
          const r0 = loop.coin / 2 + 18 + p * 34;
          return (
            <path
              key={k}
              d={`M${loop.x + Math.cos(a) * r0} ${loop.y + Math.sin(a) * r0}l${Math.cos(a) * 18} ${Math.sin(a) * 18}`}
              stroke={[CORAL, SKY, MINT, LIME][k % 4].deep}
              strokeWidth={5}
              strokeLinecap="round"
              opacity={p > 0 ? 1 - p : 0}
            />
          );
        })}
      </Canvas>

      {/* the question mark */}
      <div style={{ position: "absolute", left: loop.x - 62, top: loop.y - 62, width: 124, height: 124, borderRadius: 999, background: CORAL.deep, display: "grid", placeItems: "center", opacity: Math.min(1, bubble * 1.6), scale: String(mix(0.7, 1, bubble)) }}>
        <span style={{ fontSize: 78, fontWeight: 900, color: PAPER, lineHeight: 1, translate: "0 3px" }}>?</span>
      </div>
    </>
  );
};
