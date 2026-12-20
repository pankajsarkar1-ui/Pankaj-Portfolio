// Renders both cuts of the film with their voice-over, and a poster for each, straight into the site's public folder.
import { execFileSync } from "node:child_process";

const run = (...args) => execFileSync("npx", ["remotion", ...args], { stdio: "inherit" });
const SITE = "../../public/assets";

run("bundle", "src/index.ts", "--out-dir", "out/bundle");
for (const id of ["Wide", "Tall"]) {
  const cut = id.toLowerCase();
  run("render", "out/bundle", id, `${SITE}/video/coins-explainer-${cut}.mp4`, "--codec=h264", "--crf=19", "--pixel-format=yuv420p", "--color-space=bt709", "--audio-codec=aac", "--audio-bitrate=96k", "--log=error");
  run("still", "out/bundle", `${id}Poster`, `${SITE}/work/coins/explainer-${cut}.jpg`, "--image-format=jpeg", "--jpeg-quality=88", "--log=error");
}
