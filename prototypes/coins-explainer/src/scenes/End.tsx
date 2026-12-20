import { useCurrentFrame } from "remotion";
import { CUT, on, START } from "../cues";
import { Canvas, Coin, GOLD, hex, Label, SOFT, spring, t } from "../kit";
import { layout } from "../layout";

/** The spent coins become one, and the film signs off. */
export const EndScene = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const { W, H, end } = layout(tall);
  const { x, y, size } = end;
  const meet = CUT.end + 16;
  const ring = t(frame, meet + 6, meet + 30);
  const tag = on("end", "Loyalty") - 4;
  return (
    <>
      <Canvas w={W} h={H}>
        <path d={hex(x, y, size * (0.5 + ring * 0.28))} fill="none" stroke={GOLD} strokeWidth={6 * (1 - ring)} opacity={ring > 0 ? 1 - ring : 0} />
      </Canvas>
      <Coin x={x} y={y} size={size * (0.7 + 0.3 * spring(frame, meet, 0.5, 0.55))} opacity={t(frame, meet, meet + 5)} turn={t(frame, meet, meet + 30, 1.5, 0)} />
      <Label x={x} y={y + 270 + t(frame, START.end - 4, START.end + 14, 40, 0)} size={tall ? 112 : 120} weight={700} opacity={t(frame, START.end - 4, START.end + 8)} width={1000}>
        Delhivery Coins
      </Label>
      <Label x={x} y={y + (tall ? 400 : 374) + t(frame, tag, tag + 14, 18, 0)} size={46} color={SOFT} opacity={t(frame, tag, tag + 12)} width={tall ? 760 : 1200}>
        Loyalty that gets redeemed, not just earned.
      </Label>
    </>
  );
};
