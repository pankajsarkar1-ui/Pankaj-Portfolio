import { useCurrentFrame } from "remotion";
import { CUT, on } from "../cues";
import { Canvas, Draw, FAINT, GOLD, INOUT, Label, Leave, SOFT, t } from "../kit";
import { layout } from "../layout";

const RULES = [
  { value: "2", label: "coins per ₹100", at: on("check", "First") },
  { value: "25", label: "coins needed to spend", at: on("check", "we", 1) },
  { value: "30", label: "days until they expire", at: on("check", "work") },
];

/** The rival's coin, taken apart into its three rules. The coin and the 25 are drawn by Carried. */
export const RulesScene = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const { W, H, rules } = layout(tall);
  const { coin, spots, size } = rules;

  return (
    <Leave at={CUT.wallet}>
      <Canvas w={W} h={H}>
        {spots.map((s, i) => (
          <Draw
            key={i}
            p={t(frame, RULES[i].at - 14, RULES[i].at + 2, 0, 1, INOUT)}
            stroke={FAINT}
            width={4}
            d={tall ? `M90 ${s.y - 85}H990` : i === 1 ? `M${s.x} ${coin.y + 150}V${s.y - 96}` : `M${coin.x + (i - 1) * 142} ${coin.y}H${s.x}V${s.y - 96}`}
          />
        ))}
      </Canvas>
      {RULES.map((r, i) => {
        const s = spots[i];
        return (
          <div key={r.label}>
            {i === 1 ? null : (
              <Label x={s.x} y={s.y + t(frame, r.at, r.at + 12, 24, 0)} size={size} weight={700} color={GOLD} opacity={t(frame, r.at, r.at + 8)} width={420}>
                {r.value}
              </Label>
            )}
            <Label x={tall ? 350 : s.x} y={tall ? s.y + 6 : s.y + 118} size={tall ? 46 : 40} color={SOFT} align={tall ? "left" : "center"} opacity={t(frame, r.at + 3, r.at + 13)} width={tall ? 660 : 460}>
              {r.label}
            </Label>
          </div>
        );
      })}
    </Leave>
  );
};
