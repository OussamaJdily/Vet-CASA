"""Original soundtrack + sound design for the Casacraft x Scoop promo.
120 BPM deep-house groove in A minor, synthesised from scratch (no samples), with SFX
locked to the picture's events. Writes audio/soundtrack.wav (48 kHz stereo).
"""
import numpy as np, wave, os

SR = 48000
DUR = 38.0
N = int(SR * DUR)
BEAT = 0.5
S16 = BEAT / 4
rng = np.random.default_rng(7)

def T(sec): return np.arange(int(SR * sec)) / SR
def midi(m): return 440.0 * 2 ** ((m - 69) / 12)

def lp(x, fc, order=2):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X / (1 + (f / fc) ** (2 * order)) ** .5, len(x))
def hp(x, fc, order=2):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); f[0] = 1e-9
    return np.fft.irfft(X / (1 + (fc / f) ** (2 * order)) ** .5, len(x))

def sweep_noise(dur, f0, f1, q=1.2, seed=0):
    """band-passed noise whose centre glides f0->f1 (STFT overlap-add)."""
    n = int(SR * dur); x = np.random.default_rng(seed).standard_normal(n + 2048)
    win = np.hanning(2048); hop = 256; out = np.zeros_like(x); norm = np.zeros_like(x)
    freqs = np.fft.rfftfreq(2048, 1 / SR)
    for i, s in enumerate(range(0, n, hop)):
        fr = min(1, s / max(1, n)); fc = f0 * (f1 / f0) ** fr
        g = np.exp(-0.5 * (np.log(np.maximum(freqs, 1) / fc) / (0.35 * q)) ** 2)
        seg = np.fft.irfft(np.fft.rfft(x[s:s + 2048] * win) * g, 2048)
        out[s:s + 2048] += seg * win; norm[s:s + 2048] += win ** 2
    out = out[:n] / np.maximum(norm[:n], 1e-3)
    return out / (np.abs(out).max() + 1e-9)

L = np.zeros(N); R = np.zeros(N)       # music bus
KL = np.zeros(N); KR = np.zeros(N)     # kick bus (not ducked)
SL = np.zeros(N); SRr = np.zeros(N)    # sfx bus
kenv = np.zeros(N)                     # sidechain envelope

def add(bus, sig, t, gain=1.0, pan=0.0):
    i = int(t * SR);
    if i >= N: return
    sig = sig[:N - i] * gain
    l, r = (bus if isinstance(bus, tuple) else (bus, bus))
    l[i:i + len(sig)] += sig * np.cos((pan + 1) * np.pi / 4) * 1.414
    r[i:i + len(sig)] += sig * np.sin((pan + 1) * np.pi / 4) * 1.414
MUS = (L, R); FX = (SL, SRr); KB = (KL, KR)

# ---------- instruments ----------
def kick(big=False):
    t = T(0.55 if not big else 1.4)
    f = 45 + 110 * np.exp(-t * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    env = np.exp(-t * (7 if not big else 2.6))
    k = np.sin(ph) * env
    k = k - lp(k, 38)  # trim sub rumble
    k += 0.25 * np.exp(-t * 300) * rng.standard_normal(len(t))  # click
    return np.tanh(k * 1.6)

def clap():
    t = T(0.3); n = rng.standard_normal(len(t)); env = np.zeros(len(t))
    for d in (0, 0.011, 0.022): env += (t >= d) * np.exp(-(t - d).clip(0) * (90 if d < 0.02 else 18))
    return hp(lp(n * env, 3200), 900) * 0.9

def hat(open_=False):
    t = T(0.25 if open_ else 0.06); n = rng.standard_normal(len(t))
    return hp(n, 7000, 3) * np.exp(-t * (14 if open_ else 70))

def saw(f, t, det=0.0):
    out = np.zeros_like(t)
    for d in (-det, 0, det):
        ph = (t * f * (1 + d)) % 1.0
        out += 2 * ph - 1
    return out / 3

CHORDS = [[57, 60, 64, 67, 71], [53, 57, 60, 64, 67], [48, 55, 59, 62, 64], [55, 59, 62, 64, 69]]
ROOTS = [33, 29, 36, 31]
def stab(ch, dur=0.22, bright=4200):
    t = T(dur); s = sum(saw(midi(m), t, 0.004) for m in ch) / len(ch)
    env = np.exp(-t * 9) * np.minimum(1, t / 0.004)
    return lp(s * env, bright) * 1.2

def pad(ch, dur, bright=1400):
    t = T(dur); s = sum(saw(midi(m), t, 0.006) + 0.6 * np.sin(2 * np.pi * midi(m - 12) * t) for m in ch) / len(ch)
    env = np.minimum(1, t / 0.4) * np.minimum(1, (dur - t) / 0.4)
    return lp(s * env, bright) * 0.5

def bass(note, dur=0.2):
    t = T(dur); f = midi(note)
    s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) + 0.15 * saw(f, t)
    env = np.minimum(1, t / 0.005) * np.exp(-t * 6)
    return np.tanh(s * env * 1.8) * 0.8

def pluck(m, dur=0.35):
    t = T(dur); s = saw(midi(m), t, 0.002) + 0.5 * np.sin(2 * np.pi * midi(m + 12) * t)
    return lp(s * np.exp(-t * 12), 3800) * 0.6

def bell(m, dur=1.2):
    t = T(dur); f = midi(m)
    s = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + 0.25 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 10)
    return s * np.exp(-t * 3.2) * np.minimum(1, t / 0.002)

# ---------- arrangement ----------
def section(t):
    if t < 3: return 'hook'
    if t < 6: return 'dm'
    if t < 8: return 'break'
    if t < 28: return 'main'
    if t < 32: return 'pay'
    return 'end'

stabs = {i: stab(c) for i, c in enumerate(CHORDS)}
stabs_dark = {i: stab(c, bright=2200) for i, c in enumerate(CHORDS)}
KICK = kick(); CLAP = clap(); HC = hat(); HO = hat(True)
ARP = [69, 72, 76, 79, 76, 72, 74, 76]

steps = int(DUR / S16)
for s in range(steps):
    t = s * S16; sec = section(t); pos = s % 16; bar = int(t // 2) % 4
    if sec == 'end' and t >= 34: break
    if sec != 'break':
        if pos % 4 == 0:
            add(KB, KICK, t, 0.7); kenv[int(t * SR):int(t * SR) + int(0.25 * SR)] = np.maximum(kenv[int(t * SR):int(t * SR) + int(0.25 * SR)], np.exp(-T(0.25)[:max(0, min(int(0.25 * SR), N - int(t * SR)))] * 14))
        if sec in ('main', 'pay', 'dm') and pos in (4, 12): add(MUS, CLAP, t, 0.85, 0.05)
        if sec != 'end':
            add(MUS, HC, t, (0.42 if pos % 2 else 0.24) * (1 if sec in ('main', 'pay', 'dm') else 0.6), 0.25)
            if pos in (2, 6, 10, 14) and sec in ('main', 'pay'): add(MUS, HO, t, 0.3, -0.2)
        if pos in (0, 3, 6, 8, 11, 14):
            add(MUS, bass(ROOTS[bar] + (12 if pos == 11 else 0)), t, 0.5)
        if pos in (2, 6, 10, 14) or (pos == 13 and sec == 'pay'):
            add(MUS, (stabs_dark if sec == 'hook' else stabs)[bar], t, 1.25, 0.15 if pos % 4 == 2 else -0.15)
        if sec == 'pay' and pos % 2 == 0: add(MUS, pluck(ARP[(s // 2) % 8]), t, 0.5, 0.4 * np.sin(s))
# break: pad + sub swell
add(MUS, pad(CHORDS[3], 2.0, 1800), 6.0, 2.0)
# end: pad on the tonic + last stab
add(MUS, pad(CHORDS[0], 6.0, 2200), 32.0, 2.0)
add(MUS, stab(CHORDS[0], 0.6, 3000), 36.0, 0.5)

# sidechain pump on music (not on kick itself, approximated: duck everything but kicks lightly)
duck = 1 - 0.45 * kenv
L *= duck; R *= duck

# ---------- SFX ----------
def whoosh(dur, f0, f1, seed=1):
    n = sweep_noise(dur, f0, f1, seed=seed); t = T(dur)[:len(n)]
    env = np.sin(np.pi * np.minimum(1, t / dur)) ** 1.5
    return n * env
def tapclick():
    t = T(0.05); return hp(rng.standard_normal(len(t)), 2500) * np.exp(-t * 160) * 0.8 + np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 90) * 0.5
def pop(f0=420, f1=980):
    t = T(0.09); f = f0 + (f1 - f0) * (t / 0.09); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 38)
def slam():
    k = kick(True)[:int(0.9 * SR)]; n = lp(rng.standard_normal(len(k)), 1800) * np.exp(-T(0.9)[:len(k)] * 12)
    return np.tanh((k + 0.5 * n) * 1.4)
def reverse_swell(dur):
    w = whoosh(dur, 300, 6000, seed=5); t = T(dur)[:len(w)]; return w * (t / dur) ** 2

# hook
for i, t in enumerate([0.0, 0.5, 1.0, 1.5, 2.0]): add(FX, pop(300 + 60 * i, 700 + 80 * i), t, 0.35, -0.5 + 0.25 * i)
add(FX, whoosh(0.5, 400, 4000, 2), 2.5, 0.5)
# DM chaos
for i, t in enumerate([3.15, 3.45, 3.7, 3.95, 4.2, 4.45, 4.65, 4.85]): add(FX, pop(600 + 40 * i, 1300 + 60 * i), t, 0.42, -0.4 + 0.1 * i)
add(FX, pop(500, 1500), 3.3, 0.4, 0.5)
add(FX, whoosh(0.45, 5000, 300, 3), 5.55, 0.6)
# turn
for t, g in ((6.0, .55), (6.25, .6), (6.5, .8)): add(FX, slam(), t, g)
add(FX, reverse_swell(1.1), 6.95, 0.7)
add(FX, whoosh(0.55, 200, 3000, 4), 7.45, 0.5)
add(FX, kick(True), 8.0, 0.9); add(FX, lp(rng.standard_normal(int(SR * 1.2)), 900) * np.exp(-T(1.2) * 4), 8.0, 0.35)
# footage scene transitions
for t, f0, f1 in ((12.65, 300, 5000), (13.0, 5000, 600), (16.68, 3000, 300), (17.0, 300, 4000), (19.65, 600, 8000),
                  (20.0, 4000, 400), (23.05, 300, 2500), (24.15, 300, 5000), (24.5, 5000, 600), (27.62, 2500, 200),
                  (28.0, 300, 4000), (29.85, 400, 6000), (31.45, 300, 5000)):
    add(FX, whoosh(0.4, f0, f1, int(t * 10)), t - 0.05, 0.42)
# taps (real interactions)
for t in (8.25, 9.25, 10.26, 11.27, 12.26, 13.5, 14.5, 15.5, 16.5, 21.5, 22.349, 36.0): add(FX, tapclick(), t - 0.01, 0.75)
for t in (8.25, 9.25, 10.26, 11.27): add(FX, whoosh(0.22, 800, 6000, int(t * 7)), t + 0.05, 0.22)
for i, t in enumerate((13.5, 14.5, 15.5, 16.5)): add(FX, pluck([76, 79, 81, 84][i], 0.4), t + 0.02, 0.3)
# add to bag -> chime, checkout highlight
add(FX, bell(88, 1.0), 22.42, 0.28); add(FX, bell(95, 1.2), 22.55, 0.22)
add(FX, bell(83, 0.8), 23.55, 0.18)
# payoff
for t in (30.25, 30.5): add(FX, slam(), t, 0.55)
for i in range(4): add(FX, pop(350 + 50 * i, 900), 30.3 + i * 0.12, 0.3, -0.5 + i * 0.33)
# end card
add(FX, kick(True), 32.0, 0.85); add(FX, whoosh(0.8, 300, 3000, 9), 32.1, 0.3)
add(FX, bell(93, 1.5), 32.75, 0.25); add(FX, bell(100, 1.3), 32.82, 0.15)
add(FX, whoosh(0.45, 4000, 500, 11), 33.25, 0.3)
add(FX, pop(300, 700), 34.5, 0.4)
add(FX, bell(88, 1.4), 36.05, 0.22)

# ---------- master ----------
mL = L * 0.9 + KL + SL; mR = R * 0.9 + KR + SRr
fade = np.ones(N); fs = int(SR * 2.2); fade[-fs:] = np.linspace(1, 0, fs) ** 2
fi = int(SR * 0.004); fade[:fi] = np.linspace(0, 1, fi)
mL *= fade; mR *= fade
peak = max(np.abs(mL).max(), np.abs(mR).max())
mL = np.tanh(mL / peak * 1.25) / np.tanh(1.25) * 0.93; mR = np.tanh(mR / peak * 1.25) / np.tanh(1.25) * 0.93
out = np.stack([mL, mR], 1)
os.makedirs(os.path.dirname(os.path.abspath(__file__)), exist_ok=True)
with wave.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'soundtrack.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((out * 32767).astype('<i2').tobytes())
print('ok', out.shape)
