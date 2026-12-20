"""Records the film's voice-over with Kokoro (open model, Apache 2.0), one clip per line.

Writes public/voice/<id>.wav and src/voice.json, which holds each word's start
and end in seconds. The film reads its whole timing from that file.

    uv run --with kokoro-onnx --with soundfile python voice.py <folder with kokoro-v1.0.onnx and voices-v1.0.bin>
"""
import json, re, sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

HERE = Path(__file__).parent
MODEL = Path(sys.argv[1])
VOICE, LANG, SPEED = "af_heart", "en-us", 0.96
SENTENCE_GAP, RMS = 0.30, 0.14

# Words in *asterisks* are gold in the caption. SAY is how a written word is spoken.
LINES = {
    "shop": "Every week, a small shop books a truck with us. ₹300 a trip.",
    "rival": "A rival app gave *coins* on every trip. We gave nothing.",
    "leave": "So our regulars began booking there.",
    "check": "Should we copy its coins? First, we checked if they work.",
    "earn": "A ₹300 trip earns 6 coins. You need 25 to spend any.",
    "short": "By its fifth booking, the shop holds 24. *One* *coin* *short.*",
    "expire": "Then the oldest coins expire. 24 again. And again.",
    "change": "So we changed *two* *numbers.* 3 coins per ₹100, and only 10 to spend.",
    "fixed": "Now the same shop can spend by its *third* *booking.*",
    "toggle": "At checkout, one *toggle* turns coins into money off.",
    "hexagon": "Why a *hexagon?* We move boxes, and that's the outline of a box.",
    "result": "So far, *1.1* *million* coins have been spent.",
    "end": "Delhivery Coins. Loyalty that gets redeemed, not just earned.",
}
SAY = {"₹300": "three hundred rupee", "₹100": "hundred rupees", "1.1": "one point one", "24": "twenty four", "25": "twenty five", "10": "ten", "3": "three", "6": "six"}
SAY_IN = {("shop", "₹300"): "three hundred rupees"}
PHONEMES = {"Delhivery": "dˈɛlivəɹi"}

kokoro = Kokoro(str(MODEL / "kokoro-v1.0.onnx"), str(MODEL / "voices-v1.0.bin"))


def spoken(line, word):
    core = word.replace("*", "").rstrip(".,?")
    return SAY_IN.get((line, core)) or SAY.get(core, core)


def phones(text):
    return PHONEMES.get(text) or kokoro.tokenizer.phonemize(text, LANG).strip()


def quiet_runs(audio, rate):
    """Silent stretches inside a sentence, as (start, end) seconds."""
    hop = int(rate * 0.01)
    level = np.array([np.sqrt(np.mean(audio[i : i + hop] ** 2)) for i in range(0, len(audio) - hop, hop)])
    still, runs, start = level < level.max() * 0.04, [], None
    for i, s in enumerate([*still, False]):
        if s and start is None:
            start = i
        elif not s and start is not None:
            runs.append((start * 0.01, i * 0.01))
            start = None
    return [r for r in runs if r[0] > 0.05 and r[1] < len(audio) / rate - 0.05]


def trim(audio, rate):
    loud = np.where(np.abs(audio) > 0.012)[0]
    return audio[max(0, loud[0] - int(0.02 * rate)) : loud[-1] + int(0.06 * rate)]


(HERE / "public/voice").mkdir(parents=True, exist_ok=True)
out = {}
for name, text in LINES.items():
    clips, words, at = [], [], 0.0
    for sentence in re.split(r"(?<=[.?]\*)\s|(?<=[.?])\s", text):
        tokens = sentence.split()
        say = " ".join(spoken(name, w) + ("," if w.strip("*").endswith(",") else "") for w in tokens) + ("?" if "?" in sentence else ".")
        ph = kokoro.tokenizer.phonemize(say, LANG)
        for w, p in PHONEMES.items():
            ph = ph.replace(kokoro.tokenizer.phonemize(w, LANG).strip(), p)
        audio, rate = kokoro.create(ph, voice=VOICE, speed=SPEED, lang=LANG, is_phonemes=True)
        audio = trim(np.asarray(audio, dtype=np.float32), rate)
        length = len(audio) / rate

        # clauses meet at the longest silences; words share a clause by how long they are to say
        clauses, current = [], []
        for w in tokens:
            current.append(w)
            if w.strip("*").endswith(","):
                clauses.append(current)
                current = []
        clauses.append(current)
        rests = sorted(sorted(quiet_runs(audio, rate), key=lambda r: r[0] - r[1])[: len(clauses) - 1])
        if len(rests) == len(clauses) - 1:
            edges = list(zip([0.0] + [r[1] for r in rests], [r[0] for r in rests] + [length - 0.05]))
        else:
            clauses, edges = [tokens], [(0.0, length - 0.05)]
        for clause, (a, b) in zip(clauses, edges):
            size = [len(re.sub(r"[ˈˌ ː]", "", phones(spoken(name, w)))) + 0.6 for w in clause]
            t = a
            for w, s in zip(clause, size):
                d = (b - a) * s / sum(size)
                words.append({"text": w, "from": round(at + t, 3), "to": round(at + t + d, 3)})
                t += d
        clips.append(audio)
        clips.append(np.zeros(int(SENTENCE_GAP * rate), dtype=np.float32))
        at += length + SENTENCE_GAP
        print(f"{name:8} {length:5.2f}s rests={len(rests)} {ph}")
    joined = np.concatenate(clips[:-1])
    active = joined[np.abs(joined) > 0.01]
    joined = joined * (RMS / np.sqrt(np.mean(active**2)))
    joined = np.tanh(joined / 0.9) * 0.9
    sf.write(HERE / f"public/voice/{name}.wav", joined, rate, subtype="PCM_16")
    out[name] = {"length": round(len(joined) / rate, 3), "words": words}
(HERE / "src/voice.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n")
print("total speech", round(sum(v["length"] for v in out.values()), 2))
