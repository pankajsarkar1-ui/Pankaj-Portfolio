import { useCurrentFrame } from "remotion";
import { CUT, on } from "../cues";
import { Canvas, CORAL, GOLD, hex, Label, LIME, mix, MINT, MUTED, SKY, spring, t } from "../kit";
import { layout } from "../layout";

/** 1.1 million coins spent, counted up while a field of coins fills from the middle out. */
export const ResultScene = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const { W, H, cx } = layout(tall);
  const from = CUT.result + 8;
  const count = Math.round((1_100_000 * t(frame, from, on("result", "million") + 8)) / 1000) * 1000;

  const cols = tall ? 9 : 17;
  const rows = tall ? 7 : 5;
  const cell = tall ? 92 : 84;
  const r = cell * 0.44;
  const top = tall ? 470 : 470;
  const cells = Array.from({ length: cols * rows }, (_, i) => {
    const c = i % cols;
    const row = Math.floor(i / cols);
    const x = cx + (c - (cols - 1) / 2) * cell + (row % 2 ? cell / 2 : 0) - cell / 4;
    const y = top + row * cell * 0.87;
    return { x, y, d: Math.hypot(x - cx, (y - (top + ((rows - 1) * cell * 0.87) / 2)) * 1.4) };
  });
  const far = Math.max(...cells.map((c) => c.d));

  return (
    <>
      <Label x={cx} y={tall ? 250 : 190} size={tall ? 130 : 140} weight={900} opacity={t(frame, from - 4, from + 4)}>
        {count.toLocaleString("en-US")}
      </Label>
      <Label x={cx} y={tall ? 350 : 290} size={tall ? 44 : 42} weight={600} color={MUTED} opacity={t(frame, from + 4, from + 14)}>
        coins spent
      </Label>
      <Canvas w={W} h={H}>
        {cells.map((c, i) => {
          const at = from + (c.d / far) * 36;
          const p = spring(frame, at, 0.4, 0.66);
          const accent = [CORAL, SKY, MINT, LIME][i % 4];
          const spark = i % 11 === 3;
          return (
            <g key={i} filter="url(#grain)" opacity={Math.min(1, p * 1.8)} transform={`translate(${c.x} ${c.y}) scale(${mix(0.55, 1, p)}) translate(${-c.x} ${-c.y})`}>
              <path d={hex(c.x, c.y, r)} fill={spark ? accent.light : GOLD.deep} />
              <path d={hex(c.x, c.y, r * 0.55)} fill={spark ? accent.deep : GOLD.light} />
            </g>
          );
        })}
      </Canvas>
    </>
  );
};
