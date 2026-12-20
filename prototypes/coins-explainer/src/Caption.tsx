import { useCurrentFrame, useVideoConfig } from "remotion";
import { end, type Line, START, words } from "./cues";
import { GOLD, t, WHITE } from "./kit";

/** A spoken line, burned in: each word lights up as it is said. Words in *asterisks* turn gold. */
export const Caption = ({ line }: { line: Line }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const tall = height > width;
  const from = START[line] - 8;
  const to = end(line) + 12;
  if (frame < from || frame > to) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: tall ? 70 : 200,
        right: tall ? 70 : 200,
        top: tall ? 1095 : 872,
        height: tall ? 190 : 150,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontSize: tall ? 60 : 58,
        lineHeight: 1.2,
        fontWeight: 700,
        letterSpacing: "-0.02em",
        textWrap: "balance",
        opacity: t(frame, from, from + 8) * t(frame, to - 6, to, 1, 0),
        translate: `0 ${t(frame, from, from + 12, 18, 0)}px`,
      }}
    >
      <span>
        {words(line).map((word, i) => {
          const said = START[line] + word.from * 30;
          return (
            <span key={i} style={{ color: word.text.includes("*") ? GOLD : WHITE, opacity: t(frame, said - 2, said + 3, 0.3, 1) }}>
              {word.text.replaceAll("*", "")}{" "}
            </span>
          );
        })}
      </span>
    </div>
  );
};
