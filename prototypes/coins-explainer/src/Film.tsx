import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Caption } from "./Caption";
import { CUT, end, LAST, type Line, on, START } from "./cues";
import { BG, carry, Coin, mix, PaperGrain, spring, t } from "./kit";
import { layout } from "./layout";
import { EarnScene } from "./scenes/Earn";
import { EndScene } from "./scenes/End";
import { HexagonScene } from "./scenes/Hexagon";
import { ResultScene } from "./scenes/Result";
import { StreetScene } from "./scenes/Street";

/**
 * The case study's context as a short film: shops that book once and don't
 * come back, the question of how to keep them, and Delhivery Coins as the
 * answer. All timing comes from the voice-over, through cues.ts.
 */
/** 1 while the voice speaks, 0 in the gaps, eased in and out over a few frames. */
const speaking = (f: number) =>
  Math.max(0, ...(Object.keys(START) as Line[]).map((line) => t(f, START[line] - 6, START[line] + 2) * t(f, end(line) + 2, end(line) + 14, 1, 0)));

export const Film = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const l = layout(tall);
  const during = (from: number, to: number) => frame >= from && frame < to;

  // the coin arrives in the loop, then goes to the jar, then onto the checkout
  const arrive = on("built", "Delhivery") - 6;
  const grow = spring(frame, arrive, 0.5, 0.6);
  const coin = carry(frame, { x: l.loop.x, y: l.loop.y, size: l.loop.coin }, [
    { at: CUT.earn + 2, for: 22, to: l.jarCoin, arc: 60 },
    { at: CUT.spend + 8, for: 20, to: l.cardCoin, arc: 80 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: BG, fontFamily: "Satoshi, sans-serif" }}>
      {during(0, CUT.earn + 16) ? <StreetScene tall={tall} /> : null}
      {during(CUT.earn, CUT.hexagon + 16) ? <EarnScene tall={tall} /> : null}
      {during(CUT.hexagon, CUT.result + 2) ? <HexagonScene tall={tall} /> : null}
      {during(CUT.result, CUT.end + 2) ? <ResultScene tall={tall} /> : null}
      {during(CUT.end, LAST) ? <EndScene tall={tall} /> : null}
      {during(arrive, CUT.hexagon + 14) ? (
        <Coin
          x={coin.x}
          y={coin.y + t(frame, CUT.hexagon, CUT.hexagon + 14, 0, 70)}
          size={coin.size * (frame < CUT.earn ? mix(0.6, 1, grow) : 1)}
          opacity={Math.min(1, grow * 1.6) * t(frame, CUT.hexagon, CUT.hexagon + 14, 1, 0)}
          turn={t(frame, arrive, arrive + 14) * 2}
        />
      ) : null}

      <PaperGrain w={l.W} h={l.H} />

      {/* the score, turned down while the voice speaks */}
      <Audio src={staticFile("music.m4a")} volume={(f) => 0.9 - 0.55 * speaking(f)} />
      {(Object.keys(START) as Line[]).map((line) => (
        <div key={line}>
          {line === "end" ? null : <Caption line={line} />}
          <Sequence name={line} from={START[line]} durationInFrames={end(line) - START[line] + 4} layout="none">
            <Audio src={staticFile(`voice/${line}.wav`)} />
          </Sequence>
        </div>
      ))}
    </AbsoluteFill>
  );
};
