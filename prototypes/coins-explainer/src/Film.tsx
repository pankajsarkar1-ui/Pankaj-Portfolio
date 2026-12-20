import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Caption } from "./Caption";
import { closeUp } from "./camera";
import { Carried } from "./Carried";
import { CUT, end, LAST, type Line, START } from "./cues";
import { mix, NAVY } from "./kit";
import { layout } from "./layout";
import { AppScene } from "./scenes/App";
import { ChangeScene } from "./scenes/Change";
import { EndScene } from "./scenes/End";
import { HexagonScene } from "./scenes/Hexagon";
import { PhonesScene } from "./scenes/Phones";
import { ResultScene } from "./scenes/Result";
import { RulesScene } from "./scenes/Rules";
import { ShopScene } from "./scenes/Shop";
import { WalletScene } from "./scenes/Wallet";

/**
 * The case study as a one-minute film. Nothing fades to black: the rival's coin,
 * the number 25, the number 10 and our own coin each travel from one scene into
 * the next (see Carried). All timing comes from the voice-over, through cues.ts,
 * and every figure matches src/content/delhiveryCoins.ts.
 */
export const Film = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const l = layout(tall);
  const during = (from: number, to: number) => frame >= from && frame < to;

  // the push in on the one-coin gap
  const close = closeUp(frame);
  const zoom = mix(1, tall ? 1.5 : 2.1, close);
  const aim = { x: mix(l.cx, l.cx - (tall ? 46 : 60), close), y: mix(l.H / 2, l.wallet.base - 24.5 * l.wallet.unit, close) };
  const seat = mix(l.H / 2, tall ? 560 : 440, close);

  return (
    <AbsoluteFill style={{ backgroundColor: NAVY, fontFamily: "Satoshi, sans-serif" }}>
      <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${l.cx - aim.x * zoom}px, ${seat - aim.y * zoom}px) scale(${zoom})` }}>
        {during(0, CUT.phones + 30) ? <ShopScene tall={tall} /> : null}
        {during(CUT.phones, CUT.rules + 16) ? <PhonesScene tall={tall} /> : null}
        {during(CUT.rules, CUT.wallet + 16) ? <RulesScene tall={tall} /> : null}
        {during(CUT.wallet, CUT.change + 16) ? <WalletScene tall={tall} rules="rival" /> : null}
        {during(CUT.change, CUT.fixed + 16) ? <ChangeScene tall={tall} /> : null}
        {during(CUT.fixed, CUT.app + 16) ? <WalletScene tall={tall} rules="ours" /> : null}
        {during(CUT.app, CUT.hexagon + 16) ? <AppScene tall={tall} /> : null}
        {during(CUT.hexagon, CUT.result) ? <HexagonScene tall={tall} /> : null}
        {during(CUT.result, CUT.end + 30) ? <ResultScene tall={tall} /> : null}
        {during(CUT.end, LAST) ? <EndScene tall={tall} /> : null}
        <Carried tall={tall} />
      </AbsoluteFill>

      {/* keeps the captions clear when the camera is in close */}
      <AbsoluteFill style={{ opacity: close, background: `linear-gradient(transparent ${tall ? 70 : 66}%, ${NAVY} ${tall ? 80 : 80}%)` }} />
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
