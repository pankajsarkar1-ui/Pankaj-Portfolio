# The Delhivery Coins film

The 30-second explainer at the top of `/work/delhivery-coins`, made with [Remotion](https://www.remotion.dev). It gives the context: shops that book once and don't come back, the question of how to keep them, and Delhivery Coins as the answer. Flat, grainy shapes on warm paper, with no outlines, in coral, teal, lime, mustard and slate blue. It has a voice-over, and the captions are part of the picture, so it also works muted.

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

- `src/cues.ts` turns those timings into frames. Every movement is tied to a spoken word (`on("short", "One")`), so a new recording re-times the film by itself. The pause before each line is set in `src/quiet.json`.
- To use a human voice instead, replace the clips in `public/voice/` and update the word times in `src/voice.json`.

## The score

`music.py` composes the background music note by note (marimba, a soft pad, bass and a shaker), so there is no licence to track. It reads the same timings as the film: sparse while the problem is told, opening up on the bar where "We built Delhivery Coins" begins, resolving on the end line. `Film.tsx` turns it down while the voice speaks. To use a licensed track instead, replace `public/music.m4a`.

```bash
uv run --with numpy --with soundfile python music.py
npx remotion ffmpeg -y -i public/music.wav -c:a aac -b:a 96k -f mp4 public/music.m4a && rm public/music.wav
```

The pauses before each line are in `src/quiet.json`, which both the film and the score read.

## Where things are

- `src/Film.tsx` holds the running order and the coin that travels from the loop to the jar to the checkout; `src/scenes/` has one file per scene. The street, the question and the coin's arrival are one scene, so nothing cuts away.
- `src/kit.tsx` has the colours, shared drawings (shop, truck, parcel, coin), easing and springs; `src/layout.ts` has positions that more than one scene uses.
- Fonts come from the site's `src/app/fonts`. The four images in `public/` are cut from the site's own screens.
- The figures and lines also appear on the page. If one changes here, change it in `src/content/delhiveryCoins.ts` too (`problem.film.script` is what screen readers get).
