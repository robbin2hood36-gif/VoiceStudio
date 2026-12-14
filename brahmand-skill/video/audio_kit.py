"""Bramhand Katha sound kit: a cue-driven soundtrack synth (pure numpy, no samples).

usage:  python3 audio_kit.py cues.json out.wav

cues.json = {"duration": 30, "cues": [ {"type": "drone"}, {"type": "pulls", "a": 4.8, "b": 18.0}, ... ]}
Cue types (a = start s, b = end s, g = gain multiplier, pan -1..1):
  drone {dip?}            tanpura bed for the whole film (dip = time where it ducks under a reveal)
  shankh {a}              conch call (title)
  gong {a}                temple gong (reveal)
  ocean                   sea bed for the whole film
  pulls {a,b,period?}     drum hit on every pull direction change + rope whoosh (churning, tug of war)
  hiss {a,b}              snake phunkaar
  creak {a,b,period?}     rope / wood strain
  fire {a,b}              crackle
  rumble {a,b}            earth rumble + falling tone (sinking, quake)
  chimes {a}              divine rising arpeggio + pad (avatar, blessing)
  riser {a,b}             tension riser ending at b
  impact {a}              boom hit
  poison {a,b}            dark wobbling drone (poison, evil)
  flaps {a,b,period?}     big wing beats (Hans / bird flight)
  bell {a,b,period?}      temple ghanta strikes (puja, aarti)
"""
import json, sys, wave
import numpy as np

SR = 44100


def build(spec):
    DUR = float(spec.get('duration', 30)); N = int(SR * DUR)
    t = np.arange(N) / SR
    rng = np.random.default_rng(7)
    L = np.zeros(N); R = np.zeros(N)

    def env(a, b, att=.05, rel=.3):
        e = np.clip((t - a) / max(att, 1e-4), 0, 1) * np.clip((b - t) / max(rel, 1e-4), 0, 1)
        e[(t < a) | (t > b)] = 0
        return e

    def band(x, lo, hi):
        X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
        return np.fft.irfft(X * ((f >= lo) & (f <= hi)), len(x))

    def seg(a, b):
        x = np.clip((t - a) / (b - a), 0, 1); return x * x * (3 - 2 * x)

    def add(sig, gain=1., pan=0.):
        nonlocal L, R
        L += sig * gain * (1 - max(0, pan)); R += sig * gain * (1 + min(0, pan))

    def put(i0, sig, gain, pan=0.):
        sig = sig[: max(0, N - i0)]
        L[i0:i0 + len(sig)] += sig * gain * (1 - max(0, pan)); R[i0:i0 + len(sig)] += sig * gain * (1 + min(0, pan))

    for c in spec['cues']:
        k = c['type']; g = c.get('g', 1.); a = c.get('a', 0.); b = c.get('b', DUR); pan = c.get('pan', 0.)
        if k == 'drone':
            dr = np.zeros(N)
            for f0, w in [(73.42, 1), (110.0, .7), (146.83, .5)]:
                for h in range(1, 9):
                    dr += w / h ** 1.2 * np.sin(2 * np.pi * f0 * h * t + h * .7) * (0.7 + 0.3 * np.sin(2 * np.pi * (.13 + h * .031) * t + h))
            dr *= seg(0, 2.5) * (1 - seg(DUR - .8, DUR))
            if 'dip' in c: dr *= 1 - seg(c['dip'] - .6, c['dip'] + .1) * .7
            add(dr / np.max(np.abs(dr)), .16 * g)
        elif k == 'shankh':
            f = 233 * (1 + .03 * seg(a, a + .7)) * (1 + .006 * np.sin(2 * np.pi * 5.2 * t))
            ph = 2 * np.pi * np.cumsum(f) / SR
            add(sum(np.sin(ph * h) / h ** 1.6 for h in range(1, 12)) * env(a, a + 3.1, .6, 1.0), .22 * g)
        elif k == 'gong':
            n = int(4 * SR); tt = np.arange(n) / SR
            put(int(a * SR), sum(np.sin(2 * np.pi * f * tt + f) * w for f, w in [(98, 1), (147.5, .6), (201, .4), (262, .25), (331, .15)]) * np.exp(-tt * .9), .1 * g)
        elif k == 'ocean':
            oc = band(rng.standard_normal(N), 60, 900); oc /= np.max(np.abs(oc))
            oc *= (0.55 + 0.45 * np.sin(2 * np.pi * .18 * t)) * seg(0, 1.5) * (1 - seg(DUR - 1, DUR))
            add(oc, .16 * g, -.2); add(np.roll(oc, 9000), .16 * g, .2)
        elif k == 'pulls':
            per = c.get('period', 2.4); j = 0
            while a + j * per / 2 <= b:
                i0 = int((a + j * per / 2) * SR); n = int(.9 * SR); tt = np.arange(n) / SR
                boom = np.sin(2 * np.pi * np.cumsum(48 + 60 * np.exp(-tt * 18)) / SR) * np.exp(-tt * (4.2 if j % 2 == 0 else 6))
                click = band(rng.standard_normal(n), 800, 4000) * np.exp(-tt * 60) * .4
                put(i0, boom + click, (.55 if j % 2 == 0 else .4) * g)
                sw = int(1.1 * SR); st = np.arange(sw) / SR
                put(i0 + int(.05 * SR), band(rng.standard_normal(sw), 300, 2500) * np.sin(np.pi * st / 1.1) ** 2, .05 * g, -.5 if j % 2 == 0 else .5)
                j += 1
        elif k == 'hiss':
            hs = band(rng.standard_normal(N), 3000, 9000); br = np.clip(np.sin(2 * np.pi * t / 3.2), 0, 1) ** 2
            add(hs * br * env(a, b, .2, .3), .1 * g, c.get('pan', -.5))
        elif k == 'creak':
            cr = band(rng.standard_normal(N), 180, 1400) * (np.abs(np.sin(2 * np.pi * t / c.get('period', 2.4))) ** 6)
            add(cr * env(a, b, .2, .3), .11 * g, c.get('pan', .2))
        elif k == 'fire':
            cr2 = band((rng.random(N) > .9993).astype(float) * rng.standard_normal(N), 1500, 7000) * 6
            add(cr2 * env(a, b, .5, .3), .12 * g, c.get('pan', -.3))
        elif k == 'rumble':
            rum = band(rng.standard_normal(N), 25, 140); rum /= np.max(np.abs(rum))
            add(rum * env(a, b, .3, .5), .5 * g)
            fd = 180 * (1 - .5 * seg(a + .1, b - .3)); add(np.sin(2 * np.pi * np.cumsum(fd) / SR) * env(a + .1, b - .1, .2, .4), .08 * g)
        elif k == 'chimes':
            notes = [293.66, 369.99, 440.0, 587.33, 739.99, 880.0, 1174.66]
            for i, fr in enumerate(notes):
                n = int(2.5 * SR); tt = np.arange(n) / SR
                bell = (np.sin(2 * np.pi * fr * tt) + .4 * np.sin(2 * np.pi * fr * 2.76 * tt) + .2 * np.sin(2 * np.pi * fr * 5.4 * tt)) * np.exp(-tt * 2.2)
                put(int((a + i * .22) * SR), bell, .07 * g, -.4 + .8 * i / len(notes))
            add(sum(np.sin(2 * np.pi * f0 * t) for f0 in [293.66, 440.0, 587.33]) * env(a, a + 4.1, 1.0, 1.2), .04 * g)
        elif k == 'riser':
            add(band(rng.standard_normal(N), 400, 6000) * seg(a, b - .05) ** 2 * (t < b), .12 * g)
            fr = 120 + 600 * seg(a, b - .05) ** 2
            add(np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(a, b, .5, .05), .06 * g)
        elif k == 'impact':
            i0 = int(a * SR); n = N - i0; tt = np.arange(n) / SR
            put(i0, np.sin(2 * np.pi * np.cumsum(38 + 90 * np.exp(-tt * 10)) / SR) * np.exp(-tt * 1.6) + band(rng.standard_normal(n), 60, 3000) * np.exp(-tt * 7) * .7, .7 * g)
        elif k == 'poison':
            add(sum(np.sin(2 * np.pi * f0 * t + f0) for f0 in [61.7, 65.4, 92.5, 98.0]) * (0.6 + 0.4 * np.sin(2 * np.pi * 6 * t)) * env(a, b, .05, 1.2), .07 * g)
        elif k == 'flaps':
            per = c.get('period', .78); j = 0
            while a + j * per <= b:
                n = int(.5 * SR); tt = np.arange(n) / SR
                w = band(rng.standard_normal(n), 120, 1800) * np.sin(np.pi * np.clip(tt / .32, 0, 1)) ** 2 + np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 14) * .5
                put(int((a + j * per) * SR), w, .16 * g, .3 * (1 if j % 2 else -1)); j += 1
        elif k == 'bell':
            per = c.get('period', 1.6); j = 0
            while a + j * per <= b:
                n = int(2.8 * SR); tt = np.arange(n) / SR; fr = 830 * (1 + .004 * (j % 2))
                bl = (np.sin(2 * np.pi * fr * tt) + .5 * np.sin(2 * np.pi * fr * 2.01 * tt) * np.exp(-tt * 2) + .25 * np.sin(2 * np.pi * fr * 3.17 * tt) * np.exp(-tt * 3.5)) * np.exp(-tt * 1.3)
                bl += band(rng.standard_normal(n), 2000, 8000) * np.exp(-tt * 80) * .4
                put(int((a + j * per) * SR), bl, .06 * g, -.3 if j % 2 else .3); j += 1
        else:
            raise SystemExit('unknown cue type: ' + k)

    def verb(x):
        y = x.copy()
        for d, w in [(.031, .35), (.047, .3), (.071, .25), (.113, .2), (.167, .14)]:
            n = int(d * SR); y[n:] += x[:-n] * w
        return y
    L = verb(L); R = verb(R)
    mx = max(np.max(np.abs(L)), np.max(np.abs(R)))
    fade = 1 - seg(DUR - .7, DUR)
    return np.stack([L / mx * .89 * fade, R / mx * .89 * fade], 1)


if __name__ == '__main__':
    spec = json.load(open(sys.argv[1]))
    data = (build(spec) * 32767).astype(np.int16)
    with wave.open(sys.argv[2], 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(data.tobytes())
    print('wrote', sys.argv[2])
