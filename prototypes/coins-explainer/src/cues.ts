import voice from "./voice.json";

export const FPS = 30;
export type Line = keyof typeof voice;

/** The quiet before each line, in seconds: where the pictures get to land. */
const QUIET: Record<Line, number> = {
  shop: 0.9, rival: 0.65, leave: 0.45, check: 1, earn: 0.75, short: 0.5, expire: 1.35, change: 0.95, fixed: 0.9, toggle: 1.15, hexagon: 1.1, result: 1.05, end: 1.1,
};
const TAIL = 1.7;

/** Every line's first frame, worked out from the recording. */
export const START = {} as Record<Line, number>;
let at = 0;
for (const line of Object.keys(QUIET) as Line[]) {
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
  phones: START.rival - 20,
  rules: START.check - 22,
  wallet: START.earn - 20,
  change: START.change - 20,
  fixed: START.fixed - 20,
  app: START.toggle - 22,
  hexagon: START.hexagon - 22,
  result: START.result - 22,
  end: START.end - 24,
};
