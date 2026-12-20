import { useCurrentFrame } from "remotion";
import { CUT, on, START } from "./cues";
import { closeUp } from "./camera";
import { carry, Coin, GOLD, GREY, Label, RoundCoin, spring, t } from "./kit";
import { layout } from "./layout";

/** A number that keeps its identity as it moves and changes size. */
const Figure = ({ x, y, size, color, opacity, children }: { x: number; y: number; size: number; color: string; opacity: number; children: string }) => (
  <Label x={x} y={y} size={240} weight={700} color={color} opacity={opacity} scale={size / 240} width={600}>
    {children}
  </Label>
);

/** The four things that travel between scenes, drawn above them all. */
export const Carried = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const l = layout(tall);
  const wide = 1 - closeUp(frame);

  // the rival's coin: tossed up on its phone, then studied, then kept beside the count
  const paid = on("rival", "coins");
  const toss = spring(frame, paid - 4, 0.55, 0.66);
  const rival = carry(frame, { x: l.phones.x[0], y: l.phones.top + 228, size: 180 }, [
    { at: CUT.rules, for: 24, to: l.rules.coin, arc: 40 },
    { at: CUT.wallet, for: 24, to: l.purse, arc: 30 },
  ]);

  // 25: one of the rival's rules, then the line to reach, then the number we changed
  const r25 = on("check", "we", 1);
  const old = l.change.spots[1];
  const n25 = carry(frame, { ...l.rules.spots[1], size: l.rules.size }, [
    { at: CUT.wallet, for: 24, to: l.needed(25) },
    { at: CUT.change, for: 24, to: { x: old.x - l.change.gap, y: old.y, size: 200 } },
  ]);
  const struck = on("change", "only");

  // 10: what replaced it, then the new line to reach
  const r10 = on("change", "10");
  const n10 = carry(frame, { x: old.x + l.change.gap, y: old.y, size: 240 }, [{ at: CUT.fixed, for: 24, to: l.needed(10) }]);

  // our coin: in the shop's hand, on the checkout card, up close, then one of a hundred
  const first = { x: l.grid.x, y: l.grid.y, size: l.grid.cell * 0.9 };
  const ours = carry(frame, l.purse, [
    { at: CUT.app + 6, for: 26, to: l.cardCoin, arc: 60 },
    { at: CUT.hexagon, for: 26, to: { x: l.hexagon.x, y: l.hexagon.y, size: l.hexagon.r * 2.02 } },
    { at: CUT.result, for: 24, to: first },
  ]);
  const flip = on("hexagon", "We");
  const back = on("hexagon", "box");
  const turn =
    t(frame, CUT.app + 6, CUT.app + 32, 0, 2) +
    t(frame, CUT.hexagon, CUT.hexagon + 26, 0, 1) +
    (frame < back ? t(frame, flip - 6, flip + 2, 0, 0.5) : t(frame, back + 2, back + 18, 0.5, 1));
  const hidden = frame >= flip + 2 && frame < back + 2;

  return (
    <>
      {frame >= paid - 4 && frame < CUT.change + 14 ? (
        <RoundCoin
          {...rival}
          y={rival.y + (1 - toss) * 150}
          opacity={t(frame, paid - 4, paid) * t(frame, CUT.change, CUT.change + 10, 1, 0) * wide}
          turn={t(frame, paid - 4, paid + 24, 2.2, 0) + t(frame, CUT.rules, CUT.rules + 30, 0, 1) + t(frame, CUT.wallet, CUT.wallet + 26, 0, 1)}
        />
      ) : null}

      {frame >= r25 && frame < CUT.fixed + 12 ? (
        <Figure {...n25} color={frame < CUT.change + 12 ? GOLD : GREY} opacity={t(frame, r25, r25 + 8) * t(frame, struck, struck + 12, 1, 0.55) * t(frame, CUT.fixed, CUT.fixed + 10, 1, 0)}>
          25
        </Figure>
      ) : null}
      {frame >= r10 - 3 && frame < CUT.app + 12 ? (
        <Figure {...n10} size={n10.size * (0.9 + 0.1 * spring(frame, r10 - 3, 0.35, 0.5))} y={n10.y + (1 - spring(frame, r10 - 3, 0.35, 0.7)) * -50} color={GOLD} opacity={t(frame, r10 - 3, r10 + 3) * t(frame, CUT.app, CUT.app + 10, 1, 0)}>
          10
        </Figure>
      ) : null}

      {frame >= START.fixed - 12 && !hidden ? (
        <Coin {...ours} opacity={t(frame, START.fixed - 12, START.fixed) * t(frame, CUT.result + 24, CUT.result + 34, 1, 0)} turn={turn} />
      ) : null}
    </>
  );
};
