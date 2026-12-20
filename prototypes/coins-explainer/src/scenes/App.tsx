import { Img, staticFile, useCurrentFrame } from "remotion";
import { CUT, on } from "../cues";
import { GOLD, jolt, Label, Leave, NAVY, spring, t, WHITE } from "../kit";
import { layout } from "../layout";

/** A real screen inside the film's own line-drawn phone. */
const Screen = ({ src, x, y, width, p }: { src: string; x: number; y: number; width: number; p: number }) => (
  <div
    style={{
      position: "absolute",
      left: x - width / 2,
      top: y,
      width,
      // the exports end in dark bezel corners, so stop just above them
      height: (width * 770) / 360,
      border: `5px solid ${WHITE}`,
      borderRadius: 44,
      overflow: "hidden",
      backgroundColor: WHITE,
      opacity: Math.min(1, p * 2),
      translate: `0 ${(1 - p) * 260}px`,
    }}
  >
    <Img src={staticFile(src)} style={{ width: "100%", display: "block" }} />
  </div>
);

/** The shipped coin card, cut to its own edge, with its toggle switching on. */
const Card = ({ x, y, width, enter, on }: { x: number; y: number; width: number; enter: number; on: number }) => {
  const k = width / 664;
  return (
    <div
      style={{
        position: "absolute",
        left: x - width / 2,
        top: y - (237 * k) / 2,
        width,
        height: 237 * k,
        borderRadius: 22 * k,
        overflow: "hidden",
        boxShadow: "0 40px 90px -20px rgba(0,0,0,0.65)",
        opacity: Math.min(1, enter * 2),
        translate: `0 ${(1 - enter) * 120}px`,
      }}
    >
      <Img src={staticFile("card.png")} style={{ position: "absolute", left: -18 * k, top: -38 * k, width: 700 * k }} />
      {/* the printed coin is covered, because the travelling one lands there */}
      <div style={{ position: "absolute", left: 24 * k, top: 16 * k, width: 68 * k, height: 74 * k, backgroundColor: WHITE }} />
      <div style={{ position: "absolute", left: 562 * k, top: 17 * k, width: 80 * k, height: 48 * k, backgroundColor: WHITE }} />
      <div
        style={{
          position: "absolute",
          left: 566 * k,
          top: 21 * k,
          width: 72 * k,
          height: 40 * k,
          boxSizing: "border-box",
          borderRadius: 20 * k,
          border: `${2 * k}px solid ${on > 0.5 ? NAVY : "#8f8f8f"}`,
          backgroundColor: `rgba(18,25,38,${on})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            // the thumb stretches as it crosses, the way a switch does
            left: (2 + on * 32 - Math.sin(on * Math.PI) * 5) * k,
            top: 2 * k,
            width: (32 + Math.sin(Math.min(1, on) * Math.PI) * 10) * k,
            height: 32 * k,
            borderRadius: 16 * k,
            backgroundColor: on > 0.5 ? WHITE : "#454545",
          }}
        />
      </div>
    </div>
  );
};

/** Earn it, see it, spend it: the app around the checkout toggle. */
export const AppScene = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const { card } = layout(tall);
  const top = tall ? 130 : 96;
  const height = (237 * card.width) / 664;
  const k = card.width / 664;
  const tap = on("toggle", "toggle") + 4;
  const off = on("toggle", "money");
  const saved = spring(frame, off, 0.42, 0.62);
  const knob = { x: card.x - card.width / 2 + 602 * k, y: card.y - height / 2 + 41 * k };
  const ring = t(frame, tap - 2, tap + 16);

  return (
    <Leave at={CUT.hexagon}>
      <Screen src="landing.png" x={tall ? 300 : 450} y={top} width={310} p={spring(frame, CUT.app + 2, 0.6, 0.9)} />
      <Screen src="hub.png" x={tall ? 780 : 1470} y={top} width={310} p={spring(frame, CUT.app + 7, 0.6, 0.9)} />
      <div style={{ position: "absolute", inset: 0, translate: `0 ${jolt(frame, CUT.app + 31) * 5}px` }}>
        <Card {...card} enter={spring(frame, CUT.app + 4, 0.5, 0.9)} on={Math.min(1, spring(frame, tap, 0.3, 1))} />
      </div>
      <div
        style={{
          position: "absolute",
          left: knob.x - 70,
          top: knob.y - 70,
          width: 140,
          height: 140,
          borderRadius: "50%",
          border: `5px solid ${GOLD}`,
          opacity: ring > 0 ? 1 - ring : 0,
          scale: String(0.5 + ring * 0.6),
        }}
      />
      {/* the saving rises out of the toggle */}
      <div style={{ position: "absolute", inset: 0, opacity: t(frame, off, off + 5), translate: `0 ${(1 - saved) * 90}px` }}>
        <div style={{ position: "absolute", left: card.x + card.width / 2 - 330, top: card.y - height / 2 - 124, width: 290, height: 96, borderRadius: 48, backgroundColor: GOLD }} />
        <Label x={card.x + card.width / 2 - 185} y={card.y - height / 2 - 76} size={54} weight={700} color={NAVY} width={290}>
          ₹26 off
        </Label>
      </div>
    </Leave>
  );
};
