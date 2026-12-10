# Trilha eletronica original sintetizada (sem direitos autorais de terceiros).
# 96 BPM, construcao 0-4s, drop exatamente em 4.0s, acentos em cada corte de cena.
import numpy as np, wave, sys, os
SR = 44100; DUR = 35.0; N = int(SR * DUR)
rng = np.random.default_rng(7)
t_all = np.arange(N) / SR
BEAT = 60 / 96          # 0.625 s
DROP = 4.0
CUTS = [6.5, 10.25, 12.75, 15.25, 17.75, 20.25, 22.75, 25.25, 27.75, 30.25]
END_HIT = 32.75

def env_exp(n, tau): return np.exp(-np.arange(n) / (tau * SR))
def add(buf, x, t0, g=1.0):
    i = int(t0 * SR);
    if i >= len(buf): return
    x = x[: len(buf) - i]; buf[i:i + len(x)] += g * x
def lp(x, a):  # passa-baixa de 1 polo (a pode ser vetor)
    y = np.empty_like(x); s = 0.0; a = np.broadcast_to(a, x.shape)
    for i in range(len(x)): s += a[i] * (x[i] - s); y[i] = s
    return y
def lp_fast(x, a):
    from scipy.signal import lfilter
    return lfilter([a], [1, a - 1], x)
try:
    import scipy  # noqa
    LP = lp_fast
except Exception:
    LP = lambda x, a: lp(x, np.full(len(x), a))

def saw(f, n, ph=0): t = np.arange(n) / SR; return 2 * ((f * t + ph) % 1) - 1
def note(m): return 440 * 2 ** ((m - 69) / 12)

music = np.zeros((N, 2)); sfx = np.zeros((N, 2))
def st(x, pan=0.0): return np.stack([x * (1 - max(0, pan)), x * (1 + min(0, pan))], 1)

# ---------- progressao (Am - F - C - G), 1 acorde por compasso de 2.5s apos o drop
prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
roots = [45, 41, 36, 43]

# ---------- PAD (toda a musica), filtro abrindo na construcao
def pad(t0, t1, chord, g, cutoff):
    n = int((t1 - t0) * SR); x = np.zeros(n)
    for m in chord:
        for d in (-0.08, 0.0, 0.08):
            x += saw(note(m) * 2 ** (d / 12), n, rng.random())
    x = LP(x / 9, cutoff)
    a = np.minimum(1, np.arange(n) / (0.05 * SR)) * np.minimum(1, (n - np.arange(n)) / (0.08 * SR))
    return x * a * g
# construcao: Am sustentado com filtro abrindo
n4 = int(DROP * SR); b = np.zeros(n4)
for m in [57, 60, 64, 69]:
    for d in (-0.1, 0.1): b += saw(note(m) * 2 ** (d / 12), n4, rng.random())
b /= 8; cut = np.linspace(0.01, 0.25, n4) ** 1.6
b = lp(b, cut) * np.linspace(0.2, 1, n4)
music[:n4] += st(b * 0.35)
for k in range(12):
    t0 = DROP + k * 2.5
    if t0 >= DUR: break
    music[int(t0 * SR):int(t0 * SR) + int(2.5 * SR)] += st(pad(t0, t0 + 2.5, prog[k % 4], 0.22, 0.08))[: max(0, N - int(t0 * SR))]

# ---------- RISER de ruido + tique acelerando (0-4s)
n = int(3.85 * SR); noise = rng.standard_normal(n)
r = lp(noise, np.linspace(0.005, 0.5, n) ** 2) * np.linspace(0, 1, n) ** 2.5
add(music[:, 0], r * 0.5, 0.0); add(music[:, 1], r * 0.5, 0.0)
tk = 0.12; t = 0.4
while t < 3.8:
    n2 = int(0.03 * SR); c = rng.standard_normal(n2) * env_exp(n2, 0.006)
    c = c - LP(c, 0.3); g = 0.08 + 0.25 * (t / 4)
    add(music[:, 0], c * g, t); add(music[:, 1], c * g, t)
    t += BEAT / (1 if t < 1.6 else 2 if t < 2.85 else 4)
# sub "puxada" antes do drop
n = int(0.3 * SR); tt = np.arange(n) / SR
sw = np.sin(2 * np.pi * np.cumsum(np.linspace(40, 180, n)) / SR) * np.linspace(0, 1, n) ** 2
add(music[:, 0], sw * 0.25, 3.62); add(music[:, 1], sw * 0.25, 3.62)

# ---------- BATERIA (meio tempo, 96 BPM)
def kick():
    n = int(0.5 * SR); tt = np.arange(n) / SR
    f = 45 + 120 * np.exp(-tt * 28); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) * np.exp(-tt * 6.5); x[: int(0.004 * SR)] += rng.standard_normal(int(0.004 * SR)) * 0.4
    return np.tanh(x * 1.6)
def snare():
    n = int(0.35 * SR); tt = np.arange(n) / SR
    nz = rng.standard_normal(n); nz = nz - LP(nz, 0.15)
    return (nz * np.exp(-tt * 14) * 0.7 + np.sin(2 * np.pi * 190 * tt) * np.exp(-tt * 25) * 0.5)
def hat(op=False):
    n = int((0.18 if op else 0.05) * SR); nz = rng.standard_normal(n); nz = nz - LP(nz, 0.6)
    return nz * env_exp(n, 0.05 if op else 0.012) * 0.35
K, S = kick(), snare()
step = BEAT / 4; t = DROP; i = 0
kick_pat = {0, 7, 10}; snare_pat = {8}
while t < 34.6:
    s16 = i % 16
    bar = int((t - DROP) // 2.5)
    final = t >= 30.25
    if s16 in kick_pat or (final and s16 in (0, 8) and t > END_HIT): add(music[:, 0], K, t, 0.95); add(music[:, 1], K, t, 0.95)
    if s16 in snare_pat: add(music[:, 0], S, t, 0.55); add(music[:, 1], S, t, 0.55)
    hv = (0.5 if s16 % 4 == 2 else 0.28) * (0.6 + 0.4 * rng.random())
    if not (30.0 < t < END_HIT):
        h = hat(s16 % 8 == 6); add(music[:, 0], h * hv, t, 0.9); add(music[:, 1], h * hv, t, 0.7)
    t += step; i += 1

# ---------- 808 / baixo
for k in range(12):
    t0 = DROP + k * 2.5
    if t0 >= 34.5: break
    for off, ln in [(0, 1.1), (7 * step, 0.5), (10 * step, 1.0)]:
        n = int(ln * SR); tt = np.arange(n) / SR
        f = note(roots[k % 4] - 12) * (1 + 0.5 * np.exp(-tt * 40))
        x = np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-tt * 2.2)
        x *= np.minimum(1, (n - np.arange(n)) / (0.02 * SR))
        add(music[:, 0], x * 0.33, t0 + off); add(music[:, 1], x * 0.33, t0 + off)

# ---------- ARPEJO (plucks em semicolcheias)
for k in range(11):
    t0 = DROP + k * 2.5
    ch = prog[k % 4]; seq = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 24, ch[2] + 12, ch[0] + 24, ch[1] + 12, ch[2] + 24]
    for j in range(16):
        tt0 = t0 + j * step
        if tt0 > 30.1: break
        n = int(0.22 * SR); x = saw(note(seq[j % 8]), n) + 0.5 * saw(note(seq[j % 8]) * 1.005, n)
        x = LP(x, 0.18) * env_exp(n, 0.07)
        pan = 0.5 if j % 2 else -0.5
        add(music[:, 0], x * 0.09 * (1 - pan * 0.6), tt0); add(music[:, 1], x * 0.09 * (1 + pan * 0.6), tt0)
        # eco
        add(music[:, 0], x * 0.035, tt0 + 3 * step); add(music[:, 1], x * 0.045, tt0 + 3 * step)

# ---------- FINAL: lead sustentado + acorde grande
n = int((DUR - END_HIT) * SR)
for m in [57, 64, 69, 72, 76]:
    x = saw(note(m), n, rng.random()) + saw(note(m) * 1.004, n, rng.random())
    x = LP(x, 0.12) * env_exp(n, 1.2) * np.minimum(1, np.arange(n) / 400)
    add(music[:, 0], x * 0.05, END_HIT); add(music[:, 1], x * 0.05, END_HIT)

# ---------- SFX (impactos, whooshes, blips) -> faixa separada
def impact(g=1.0, big=False):
    n = int((2.5 if big else 1.0) * SR); tt = np.arange(n) / SR
    f = 30 + 90 * np.exp(-tt * 9); boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * (1.6 if big else 4))
    nz = rng.standard_normal(n); crash = (nz - LP(nz, 0.2)) * np.exp(-tt * (2.5 if big else 7)) * 0.35
    return np.tanh((boom * 1.3 + crash) * g)
def whoosh(ln=0.45, up=True):
    n = int(ln * SR); nz = rng.standard_normal(n)
    a = np.linspace(0.02, 0.4, n) if up else np.linspace(0.4, 0.02, n)
    x = lp(nz, a ** 1.5); x = x - LP(x, 0.02)
    return x * np.sin(np.pi * np.linspace(0, 1, n)) ** 2 * 0.9
def blip(f=1800):
    n = int(0.12 * SR); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * f * tt * (1 + 2 * tt)) * np.exp(-tt * 30) * 0.25
im = impact(1.0, True); add(sfx[:, 0], im, DROP, 0.9); add(sfx[:, 1], im, DROP, 0.9)
w = whoosh(0.5); add(sfx[:, 0], w, DROP - 0.5, 0.5); add(sfx[:, 1], w, DROP - 0.5, 0.5)
for c in CUTS:
    w = whoosh(0.4); add(sfx[:, 0], w, c - 0.3, 0.45); add(sfx[:, 1], w[::-1] * 0 + w, c - 0.3, 0.38)
    im = impact(0.6); add(sfx[:, 0], im, c, 0.35); add(sfx[:, 1], im, c, 0.35)
    bl = blip(1600 + 300 * (CUTS.index(c) % 3)); add(sfx[:, 0], bl, c + 0.12, 0.6); add(sfx[:, 1], bl, c + 0.17, 0.6)
im = impact(1.0, True); add(sfx[:, 0], im, END_HIT, 0.8); add(sfx[:, 1], im, END_HIT, 0.8)
# toques sincronizados com os taps da interface (leves)
for tt in (8.95, 13.55, 13.85, 16.25, 16.55, 19.6, 29.0):
    bl = blip(2600); add(sfx[:, 0], bl, tt, 0.35); add(sfx[:, 1], bl, tt, 0.35)

def finish(x, fade_out=1.2):
    n = len(x); fo = int(fade_out * SR); x[n - fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
    x = np.tanh(x * 1.1); x /= np.max(np.abs(x)) + 1e-9; return x * 0.93
def save(path, x):
    y = (np.clip(x, -1, 1) * 32767).astype('<i2')
    with wave.open(path, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
os.makedirs('audio', exist_ok=True)
save('audio/trilha_completa.wav', finish(music * 0.8 + sfx))
save('audio/somente_efeitos.wav', finish(sfx * 0.9) * 0.8)
print('ok')
