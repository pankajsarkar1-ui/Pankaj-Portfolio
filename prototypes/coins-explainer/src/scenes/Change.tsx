import { useCurrentFrame } from "remotion";
import { CUT, on } from "../cues";
import { Canvas, Draw, GOLD, GREY, INOUT, Label, Leave, SOFT, spring, t } from "../kit";
import { layout } from "../layout";

/** Two numbers struck out as they're named, and what replaced them. The 25 and the 10 are drawn by Carried. */
export const ChangeScene = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const { W, H, change } = layout(tall);
  const { spots, gap } = change;
  const shown = CUT.change + 8;
  const three = on("change", "3");
  const strikes = [three - 12, on("change", "only")];
  const pop = spring(frame, three - 3, 0.35, 0.7);

  return (
    <Leave at={CUT.fixed}>
      {["Coins per ₹100", "Coins needed to spend"].map((text, i) => (
        <Label key={text} x={spots[i].x} y={spots[i].y - 150} size={46} color={SOFT} opacity={t(frame, shown + i * 5, shown + 12 + i * 5)} width={700}>
          {text}
        </Label>
      ))}
      <Label x={spots[0].x - gap} y={spots[0].y + t(frame, shown, shown + 14, 24, 0)} size={200} weight={700} color={GREY} opacity={t(frame, shown, shown + 10) * t(frame, strikes[0], strikes[0] + 12, 1, 0.55)} width={380}>
        2
      </Label>
      <Label x={spots[0].x + gap} y={spots[0].y + (1 - pop) * -50} size={240} weight={700} color={GOLD} opacity={t(frame, three - 3, three + 3)} width={420}>
        3
      </Label>
      <Canvas w={W} h={H}>
        {spots.map((s, i) => {
          const half = i === 0 ? 78 : 136;
          return <Draw key={i} p={t(frame, strikes[i], strikes[i] + 9, 0, 1, INOUT)} width={10} d={`M${s.x - gap - half} ${s.y + 30}L${s.x - gap + half} ${s.y - 26}`} />;
        })}
      </Canvas>
    </Leave>
  );
};
