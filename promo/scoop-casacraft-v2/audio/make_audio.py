"""Original soundtrack + sound design for the Casacraft case-study film (Scoop), v2 cut.
120 BPM deep-house groove in A minor, synthesised from scratch (no samples), with SFX
locked to the picture's events. Writes audio/soundtrack.wav (48 kHz stereo).
"""
import numpy as np, wave, os

SR = 48000
DUR = 42.0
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
# A min, darker voicings; 0-3 hook groove | 3-5 hits | 5-9 build (logo, case title) | 9-34 main | 34-36.5 break | 36.5-42 end
CHORDS = [[57, 60, 64, 67, 71], [53, 57, 60, 64, 67], [50, 53, 57, 60, 64], [52, 55, 59, 62, 64]]
ROOTS = [33, 29, 26, 28]
def section(t):
    if t < 3: return 'hook'
    if t < 5: return 'hits'
    if t < 9: return 'build'
    if t < 34: return 'main'
    if t < 36.5: return 'break'
    return 'end'
stabs = {i: stab(c, bright=3600) for i, c in enumerate(CHORDS)}
stabs_dark = {i: stab(c, bright=1800) for i, c in enumerate(CHORDS)}
KICK = kick(); CLAP = clap(); HC = hat(); HO = hat(True)
ARP = [69, 72, 76, 79, 76, 72, 74, 76]
steps = int(DUR / S16)
for s in range(steps):
    t = s * S16; sec = section(t); pos = s % 16; bar = int(t // 2) % 4
    if sec in ('hits', 'break'): continue
    if sec == 'end' and t >= 40: break
    full = sec in ('main', 'end')
    if pos % 4 == 0 and not (sec == 'build' and t >= 8.5):
        i0 = int(t * SR); n = max(0, min(int(0.25 * SR), N - i0))
        add(KB, KICK, t, 0.72 if sec != 'build' else 0.5); kenv[i0:i0 + n] = np.maximum(kenv[i0:i0 + n], np.exp(-T(0.25)[:n] * 14))
    if full and pos in (4, 12): add(MUS, CLAP, t, 0.85, 0.05)
    if sec != 'end' or t < 38:
        add(MUS, HC, t, (0.42 if pos % 2 else 0.24) * (1 if full or sec == 'hook' else 0.5), 0.25)
        if pos in (2, 6, 10, 14) and full: add(MUS, HO, t, 0.3, -0.2)
    if pos in (0, 3, 6, 8, 11, 14) and sec != 'build':
        add(MUS, bass(ROOTS[bar] + (12 if pos == 11 else 0)), t, 0.5)
    if pos in (2, 6, 10, 14):
        add(MUS, (stabs if full else stabs_dark)[bar], t, 1.15 if full else 0.8, 0.15 if pos % 4 == 2 else -0.15)
    if sec == 'main' and t >= 27.5 and pos % 2 == 0: add(MUS, pluck(ARP[(s // 2) % 8]), t, 0.45, 0.4 * np.sin(s))
add(MUS, pad(CHORDS[0], 2.0, 1600), 3.0, 1.6)       # under the problem hits
add(MUS, pad(CHORDS[1], 4.0, 2000), 5.0, 1.8)       # build
add(MUS, pad(CHORDS[2], 2.6, 2000), 34.0, 2.0)      # break
add(MUS, pad(CHORDS[0], 5.5, 2400), 36.5, 2.0)      # end
duck = 1 - 0.45 * kenv
L *= duck; R *= duck

# ---------- SFX (locked to picture) ----------
def whoosh(dur, f0, f1, seed=1):
    n = sweep_noise(dur, f0, f1, seed=seed); t = T(dur)[:len(n)]
    return n * np.sin(np.pi * np.minimum(1, t / dur)) ** 1.5
def tapclick():
    t = T(0.05); return hp(rng.standard_normal(len(t)), 2500) * np.exp(-t * 160) * 0.8 + np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 90) * 0.5
def mouseclick():
    t = T(0.04); return hp(rng.standard_normal(len(t)), 3500) * np.exp(-t * 260) * 0.9 + np.sin(2 * np.pi * 3200 * t) * np.exp(-t * 200) * 0.35
def slam():
    k = kick(True)[:int(0.9 * SR)]; n = lp(rng.standard_normal(len(k)), 1800) * np.exp(-T(0.9)[:len(k)] * 12)
    return np.tanh((k + 0.5 * n) * 1.4)
def riser(dur):
    w = whoosh(dur, 250, 7000, seed=5); t = T(dur)[:len(w)]; return w * (t / dur) ** 2
def boom(dur=1.6):
    t = T(dur); return np.sin(2 * np.pi * np.cumsum(38 + 50 * np.exp(-t * 6)) / SR) * np.exp(-t * 2.2) + lp(rng.standard_normal(len(t)), 700) * np.exp(-t * 5) * .3
# hook: real shuffle taps
for t in (0.5, 1.5, 2.5): add(FX, tapclick(), t - 0.01, 0.75)
add(FX, whoosh(0.45, 300, 5000, 2), 2.55, 0.45)
# problem: one hit per word
for i, t in enumerate((3.0, 3.5, 4.0, 4.5)): add(FX, slam(), t, 0.55 + 0.08 * i)
add(FX, whoosh(0.3, 5000, 400, 3), 4.75, 0.4)
# logo assembles + build
add(FX, whoosh(0.45, 300, 3000, 4), 4.95, 0.35)
add(FX, slam(), 5.42, 0.6); add(FX, bell(93, 1.4), 5.45, 0.18)
add(FX, riser(1.5), 5.1, 0.5)
add(FX, whoosh(0.5, 200, 6000, 6), 6.5, 0.6)
add(FX, boom(1.2), 7.0, 0.55)
add(FX, whoosh(0.8, 200, 2500, 7), 7.55, 0.4)
add(FX, riser(1.3), 7.7, 0.55)
add(FX, boom(1.8), 9.0, 0.8); add(FX, kick(True), 9.0, 0.7)
# laptop: real clicks (cursor) + add-the-look chime
for t in (9.5, 10.33, 11.17, 12.0, 12.83, 14.08): add(FX, mouseclick(), t - 0.01, 0.8)
for t in (9.5, 10.33, 11.17, 12.83): add(FX, whoosh(0.22, 900, 6000, int(t * 7)), t + 0.05, 0.2)
add(FX, bell(88, 1.0), 14.15, 0.26); add(FX, bell(95, 1.2), 14.28, 0.2)
# scene moves
for t, f0, f1 in ((14.62, 300, 7000), (15.0, 6000, 500), (18.58, 300, 5000), (19.0, 5000, 600), (22.56, 400, 6000),
                  (23.0, 6000, 500), (25.75, 300, 2500), (27.1, 2500, 250), (27.5, 400, 5000), (30.56, 300, 5000),
                  (31.0, 5000, 500), (33.6, 2500, 250)):
    add(FX, whoosh(0.42, f0, f1, int(t * 10)), t - 0.05, 0.42)
# phone: real taps
for t in (19.5, 20.5, 24.15, 24.9): add(FX, tapclick(), t - 0.01, 0.75)
for i, t in enumerate((19.5, 20.5)): add(FX, pluck([76, 79][i], 0.4), t + 0.02, 0.3)
add(FX, bell(88, 1.0), 24.97, 0.26); add(FX, bell(95, 1.2), 25.1, 0.2)
# payoff break
for t, g in ((34.05, .55), (34.3, .6), (34.55, .8)): add(FX, slam(), t, g)
add(FX, riser(1.5), 35.0, 0.6)
# end card: base rises, plate lands, CTA
add(FX, whoosh(0.6, 200, 3000, 9), 36.5, 0.4)
add(FX, boom(2.0), 37.07, 0.9); add(FX, slam(), 37.07, 0.6); add(FX, bell(93, 1.6), 37.1, 0.2); add(FX, bell(100, 1.4), 37.17, 0.14)
add(FX, whoosh(0.35, 4000, 600, 11), 38.05, 0.3)
for t in (39.5, 41.0): add(FX, tapclick(), t, 0.6); add(FX, bell(88, 1.0), t + 0.04, 0.16)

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
