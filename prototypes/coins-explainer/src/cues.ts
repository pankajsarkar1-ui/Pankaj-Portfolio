import quiet from "./quiet.json";
import voice from "./voice.json";

export const FPS = 30;
export type Line = keyof typeof voice;

/**
 * The quiet before each line, in seconds: where the pictures get to land.
 * In its own file so music.py can time the score to the same moments.
 */
const QUIET = quiet as Record<Line | "tail", number>;
const TAIL = QUIET.tail;

/** Every line's first frame, worked out from the recording. */
export const START = {} as Record<Line, number>;
let at = 0;
for (const line of Object.keys(voice) as Line[]) {
  at += QUIET[line];
  START[line] = Math.round(at * FPS);
  at += voice[line].length;
}
export const LAST = Math.round((at + TAIL) * FPS);

export const words = (line: Line) => voice[line].words;
export const end = (line: Line) => START[line] + Math.round(voice[line].length * FPS);

/** The frame a word is spoken on; `nth` picks a repeat. */
export const on = (line: Line, word: string, nth = 0) => {
  const found = voice[line].words.filter((w) => w.text.replaceAll("*", "").replace(/[.,?]$/, "") === word)[nth];
  if (!found) throw new Error(`"${word}" is not in the line "${line}"`);
  return START[line] + Math.round(found.from * FPS);
};

/** Where one scene hands over to the next. */
export const CUT = {
  ask: START.ask - 22,
  earn: START.earn - 22,
  spend: START.spend - 20,
  hexagon: START.hexagon - 22,
  result: START.result - 22,
  end: START.end - 24,
};
