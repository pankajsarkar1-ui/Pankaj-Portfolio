import { useCurrentFrame } from "remotion";
import { CUT, on } from "../cues";
import { Coin, GOLD, Label, mix, MUTED, spring, t } from "../kit";
import { layout } from "../layout";

/** The coin, the name and the line. */
export const EndScene = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const { end } = layout(tall);
  const at = CUT.end + 2;
  const p = spring(frame, at, 0.5, 0.62);
  const ring = t(frame, at + 4, at + 26);
  const line = on("end", "Loyalty");
  return (
    <>
      <div style={{ position: "absolute", left: end.x - end.size / 2, top: end.y - end.size / 2, width: end.size, height: end.size, borderRadius: 999, border: `5px solid ${GOLD.deep}`, opacity: ring > 0 ? 1 - ring : 0, scale: String(1 + ring * 0.5) }} />
      <Coin x={end.x} y={end.y} size={end.size * mix(0.7, 1, p)} opacity={Math.min(1, p * 1.6)} />
      <Label x={end.x} y={end.y + end.size / 2 + 90} size={tall ? 92 : 96} weight={800} opacity={t(frame, at + 8, at + 18)}>
        <span style={{ display: "inline-block", translate: `0 ${t(frame, at + 8, at + 22, 24, 0)}px` }}>Delhivery Coins</span>
      </Label>
      <Label x={end.x} y={end.y + end.size / 2 + (tall ? 190 : 180)} size={tall ? 44 : 42} weight={500} color={MUTED} width={tall ? 900 : 1200} opacity={t(frame, line - 4, line + 8)}>
        Loyalty that gets redeemed, not just earned.
      </Label>
    </>
  );
};
