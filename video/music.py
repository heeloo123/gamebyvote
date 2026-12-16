"""Original chiptune background track (royalty-free, generated from scratch).

Usage: python3 music.py SECONDS OUT.wav [chiptune|lofi|drama|hype]
Cheerful I-vi-IV-V loop in C major: square-wave lead, triangle bass, square arpeggio, noise hi-hats.
"""
import sys, wave
import numpy as np

SR = 44100
BPM = 112
BEAT = 60 / BPM
STEP = BEAT / 4                      # 16th note

def note_hz(n):                      # MIDI note number -> Hz
    return 440.0 * 2 ** ((n - 69) / 12)

def square(f, t, duty=0.5):
    return np.where((t * f) % 1.0 < duty, 1.0, -1.0)

def triangle(f, t):
    return 2 * np.abs(2 * ((t * f) % 1.0) - 1) - 1

def env(n, attack=0.005, release=0.06):
    e = np.ones(n)
    a, r = int(attack * SR), int(release * SR)
    if a: e[:a] = np.linspace(0, 1, a)
    if r and r < n: e[-r:] = np.linspace(1, 0, r)
    return e

def render(seconds):
    total = int(seconds * SR)
    mix = np.zeros(total + SR)
    chords = [(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [53, 57, 60]), (43, [55, 59, 62])]   # C Am F G
    # 16 sixteenths per bar; lead motif per bar (None = rest), MIDI notes in C major pentatonic
    motifs = [
        [72, None, 76, None, 79, None, 76, 74, 72, None, None, None, 74, None, 76, None],
        [76, None, 72, None, 69, None, 72, None, 74, None, 72, None, None, None, None, None],
        [72, None, 69, None, 72, None, 74, 76, 77, None, 76, None, 74, None, 72, None],
        [74, None, 76, None, 79, None, 81, None, 79, None, None, None, 76, None, 74, None],
    ]
    bar = 0
    pos = 0.0
    while pos < seconds:
        bass, triad = chords[bar % 4]
        motif = motifs[bar % 4] if bar >= 1 else [None] * 16       # first bar: no melody (intro)
        for s in range(16):
            t0 = pos + s * STEP
            i0 = int(t0 * SR)
            if i0 >= total: break
            n = int(STEP * SR)
            t = np.arange(n) / SR
            # arpeggio (soft 12.5% duty square)
            arp = triad[s % 3] + 12
            mix[i0:i0 + n] += 0.07 * square(note_hz(arp), t, 0.125) * env(n, release=0.03)
            # bass on quarter notes, octave bounce
            if s % 4 == 0:
                nb = int(BEAT * SR)
                tb = np.arange(nb) / SR
                b = bass + (12 if s % 8 == 4 else 0)
                mix[i0:i0 + nb] += 0.22 * triangle(note_hz(b), tb) * env(nb, release=0.08)
            # hi-hat on off-beats
            if s % 2 == 1:
                nh = int(0.03 * SR)
                mix[i0:i0 + nh] += 0.05 * np.random.uniform(-1, 1, nh) * np.linspace(1, 0, nh)
            # lead
            m = motif[s]
            if m is not None:
                nl = int(STEP * 2 * SR)
                tl = np.arange(nl) / SR
                vib = 1 + 0.004 * np.sin(2 * np.pi * 6 * tl)
                mix[i0:i0 + nl] += 0.12 * square(note_hz(m) * vib, tl, 0.25) * env(nl, release=0.05)
        pos += 16 * STEP
        bar += 1
    out = mix[:total]
    fade = int(0.8 * SR)
    out[-fade:] *= np.linspace(1, 0, fade)
    out[:int(0.05 * SR)] *= np.linspace(0, 1, int(0.05 * SR))
    out = out / max(1e-9, np.abs(out).max()) * 0.8
    return out

# ---------- more styles (all original, generated from scratch) ----------
def sine(f, t): return np.sin(2 * np.pi * f * t)

def _drum(mix, i0, kind, total):
    if kind == 'kick':
        n = int(0.25 * SR); t = np.arange(n) / SR; f = 110 * np.exp(-t * 18) + 45
        seg = 0.9 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
    elif kind == 'snare':
        n = int(0.18 * SR); t = np.arange(n) / SR; seg = 0.35 * np.random.uniform(-1, 1, n) * np.exp(-t * 22) + 0.2 * sine(190, t) * np.exp(-t * 30)
    else:  # hat
        n = int(0.04 * SR); seg = 0.08 * np.random.uniform(-1, 1, n) * np.linspace(1, 0, n)
    e = min(total, i0 + len(seg)); mix[i0:e] += seg[:e - i0]

def render_style(seconds, style):
    """lofi: slow jazzy keys + soft beat + vinyl hiss · drama: minor pulse + booms · hype: fast synth-pop + four-on-the-floor."""
    total = int(seconds * SR); mix = np.zeros(total + 8 * SR)
    cfg = {'lofi': (78, [(50, [62, 65, 69, 72]), (55, [62, 65, 67, 71]), (48, [60, 64, 67, 71]), (45, [60, 64, 67, 69])]),
           'drama': (96, [(45, [57, 60, 64]), (41, [57, 60, 65]), (43, [55, 59, 62]), (40, [56, 59, 64])]),
           'hype': (128, [(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [60, 64, 69]), (41, [60, 65, 69])])}[style]
    bpm, chords = cfg; beat = 60 / bpm; step = beat / 4; pos = 0.0; bar = 0
    while pos < seconds:
        bass, triad = chords[bar % 4]
        for s in range(16):
            t0 = pos + s * step; i0 = int(t0 * SR)
            if i0 >= total: break
            if style == 'lofi':
                if s == 0:                                   # soft electric-piano chord, whole bar
                    n = int(16 * step * SR); t = np.arange(n) / SR; e = np.exp(-t * 1.2)
                    for nn in triad: mix[i0:i0 + n] += 0.06 * (sine(note_hz(nn), t) + .3 * sine(note_hz(nn) * 2, t)) * e
                if s % 4 == 0:
                    nb = int(beat * SR); tb = np.arange(nb) / SR; mix[i0:i0 + nb] += 0.18 * sine(note_hz(bass), tb) * np.exp(-tb * 3)
                if s in (0, 7, 10): _drum(mix, i0, 'kick', total)
                if s in (4, 12): _drum(mix, i0, 'snare', total)
                if s % 2 == 0: _drum(mix, i0, 'hat', total)
            elif style == 'drama':
                n = int(step * SR); t = np.arange(n) / SR
                mix[i0:i0 + n] += 0.09 * square(note_hz(bass + 12), t, .5) * env(n, release=.02)       # 16th-note pulse
                if s == 0:
                    nn = int(16 * step * SR); tt = np.arange(nn) / SR
                    for x in triad: mix[i0:i0 + nn] += 0.05 * triangle(note_hz(x), tt)
                    _drum(mix, i0, 'kick', total)
                if s == 8 and bar % 2 == 1: _drum(mix, i0, 'snare', total)
            else:  # hype
                if s % 4 == 0: _drum(mix, i0, 'kick', total)
                if s in (4, 12): _drum(mix, i0, 'snare', total)
                if s % 2 == 1: _drum(mix, i0, 'hat', total)
                n = int(step * SR); t = np.arange(n) / SR
                mix[i0:i0 + n] += 0.07 * square(note_hz(triad[s % 3] + 12), t, .25) * env(n, release=.02)
                if s % 2 == 0:
                    nb = int(2 * step * SR); tb = np.arange(nb) / SR; mix[i0:i0 + nb] += 0.16 * square(note_hz(bass), tb, .5) * env(nb, release=.03)
        pos += 16 * step; bar += 1
    if style == 'lofi': mix[:total] += 0.012 * np.random.uniform(-1, 1, total)      # vinyl hiss
    out = mix[:total]; fade = int(0.8 * SR); out[-fade:] *= np.linspace(1, 0, fade)
    return out / max(1e-9, np.abs(out).max()) * 0.8

if __name__ == "__main__":
    np.random.seed(3)
    secs, path = float(sys.argv[1]), sys.argv[2]
    style = sys.argv[3] if len(sys.argv) > 3 else 'chiptune'          # chiptune | lofi | drama | hype
    audio = ((render(secs) if style == 'chiptune' else render_style(secs, style)) * 32767).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(audio.tobytes())
    print(f"wrote {path} ({secs:.1f}s)")
