import { continueRender, delayRender } from "remotion";
// The site's own files, so the film and the page can't drift apart.
import black from "../../../src/app/fonts/Satoshi-Black.woff2";
import bold from "../../../src/app/fonts/Satoshi-Bold.woff2";
import medium from "../../../src/app/fonts/Satoshi-Medium.woff2";
import regular from "../../../src/app/fonts/Satoshi-Regular.woff2";

const WEIGHTS = { 400: regular, 500: medium, 700: bold, 900: black };

const handle = delayRender("Loading Satoshi");
Promise.all(Object.entries(WEIGHTS).map(([weight, url]) => new FontFace("Satoshi", `url(${url}) format("woff2")`, { weight }).load())).then((faces) => {
  // FontFaceSet.add is missing from the DOM types this TypeScript version ships
  faces.forEach((face) => (document.fonts as unknown as Set<FontFace>).add(face));
  continueRender(handle);
});
