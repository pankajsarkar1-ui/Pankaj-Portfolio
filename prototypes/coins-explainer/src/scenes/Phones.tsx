import { useCurrentFrame } from "remotion";
import { CUT, on } from "../cues";
import { Canvas, FAINT, GOLD, INOUT, jolt, Label, Leave, Parcel, SOFT, spring, t } from "../kit";
import { layout } from "../layout";

/** The regulars leave one by one, then in a hurry. */
const LEAVING = [0, 15, 24, 31].map((late) => on("leave", "regulars") + late);
const FLIGHT = 24;

/** The same booking on two apps: one pays coins back, the other pays nothing. */
export const PhonesScene = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const { W, H, phones } = layout(tall);
  const { w, h, top, x: cx } = phones;
  const pan = t(frame, CUT.phones, CUT.phones + 28, 1, 0, INOUT);
  const coins = on("rival", "coins");
  const nothing = on("rival", "nothing");
  const given = spring(frame, coins + 6, 0.4, 0.65);
  // each arrival nudges the rival's phone
  const nudge = LEAVING.reduce((sum, at) => sum + jolt(frame, at + FLIGHT - 3, 4) * -12, 0);

  return (
    <Leave at={CUT.rules}>
      <div style={{ position: "absolute", inset: 0, translate: `${pan * W}px 0` }}>
        <Canvas w={W} h={H}>
          {cx.map((x, i) => (
            <g key={x} transform={`translate(${x - w / 2 + (i === 0 ? nudge : 0)} ${top})`}>
              <path d={`M44 0H${w - 44}Q${w} 0 ${w} 44V${h - 44}Q${w} ${h} ${w - 44} ${h}H44Q0 ${h} 0 ${h - 44}V44Q0 0 44 0Z`} fill="none" stroke="#fff" strokeWidth={5} />
              <path d={`M${w / 2 - 34} 34H${w / 2 + 34}`} stroke={FAINT} strokeWidth={8} strokeLinecap="round" />
              <path d={`M36 ${h - 96}H${w - 36}`} stroke={FAINT} strokeWidth={4} strokeLinecap="round" />
              {i === 1 ? (
                <circle cx={w / 2} cy={228} r={83} fill="none" stroke={SOFT} strokeWidth={5} strokeDasharray="3 17.3" strokeLinecap="round" opacity={t(frame, nothing - 14, nothing - 4)} />
              ) : null}
            </g>
          ))}
        </Canvas>
        {["A rival app", "Delhivery"].map((name, i) => (
          <div key={name}>
            <Label x={cx[i]} y={top - 60} size={44} weight={700} width={420}>
              {name}
            </Label>
            <Label x={cx[i]} y={top + h - 54} size={36} color={SOFT} width={300}>
              Trip done, ₹300
            </Label>
          </div>
        ))}
        <Label x={cx[0]} y={top + 392 + (1 - given) * 30} size={68} weight={700} color={GOLD} opacity={t(frame, coins + 6, coins + 12)} width={300}>
          +6 coins
        </Label>
        <Label x={cx[1]} y={top + 392} size={68} weight={700} color={SOFT} opacity={t(frame, nothing, nothing + 8)} width={300}>
          Nothing
        </Label>
        <Canvas w={W} h={H}>
          {LEAVING.map((at, i) => {
            const go = t(frame, at, at + FLIGHT, 0, 1, INOUT);
            const x = cx[1] - w / 2 + (cx[0] - cx[1] + w) * go;
            const y = top + h * 0.5 - Math.sin(go * Math.PI) * (tall ? 70 : 150 - i * 18);
            return <Parcel key={i} cx={x} cy={y} r={34} rotate={-go * 360} opacity={t(frame, at, at + 4) * t(frame, at + FLIGHT - 4, at + FLIGHT, 1, 0)} />;
          })}
        </Canvas>
      </div>
    </Leave>
  );
};
