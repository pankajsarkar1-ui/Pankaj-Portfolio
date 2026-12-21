import { Composition, Freeze } from "remotion";
import { end, LAST } from "./cues";
import "./fonts";
import { Film } from "./Film";

/** The coin in the loop, between the shop and the truck: problem and answer in one frame. */
const Poster = ({ tall }: { tall: boolean }) => (
  <Freeze frame={end("built") + 6}>
    <Film tall={tall} />
  </Freeze>
);

/** One film, two shapes: wide for the case study page, tall for phones and social. */
export const Root = () => (
  <>
    <Composition id="Wide" component={Film} durationInFrames={LAST} fps={30} width={1920} height={1080} defaultProps={{ tall: false }} />
    <Composition id="Tall" component={Film} durationInFrames={LAST} fps={30} width={1080} height={1350} defaultProps={{ tall: true }} />
    {/* full length, since a frame past a composition's end is clamped back to its last one */}
    <Composition id="WidePoster" component={Poster} durationInFrames={LAST} fps={30} width={1920} height={1080} defaultProps={{ tall: false }} />
    <Composition id="TallPoster" component={Poster} durationInFrames={LAST} fps={30} width={1080} height={1350} defaultProps={{ tall: true }} />
  </>
);
