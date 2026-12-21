"""Composes the film's background score: marimba, a soft pad, bass and a light shaker.

It is written note by note here, so there is no licence to track. It is timed
to the voice: sparse and searching while the problem is told, then it opens up
on the bar where "We built Delhivery Coins" begins, and resolves on the end line.
The film turns it down under the voice (see Film.tsx).

    uv run --with numpy --with soundfile python music.py
then
    npx remotion ffmpeg -y -i public/music.wav -c:a aac -b:a 96k -f mp4 public/music.m4a && rm public/music.wav
"""
import json
from pathlib import Path

import numpy as np
import soundfile as sf

HERE = Path(__file__).parent
RATE = 44100
BPM = 100
BEAT = 60 / BPM
BAR = BEAT * 4

# when each line starts, from the same files the film reads
quiet = json.loads((HERE / "src/quiet.json").read_text())
voice = json.loads((HERE / "src/voice.json").read_text())
starts, at = {}, 0.0
for line in voice:
    at += quiet[line]
    starts[line] = round(at * 30) / 30
    at += voice[line]["length"]
LENGTH = round((at + quiet["tail"]) * 30) / 30
LIFT = starts["built"] - 0.08  # the bar that opens up, a hair before the words
RESULT, END = starts["result"], starts["end"]

out = np.zeros(int((LENGTH + 2) * RATE))


def note(name):
    """'F4' style names to Hz."""
    steps = {"C": -9, "D": -7, "E": -5, "F": -4, "G": -2, "A": 0, "B": 2}
    n = steps[name[0]] + (1 if "#" in name else -1 if name[1] == "b" else 0)
    return 440 * 2 ** ((n + 12 * (int(name[-1]) - 4)) / 12)


def place(sound, t, gain):
    i = int(t * RATE)
    if i < 0:
        sound, i = sound[-i:], 0
    j = min(len(out), i + len(sound))
    if j > i:
        out[i:j] += sound[: j - i] * gain


def env(n, attack, decay):
    t = np.arange(n) / RATE
    return np.minimum(1, t / attack) * np.exp(-t * decay)


def marimba(f, length=1.4):
    n = int(length * RATE)
    t = np.arange(n) / RATE
    tone = np.sin(2 * np.pi * f * t) * np.exp(-t * 3.2) + 0.28 * np.sin(2 * np.pi * f * 4.0 * t) * np.exp(-t * 11) + 0.06 * np.sin(2 * np.pi * f * 9.9 * t) * np.exp(-t * 22)
    return tone * np.minimum(1, t / 0.003)


def pad(freqs, length):
    n = int(length * RATE)
    t = np.arange(n) / RATE
    tone = sum(np.sin(2 * np.pi * f * d * t) for f in freqs for d in (0.998, 1.002))
    shape = np.minimum(1, t / 0.7) * np.minimum(1, (length - t) / 0.9).clip(0)
    return tone * shape / (len(freqs) * 2)


def bass(f, length=1.1):
    n = int(length * RATE)
    t = np.arange(n) / RATE
    return (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t)) * env(n, 0.008, 2.6)


def shaker(length=0.07):
    n = int(length * RATE)
    noise = np.diff(np.random.default_rng(len(out) % 97).standard_normal(n + 1))
    return noise * env(n, 0.004, 55)


# chords as [root, third, fifth, octave]; searching before the lift, bright after
SEARCH = [["D4", "F4", "A4", "D5"], ["Bb3", "D4", "F4", "Bb4"], ["F3", "A3", "C4", "F4"], ["C4", "E4", "G4", "C5"]]
BRIGHT = [["F4", "A4", "C5", "F5"], ["C4", "E4", "G4", "C5"], ["D4", "F4", "A4", "D5"], ["Bb3", "D4", "F4", "Bb4"]]
ROOTS = {"D": "D2", "Bb": "Bb1", "F": "F2", "C": "C2"}
ARP = [0, 2, 1, 2, 3, 2, 1, 2]

# bars are counted from the lift, so it lands on a downbeat
first = -int(np.ceil(LIFT / BAR))
last = int(np.ceil((END - LIFT) / BAR))
for b in range(first, last):
    t0 = LIFT + b * BAR
    after = b >= 0
    chord = [note(n) for n in (BRIGHT if after else SEARCH)[b % 4]]
    root = (BRIGHT if after else SEARCH)[b % 4][0][:-1]
    place(pad(chord[:3], BAR + 0.9), t0, 0.16 if after else 0.13)
    if after:
        for k, i in enumerate(ARP):
            place(marimba(chord[i]), t0 + k * BEAT / 2, 0.30 if k % 2 == 0 else 0.22)
            place(shaker(), t0 + k * BEAT / 2 + BEAT / 4, 0.05)
        place(bass(note(ROOTS[root])), t0, 0.42)
        place(bass(note(ROOTS[root])), t0 + 2 * BEAT, 0.3)
    else:
        for k in (0, 2, 3):
            place(marimba(chord[[0, 1, 2, 3][k]]), t0 + k * BEAT, 0.22)

# a chime as the coin arrives, a rising run under the count, a resolving chord at the end
for k, n in enumerate(["C6", "F6", "A6", "C7"]):
    place(marimba(note(n), 1.6), LIFT + 0.02 + k * 0.07, 0.16)
for k, n in enumerate(["F5", "G5", "A5", "C6", "D6", "F6"]):
    place(marimba(note(n)), RESULT - 0.2 + k * 0.16, 0.14)
end_bar = LIFT + last * BAR
final = [note(n) for n in ["F3", "A3", "C4", "F4"]]
place(pad(final, LENGTH - end_bar + 1.5), end_bar, 0.2)
for k, n in enumerate(["F4", "A4", "C5", "F5"]):
    place(marimba(note(n), 2.5), end_bar + k * 0.09, 0.26)
place(bass(note("F2"), 2.5), end_bar, 0.45)

# fade in, fade out, and level
song = out[: int(LENGTH * RATE)]
t = np.arange(len(song)) / RATE
song *= np.minimum(1, t / 0.4) * np.minimum(1, (LENGTH - t) / 1.6).clip(0)
song *= 0.08 / np.sqrt(np.mean(song**2))
song = np.tanh(song * 1.4) / 1.4
sf.write(HERE / "public/music.wav", song.astype(np.float32), RATE, subtype="PCM_16")
print(f"{LENGTH:.2f} s, lift at {LIFT:.2f} s, peak {np.abs(song).max():.2f}")
