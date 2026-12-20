import { useCurrentFrame } from "remotion";
import { CUT, end, on, START } from "../cues";
import { closeUp } from "../camera";
import { Canvas, Draw, FAINT, FALL, GOLD, GREY, INOUT, jolt, Label, Leave, NAVY, SOFT, spring, t, WHITE } from "../kit";
import { layout } from "../layout";

/**
 * The same shop on either set of rules. `at` is when each weekly booking comes
 * round: the coins from the booking before land, and once four batches are held
 * the oldest has expired, since a coin lasts 30 days.
 */
const PROGRAMS = {
  rival: {
    per: 6,
    needed: 25,
    in: CUT.wallet,
    out: CUT.change,
    need: on("earn", "need"),
    paid: undefined,
    at: [CUT.wallet, on("earn", "6"), end("earn") - 6, START.short + 4, on("short", "booking"), on("expire", "expire"), on("expire", "And")],
  },
  ours: {
    per: 9,
    needed: 10,
    in: CUT.fixed,
    out: CUT.app,
    need: START.fixed - 6,
    paid: on("fixed", "booking"),
    at: [CUT.fixed, on("fixed", "shop"), on("fixed", "third")],
  },
} as const;

const DROP = 9;

/** A number that rolls over to its next value, as a counter does. */
const Roll = ({ x, y, size, color, steps }: { x: number; y: number; size: number; color?: string; steps: { at: number; value: number }[] }) => {
  const frame = useCurrentFrame();
  const i = Math.max(0, steps.findLastIndex((s) => frame >= s.at));
  const p = i === 0 ? 1 : spring(frame, steps[i].at, 0.34, 0.8);
  return (
    <div style={{ position: "absolute", left: x - 200, top: y - size * 0.62, width: 400, height: size * 1.24, overflow: "hidden" }}>
      {i > 0 && p < 0.99 ? (
        <Label x={200} y={size * (0.62 - p * 1.1)} size={size} weight={700} color={color} width={400}>
          {steps[i - 1].value}
        </Label>
      ) : null}
      <Label x={200} y={size * (0.62 + (1 - p) * 1.1)} size={size} weight={700} color={color} width={400}>
        {steps[i].value}
      </Label>
    </div>
  );
};

export const WalletScene = ({ tall, rules }: { tall: boolean; rules: keyof typeof PROGRAMS }) => {
  const frame = useCurrentFrame();
  const { W, H, cx, wallet, needed } = layout(tall);
  const { per, needed: need, in: start, out, need: said, paid, at } = PROGRAMS[rules];
  const { unit, base, w, left, right } = wallet;
  const tallness = per * unit;
  const lineY = base - need * unit;
  const close = closeUp(frame);
  const aside = 1 - close;
  const short = on("short", "One");

  const held = at.map((_, i) => Math.min(i, 4) * per);
  const counts = at.map((f, i) => ({ at: f, value: held[i] })).filter((s, i, all) => i === 0 || s.value !== all[i - 1].value);
  // the whole stack gives a little under each landing
  const squash = at.slice(1).reduce((sum, f) => sum + jolt(frame, f) * 0.05, 0);
  const label = needed(need);

  return (
    <Leave at={out}>
      <Canvas w={W} h={H}>
        <Draw p={t(frame, start + 4, start + 22, 0, 1, INOUT)} d={`M${cx - w / 2 - 70} ${base}H${cx + w / 2 + 70}`} stroke={FAINT} />
        <g transform={`translate(0 ${base}) scale(${1 + squash * 0.4} ${1 - squash}) translate(0 ${-base})`} style={{ transformOrigin: `${cx}px 0` }}>
          {/* the coins from booking n land at booking n + 1, and are gone by booking n + 5 */}
          {at.slice(1).map((land, i) => {
            const n = i + 1;
            const gone = at[n + 4];
            if (frame < land - DROP) return null;
            const leaving = gone !== undefined && frame >= gone - 12;
            const slide = gone === undefined ? 0 : t(frame, gone - 2, gone + 14, 0, 1, INOUT);
            const tumble = gone === undefined ? 0 : t(frame, gone + 6, gone + 22, 0, 1, FALL);
            // what rests on an expired batch falls into its place
            const settled = at.slice(5, n + 4).reduce((sum, f) => sum + t(frame, f + 5, f + 13, 0, 1, FALL) - jolt(frame, f + 13) * 0.08, 0);
            const row = leaving ? 1 : n - settled;
            const fall = t(frame, land - DROP, land, -230, 0, FALL);
            const y = base - row * tallness + fall;
            const gold = paid === undefined ? 0 : t(frame, paid - 4 + i * 5, paid + 4 + i * 5);
            return (
              <g
                key={n}
                opacity={t(frame, land - DROP, land - 4) * (1 - t(frame, (gone ?? 1e6) + 12, (gone ?? 1e6) + 22))}
                transform={`translate(${slide * (w + 40)} ${tumble * 90}) rotate(${tumble * 14} ${cx} ${y + tallness / 2})`}
              >
                <rect x={cx - w / 2} y={y + 4} width={w} height={tallness - 8} rx={14} fill={leaving ? NAVY : GREY} stroke={leaving ? GREY : "none"} strokeWidth={4} strokeDasharray="10 10" />
                {gold > 0 ? <rect x={cx - w / 2} y={y + 4} width={w * gold} height={tallness - 8} rx={14} fill={GOLD} /> : null}
                <text x={cx} y={y + tallness / 2 + 16} textAnchor="middle" fontFamily="Satoshi" fontWeight={700} fontSize={46} fill={leaving ? GREY : NAVY}>
                  {leaving ? "expired" : `+${per}`}
                </text>
              </g>
            );
          })}
        </g>
        <Draw p={t(frame, start + 14, start + 32, 0, 1, INOUT)} d={`M${cx - w / 2 - 50} ${lineY}H${cx + w / 2 + 50}`} stroke={GOLD} width={6} />
        {rules === "rival" ? (
          <g opacity={t(frame, short, short + 6) * t(frame, START.expire - 8, START.expire + 4, 1, 0)}>
            {/* the coin that isn't there */}
            <rect x={cx - w / 2 + 3} y={lineY + 5} width={w - 6} height={unit - 7} rx={5} fill={GOLD} fillOpacity={0.22 + 0.16 * Math.sin((frame - short) / 5)} />
            <path d={`M${cx - w / 2 - 64} ${lineY}h-18v${unit}h18`} fill="none" stroke={WHITE} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : null}
        {/* the moment it can be spent */}
        {paid !== undefined
          ? [0, 1].map((i) => {
              const p = t(frame, paid + i * 5, paid + 22 + i * 5);
              return <rect key={i} x={cx - w / 2 - p * 60} y={base - 2 * tallness - p * 60} width={w + p * 120} height={2 * tallness + p * 120} rx={14 + p * 50} fill="none" stroke={GOLD} strokeWidth={5 * (1 - p)} opacity={p > 0 ? 1 - p : 0} />;
            })
          : null}
      </Canvas>

      <Label x={label.x + (tall ? 40 : 42)} y={lineY} size={label.size} weight={700} color={GOLD} align="left" opacity={t(frame, said, said + 10) * aside} width={420}>
        {tall ? "to spend" : "needed to spend"}
      </Label>
      {rules === "rival" ? (
        <Label x={cx - w / 2 - 98} y={lineY + unit / 2} size={40} weight={700} align="right" opacity={t(frame, short, short + 6) * t(frame, START.expire - 8, START.expire + 4, 1, 0)} width={300}>
          1 short
        </Label>
      ) : null}

      <div style={{ opacity: aside * t(frame, start + 10, start + 22) }}>
        <Label x={left} y={base - 440} size={tall ? 38 : 40} color={SOFT} width={300}>
          Booking
        </Label>
        <Roll x={left} y={base - 340} size={tall ? 132 : 150} steps={at.map((f, i) => ({ at: f, value: i + 1 }))} />
        <Label x={right} y={base - 440} size={tall ? 38 : 40} color={SOFT} width={300}>
          Coins in hand
        </Label>
        <Roll x={right} y={base - 340} size={tall ? 132 : 150} color={paid !== undefined && frame >= paid ? GOLD : WHITE} steps={counts} />
      </div>
    </Leave>
  );
};
