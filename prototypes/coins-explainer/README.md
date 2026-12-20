# The Delhivery Coins film

The one-minute explainer at the top of `/work/delhivery-coins`, made with [Remotion](https://www.remotion.dev). It has a voice-over, and the captions are part of the picture, so it also works muted.

There are two cuts of the same film: **Wide** (1920×1080) for larger screens and **Tall** (1080×1350) for phones.

```bash
npm install
npm run studio   # preview and scrub
npm run render   # writes both cuts and their posters into the site's public/assets
```

## How the timing works

- `voice.py` records the voice-over with [Kokoro](https://github.com/thewh1teagle/kokoro-onnx) (open model, Apache 2.0), one clip per line, into `public/voice/`. It also writes `src/voice.json`: when each word starts and ends. The model files (`kokoro-v1.0.onnx`, `voices-v1.0.bin`) are not in the repo; download them from the kokoro-onnx releases and pass their folder:

  ```bash
  uv run --with kokoro-onnx --with soundfile python voice.py <model folder>
  ```

- `src/cues.ts` turns those timings into frames. Every movement is tied to a spoken word (`on("short", "One")`), so a new recording re-times the film by itself. The pause before each line is set there too.
- To use a human voice instead, replace the clips in `public/voice/` and update the word times in `src/voice.json`.

## Where things are

- `src/Film.tsx` holds the running order and the camera; `src/scenes/` has one file per scene.
- `src/Carried.tsx` draws the four things that travel between scenes, so nothing cuts to black: the rival's coin, the 25, the 10 and our coin.
- `src/kit.tsx` has the shared shapes, easing and springs; `src/layout.ts` has positions that more than one scene uses.
- Fonts come from the site's `src/app/fonts`. The four images in `public/` are cut from the site's own screens.
- The figures and lines also appear on the page. If one changes here, change it in `src/content/delhiveryCoins.ts` too (`problem.film.script` is what screen readers get).
- The checkout toggle is switched on in the film only; the app's screens show it off, which is how it starts.
