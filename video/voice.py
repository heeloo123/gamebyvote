"""Voiceover and sound effects for an episode.

Usage: python3 voice.py <episode> <seconds> <out.wav>

Reads `voice` ([{t, text, voice?, speed?}]) and `sfx` ([{t, sound}]) from episodes/<episode>/episode.json
and writes one mono 24 kHz track. Speech is Kokoro TTS (open weights, Apache-2.0), run locally;
the model files are downloaded once into tts/ (git-ignored). Default voice: am_michael (Mochi, the host).
make_reel.sh mixes this track over the music and ducks the music under the voice.
"""
import json, sys, urllib.request
from pathlib import Path
import numpy as np
import soundfile as sf

VIDEO = Path(__file__).resolve().parent
TTS = VIDEO / "tts"
SR = 24000
MODEL_URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
FILES = {"kokoro.onnx": "kokoro-v1.0.int8.onnx", "voices.bin": "voices-v1.0.bin"}
DEFAULT_VOICE = "am_michael"

def ensure_model():
    TTS.mkdir(exist_ok=True)
    for local, remote in FILES.items():
        if not (TTS / local).exists():
            print(f"downloading {remote} ...")
            urllib.request.urlretrieve(MODEL_URL + remote, TTS / local)

def beepclick():
    """Kelvin's signature sound: two calculator beeps and a register click."""
    t = np.arange(int(SR * 0.06)) / SR
    beep = (np.sign(np.sin(2 * np.pi * 1760 * t)) * 0.25 * np.exp(-t * 30)).astype(np.float32)
    gap = np.zeros(int(SR * 0.05), np.float32)
    rng = np.random.default_rng(3)
    n = int(SR * 0.03)
    click = (rng.uniform(-1, 1, n) * np.exp(-np.arange(n) / (SR * 0.004)) * 0.6).astype(np.float32)
    return np.concatenate([beep, gap, beep, gap, click])

def _t(sec): return np.arange(int(SR * sec)) / SR

def ring():
    """Phone ringing: a two-tone trill, twice."""
    t = _t(0.42); tone = (np.sin(2 * np.pi * 1300 * t) + np.sin(2 * np.pi * 1650 * t)) * (np.sin(2 * np.pi * 22 * t) > 0) * 0.16
    return np.concatenate([tone, np.zeros(int(SR * .18)), tone]).astype(np.float32)

def buzz():
    """Phone vibrating on a desk."""
    t = _t(0.45); return (np.sign(np.sin(2 * np.pi * 150 * t)) * 0.18 * (0.6 + 0.4 * np.sin(2 * np.pi * 30 * t))).astype(np.float32)

def ding():
    """Message notification: two soft notes."""
    out = []
    for f in (1318, 1976):
        t = _t(0.22); out.append(np.sin(2 * np.pi * f * t) * np.exp(-t * 12) * 0.35)
    return np.concatenate(out).astype(np.float32)

def cough():
    """Cartoon cough: a voiced burst and a breathy noise burst, twice."""
    rng = np.random.default_rng(7); out = []
    for d, g in ((.17, 1.0), (.22, .75)):
        t = _t(d); n = rng.uniform(-1, 1, len(t)); n = np.convolve(n, np.ones(5) / 5, "same") - np.convolve(n, np.ones(41) / 41, "same")
        ph = 2 * np.pi * np.cumsum(190 - 420 * t) / SR
        v = np.tanh(3 * np.sin(ph) + 1.5 * np.sin(ph * 3)) * np.sin(2 * np.pi * 620 * t)
        env = np.minimum(1, t / .008) * np.exp(-t * 15); out += [(n * 1.1 + v * .35) * env * g * .8, np.zeros(int(SR * .03))]
    return np.concatenate(out).astype(np.float32)

def whoosh():
    """Cloth falling: a swell of low noise and a soft thud."""
    t = _t(0.55); n = np.convolve(np.random.default_rng(5).uniform(-1, 1, len(t)), np.ones(14) / 14, "same")
    thud = np.where(t > .4, np.sin(2 * np.pi * 75 * t) * np.exp(-np.maximum(0, t - .4) * 28) * .5, 0)
    return (n * np.sin(np.pi * t / .55) * .8 + thud).astype(np.float32)

def _noise(n, k, seed):
    return np.convolve(np.random.default_rng(seed).uniform(-1, 1, n), np.ones(k) / k, "same")

def shower():
    """4.4 s of quiet running water with a few plops."""
    t = _t(4.4); n = (_noise(len(t), 3, 1) - _noise(len(t), 25, 1)) * .10
    for i, at in enumerate(np.arange(.2, 4.2, .37)):
        u = np.maximum(0, t - at); n += np.where(t > at, np.sin(2 * np.pi * (420 + 90 * (i % 3) + 900 * u) * u) * np.exp(-u * 38) * .14, 0)
    return (n * np.minimum(1, (4.4 - t) / .1)).astype(np.float32)

def flood():
    """2.7 s rush of water: a hiss over a low rumble that swells and stays."""
    t = _t(2.7); hiss = _noise(len(t), 4, 2) - _noise(len(t), 40, 2); low = _noise(len(t), 90, 3) * 3
    return ((hiss * .3 + low * .35) * np.minimum(1, t / .12) * (1 + .25 * np.sin(2 * np.pi * 3.1 * t)) * np.minimum(1, (2.7 - t) / .05)).astype(np.float32)

def scream():
    """1.75 s cartoon "aaaah": a buzzy tone through two vowel resonances, with a wobble."""
    t = _t(1.75); f = 430 + 90 * np.minimum(1, t / .25) + 28 * np.sin(2 * np.pi * 7.5 * t); ph = 2 * np.pi * np.cumsum(f) / SR
    v = sum(np.sin(ph * k) * (np.exp(-((k * 520 - 950) / 420) ** 2) + .6 * np.exp(-((k * 520 - 1500) / 450) ** 2) + .15 / k) for k in range(1, 9))
    return (np.tanh(v * 1.1) * .34 * np.minimum(1, t / .05) * np.minimum(1, (1.75 - t) / .06)).astype(np.float32)

def crash():
    """Wall smash: thud, rubble, a few clinks."""
    t = _t(0.75); n = _noise(len(t), 6, 4) * np.exp(-t * 9) * 1.6 + np.sin(2 * np.pi * (90 - 40 * t) * t) * np.exp(-t * 11)
    for at, f in ((.22, 900), (.34, 1250), (.47, 760)):
        u = np.maximum(0, t - at); n += np.where(t > at, np.sin(2 * np.pi * f * u) * np.exp(-u * 45) * .3, 0)
    return (np.tanh(n * 1.3) * .85).astype(np.float32)

def drip():
    t = _t(0.16); return (np.sin(2 * np.pi * (700 + 3200 * t) * t) * np.exp(-t * 30) * .5).astype(np.float32)

def tada():
    """Small brass-like fanfare: two short notes and a held chord."""
    out = np.zeros(int(SR * 1.25), np.float32)
    for at, d, fs in ((0, .11, (392, 494)), (.14, .11, (392, 494)), (.28, .9, (523, 659, 784))):
        t = _t(d); e = np.minimum(1, t / .015) * np.exp(-t * 2.6) * np.minimum(1, (d - t) / .04)
        a = sum(np.sin(2 * np.pi * f * k * t) / k for f in fs for k in (1, 2, 3, 4, 5)) * e * .13; i = int(at * SR); out[i:i + len(a)] += a
    return np.tanh(out * 1.2).astype(np.float32)

def squeak():
    """Wet mop on a floor."""
    t = _t(.26); f = 900 + 500 * np.sin(np.pi * t / .26); return ((np.sin(2 * np.pi * np.cumsum(f) / SR) * .16 + _noise(len(t), 5, 9) * .25) * np.sin(np.pi * t / .26)).astype(np.float32)

def swoon():
    """Rising harp run with a little shimmer: love at first sight."""
    out = np.zeros(int(SR * 1.3), np.float32)
    for i, m in enumerate((60, 64, 67, 71, 72, 76, 79, 83, 84)):
        t = _t(.7); f = 440 * 2 ** ((m - 69) / 12); a = (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 6) * .051; j = int(i * .06 * SR); n = min(len(a), len(out) - j); out[j:j + n] += a[:n]
    return out

def serenade():
    """3.4 s of soft plucked waltz for the dinner (original)."""
    out = np.zeros(int(SR * 3.5), np.float32)
    def pluck(at, m, g, k=5):
        t = _t(.6); f = 440 * 2 ** ((m - 69) / 12); a = sum(np.sin(2 * np.pi * f * h * t) / h ** 1.5 for h in (1, 2, 3, 4)) * np.exp(-t * k) * g; j = int(at * SR); n = min(len(a), len(out) - j)
        if n > 0: out[j:j + n] += a[:n]
    for bar, (root, chord) in enumerate(((45, (60, 64)), (50, (62, 65)), (40, (59, 64)), (45, (60, 64)))):
        b = bar * .84; pluck(b, root, .13, 4); [pluck(b + q, m, .055) for q in (.28, .56) for m in chord]
    for at, m in ((0, 76), (.56, 74), (.84, 77), (1.4, 76), (1.68, 74), (1.96, 71), (2.24, 68), (2.52, 69)): pluck(at, m, .09, 4)
    return out * .4 * np.minimum(1, (3.5 - _t(3.5)[:len(out)]) / .2).astype(np.float32)

def quack():
    t = _t(0.2); ph = 2 * np.pi * np.cumsum(330 - 500 * t) / SR
    return (np.tanh(sum(np.sin(ph * k) for k in range(1, 7))) * np.sin(2 * np.pi * 1100 * t) * np.sin(np.pi * t / .2) * .45).astype(np.float32)

def tick():
    """Countdown tick."""
    t = _t(0.05); return (np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 90) * 0.5).astype(np.float32)

def heart():
    """Heartbeat: lub-dub."""
    def thump(f, a):
        t = _t(0.12); return np.sin(2 * np.pi * f * t) * np.exp(-t * 28) * a
    return np.concatenate([thump(55, .9), np.zeros(int(SR * .1)), thump(48, .7)]).astype(np.float32)

def freeze():
    """Record-scratch style stop for the freeze frame."""
    t = _t(0.25); rng = np.random.default_rng(7)
    return (rng.uniform(-1, 1, len(t)) * np.exp(-t * 14) * 0.35 + np.sin(2 * np.pi * (900 - 2400 * t) * t) * np.exp(-t * 10) * 0.3).astype(np.float32)

def bang():
    """Door slam: low thump + a burst of noise."""
    t = _t(0.45); rng = np.random.default_rng(3)
    return (np.sin(2 * np.pi * 60 * t) * np.exp(-t * 9) * .9 + rng.uniform(-1, 1, len(t)) * np.exp(-t * 30) * .5).astype(np.float32)

SOUNDS = {"beepclick": beepclick, "bang": bang, "ring": ring, "buzz": buzz, "ding": ding, "tick": tick, "heart": heart, "freeze": freeze, "cough": cough, "whoosh": whoosh, "shower": shower, "flood": flood, "scream": scream, "crash": crash, "drip": drip, "quack": quack, "tada": tada, "squeak": squeak, "swoon": swoon, "serenade": serenade}

def main(name, seconds, out_path):
    ep = json.loads((VIDEO / "episodes" / name / "episode.json").read_text())
    out = np.zeros(int(SR * seconds), np.float32)
    def put(t, a):
        i = int(t * SR)
        if i < len(out):
            out[i:i + len(a)] += a[: len(out) - i]
    if ep.get("voice"):
        ensure_model()
        from kokoro_onnx import Kokoro
        k = Kokoro(str(TTS / "kokoro.onnx"), str(TTS / "voices.bin"))
        for line in ep["voice"]:
            a, sr = k.create(line["text"], voice=line.get("voice", DEFAULT_VOICE), speed=line.get("speed", 1.05), lang="en-us")
            assert sr == SR
            if line.get("pitch"):  # cartoon voice: 1.3 = higher and proportionally shorter (slow the speed to compensate)
                a = np.interp(np.arange(0, len(a), line["pitch"]), np.arange(len(a)), a)
            end = line["t"] + len(a) / SR
            print(f"{line['t']:5.2f}-{end:5.2f}s  {line['text']}")
            put(line["t"], a.astype(np.float32))
    for s in ep.get("sfx", []):
        put(s["t"], SOUNDS[s["sound"]]())
    sf.write(out_path, out, SR)
    print(f"wrote {out_path}")

if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit("usage: python3 voice.py <episode> <seconds> <out.wav>")
    main(sys.argv[1], float(sys.argv[2]), sys.argv[3])
