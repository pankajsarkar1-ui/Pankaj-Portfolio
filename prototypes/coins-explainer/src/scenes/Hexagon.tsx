import { useCurrentFrame } from "remotion";
import { CUT, on } from "../cues";
import { boxFaces, Canvas, Coin, Draw, GOLD, hex, INOUT, KRAFT, Label, MUTED, SKY, spring, t } from "../kit";
import { layout } from "../layout";

/** Why a hexagon: a box seen from its corner, its outline, and the coin. */
export const HexagonScene = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const { hexagon, W, H } = layout(tall);
  const { x: cx, y: cy, r } = hexagon;
  const start = CUT.hexagon + 4;
  const trace = on("hexagon", "outline") - 4;
  const flip = on("hexagon", "box") + 2;

  // the box's top face and the strip of tape over it, closed at its cut end
  const at = (a: number, k = 1) => [cx + r * k * Math.cos((a * Math.PI) / 180), cy + r * k * Math.sin((a * Math.PI) / 180)] as const;
  const mid = (a: readonly [number, number], b: readonly [number, number], k: number) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k] as const;
  const [top, right, left, centre] = [at(-90), at(-30), at(210), [cx, cy] as const];
  const [a0, b0, a1, b1] = [mid(left, top, 0.42), mid(centre, right, 0.42), mid(left, top, 0.58), mid(centre, right, 0.58)];
  const drop = r * 0.3;
  const faces = boxFaces(cx, cy, r);
  const tape = `M${a0[0]} ${a0[1]}L${b0[0]} ${b0[1]}v${drop}L${b1[0]} ${b1[1] + drop}V${b1[1]}L${a1[0]} ${a1[1]}Z`;

  const inner = t(frame, trace, trace + 14, 1, 0);
  const turn = t(frame, flip - 8, flip + 10, 0, 1, INOUT);
  const edge = Math.abs(Math.cos(turn * Math.PI));

  return (
    <>
      <div style={{ position: "absolute", inset: 0, transformOrigin: `${cx}px ${cy}px`, scale: `${turn < 0.5 ? Math.max(0.03, edge) : 1} 1`, opacity: turn < 0.5 ? 1 : 0 }}>
        <Canvas w={W} h={H}>
          {/* the box, face by face, then filled flat as its outline */}
          <g filter="url(#grain)">
            <g opacity={inner} transform={`translate(0 ${(1 - spring(frame, start, 0.55, 0.75)) * 50})`}>
              <path d={faces.left} fill={KRAFT.mid} opacity={t(frame, start, start + 10)} />
              <path d={faces.right} fill={KRAFT.deep} opacity={t(frame, start + 4, start + 14)} />
              <path d={faces.top} fill={KRAFT.light} opacity={t(frame, start + 8, start + 18)} />
              <path d={tape} fill={SKY.light} opacity={t(frame, start + 16, start + 26)} />
            </g>
            <path d={hex(cx, cy, r)} fill={GOLD.light} opacity={t(frame, trace + 6, trace + 18)} />
          </g>
          <Draw p={t(frame, trace, trace + 18, 0, 1, INOUT)} d={hex(cx, cy, r)} width={14} stroke={GOLD.deep} />
        </Canvas>
      </div>
      <Coin x={cx} y={cy} size={r * 2.05} opacity={turn >= 0.5 ? 1 : 0} turn={1 - turn} />

      {[
        { text: "A box", from: start + 6, to: trace - 4 },
        { text: "Its outline", from: trace + 2, to: flip - 6 },
        { text: "The coin", from: flip + 6, to: 1e6 },
      ].map((s) => (
        <Label key={s.text} x={cx} y={cy - r - (tall ? 80 : 66)} size={44} weight={700} color={MUTED} opacity={t(frame, s.from, s.from + 8) * t(frame, s.to, s.to + 6, 1, 0)}>
          <span style={{ display: "inline-block", translate: `0 ${t(frame, s.from, s.from + 12, 16, 0)}px` }}>{s.text}</span>
        </Label>
      ))}
    </>
  );
};
