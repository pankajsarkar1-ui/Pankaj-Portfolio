import { useCurrentFrame } from "remotion";
import { on } from "../cues";
import { boxEdges, Canvas, Draw, GOLD, hex, INOUT, Label, SOFT, t, WHITE } from "../kit";
import { layout } from "../layout";

/** The coin turns over to show a box, its outline is traced, and it turns back. The coin is drawn by Carried. */
export const HexagonScene = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const { W, H, hexagon } = layout(tall);
  const { x: cx, y: cy, r } = hexagon;
  const flip = on("hexagon", "We") + 2;
  const boxes = on("hexagon", "boxes");
  const trace = on("hexagon", "outline") - 4;
  const back = on("hexagon", "box") + 2;

  const inner = t(frame, trace, trace + 14, 1, 0);
  const face = frame < back ? t(frame, flip, flip + 10, 0, 1) : t(frame, back - 8, back, 1, 0);
  const edge = frame < back - 8 ? Math.sin((face * Math.PI) / 2) : Math.sin((t(frame, back - 8, back, 1, 0) * Math.PI) / 2);

  // the strip of tape across the top face and down the side
  const at = (a: number, k: number) => [cx + r * k * Math.cos((a * Math.PI) / 180), cy + r * k * Math.sin((a * Math.PI) / 180)] as const;
  const mid = (a: readonly [number, number], b: readonly [number, number], k: number) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k] as const;
  const [top, right, left, centre] = [at(-90, 1), at(-30, 1), at(210, 1), [cx, cy] as const];
  const tape = [0.42, 0.58].map((k) => [mid(left, top, k), mid(centre, right, k)] as const);
  const drop = r * 0.3;

  return (
    <>
      <div style={{ position: "absolute", inset: 0, transformOrigin: `${cx}px ${cy}px`, transform: `scaleX(${edge})`, opacity: frame >= flip && frame < back ? 1 : 0 }}>
        <Canvas w={W} h={H}>
          <path d={hex(cx, cy, r)} fill={GOLD} opacity={t(frame, trace + 10, trace + 20) * 0.16} />
          <path d={hex(cx, cy, r)} fill="none" stroke={WHITE} strokeWidth={6} strokeLinejoin="round" />
          <g opacity={inner}>
            <Draw p={t(frame, flip + 4, flip + 18, 0, 1, INOUT)} d={boxEdges(cx, cy, r)} width={6} />
            {/* one closed strip, so it ends in a cut edge on the side and no line stops mid-face */}
            <Draw
              p={t(frame, boxes - 4, boxes + 14, 0, 1, INOUT)}
              d={`M${tape[0][0][0]} ${tape[0][0][1]}L${tape[0][1][0]} ${tape[0][1][1]}v${drop}L${tape[1][1][0]} ${tape[1][1][1] + drop}V${tape[1][1][1]}L${tape[1][0][0]} ${tape[1][0][1]}Z`}
              width={5}
              stroke={SOFT}
            />
          </g>
          <Draw p={t(frame, trace, trace + 18, 0, 1, INOUT)} d={hex(cx, cy, r)} width={16} stroke={GOLD} />
        </Canvas>
      </div>

      {[
        { text: "A box", from: boxes - 6, to: trace - 4 },
        { text: "Its outline", from: trace + 2, to: back - 4 },
        { text: "The coin", from: back + 6, to: 1e6 },
      ].map((s) => (
        <Label key={s.text} x={cx} y={cy - r - (tall ? 90 : 74)} size={46} weight={700} color={SOFT} opacity={t(frame, s.from, s.from + 8) * t(frame, s.to, s.to + 6, 1, 0)}>
          {s.text}
        </Label>
      ))}
    </>
  );
};
