import { useCurrentFrame } from "remotion";
import { CUT, end, on } from "../cues";
import { Canvas, GOLD, hex, INOUT, Label, mix, SOFT, t } from "../kit";
import { layout } from "../layout";

const SPENT = 38;

/** A hundred coins earned, thirty-eight of them spent. Those gather into the coin that ends the film. */
export const ResultScene = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const { W, H, grid, end: last } = layout(tall);
  const { cols, cell, x: x0, y: y0 } = grid;
  const land = CUT.result + 22;
  const count = t(frame, on("result", "1.1") - 6, end("result"), 0, SPENT, INOUT);
  const filled = frame < land + 4 ? 0 : Math.max(1, Math.round(count));
  const clear = t(frame, CUT.end, CUT.end + 12, 1, 0);

  return (
    <>
      <Label x={W / 2} y={tall ? 230 : 220} size={tall ? 210 : 220} weight={700} color={GOLD} opacity={t(frame, on("result", "1.1") - 10, on("result", "1.1")) * clear} width={900}>
        {filled}%
      </Label>
      <Label x={W / 2} y={364} size={44} color={SOFT} opacity={t(frame, land + 6, land + 18) * clear} width={900}>
        of all coins earned have been spent
      </Label>
      <Canvas w={W} h={H}>
        {Array.from({ length: 100 }, (_, i) => {
          const c = i % cols;
          const r = Math.floor(i / cols);
          // the row fills outward from where the coin lands
          const seen = land - 4 + Math.sqrt(c * c + r * r) * 1.5;
          const on = i < filled;
          const go = i < SPENT ? t(frame, CUT.end + (i * 7) % 9, CUT.end + 17 + ((i * 7) % 9), 0, 1, INOUT) : 0;
          const x = mix(x0 + c * cell, last.x, go);
          const y = mix(y0 + r * cell, last.y, go);
          return (
            <path
              key={i}
              d={hex(x, y, cell * 0.4 * (0.9 + 0.1 * t(frame, seen, seen + 10)))}
              fill={on ? GOLD : "none"}
              stroke={on ? GOLD : "rgba(255,255,255,0.38)"}
              strokeWidth={4}
              strokeLinejoin="round"
              opacity={t(frame, seen, seen + 8) * (i < SPENT ? (go >= 1 ? 0 : 1) : clear)}
            />
          );
        })}
      </Canvas>
    </>
  );
};
