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

SOUNDS = {"beepclick": beepclick, "bang": bang, "ring": ring, "buzz": buzz, "ding": ding, "tick": tick, "heart": heart, "freeze": freeze, "cough": cough, "whoosh": whoosh}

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
