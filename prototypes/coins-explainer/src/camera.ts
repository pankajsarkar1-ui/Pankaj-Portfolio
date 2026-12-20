import { on, START } from "./cues";
import { INOUT, t } from "./kit";

/** When the camera is in on the missing coin, from 0 to 1. */
export const closeUp = (frame: number) =>
  t(frame, on("short", "One") - 16, on("short", "One") + 10, 0, 1, INOUT) * t(frame, START.expire - 18, START.expire + 6, 1, 0, INOUT);
