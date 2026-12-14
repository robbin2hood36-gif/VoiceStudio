"""Bramhand Katha voiceover tool: VoiceStudio narration + mix into the film.

Needs python3 + numpy + ffmpeg, and (for `check`, `sample`, `narrate`) a running
VoiceStudio backend (default http://localhost:3900, override with --url or VOICESTUDIO_URL).

usage:
  python3 voice.py check [--url URL]
  python3 voice.py sample <voice.json> <out_dir> [--seeds 11,108,777] [--text "..."] [--speaker narrator]
  python3 voice.py narrate <voice.json> <out.wav> [--report report.json] [--cache DIR]
  python3 voice.py mix <film.mp4> <voice.wav> <out.mp4> [--duck-db 8] [--voice-gain 1.0] [--offset 0] [--lufs -14]

voice.json (see references/voiceover.md):
  {"duration": 30,
   "voices": {"narrator": {"instruct": "male, middle-aged, very low pitch", "seed": 108,
                           "language": "hi", "speed": 0.92}},
   "lines": [{"at": 0.6, "end": 4.4, "text": "...", "speaker": "narrator"}, ...]}
A voice may use "profile_id" (a saved VoiceStudio profile) instead of "instruct"/"seed".
"""
import argparse, hashlib, json, os, subprocess, sys, urllib.error, urllib.request, uuid
import numpy as np

SR = 44100
DEFAULT_URL = os.environ.get('VOICESTUDIO_URL', 'http://localhost:3900')
MAX_SPEED = 1.2


# ---------- VoiceStudio client (stdlib only) ----------
def _req(url, data=None, headers=None, timeout=30):
    h = dict(headers or {})
    key = os.environ.get('VOICESTUDIO_API_KEY')
    if key:
        h['Authorization'] = 'Bearer ' + key
    r = urllib.request.Request(url, data=data, headers=h, method='POST' if data is not None else 'GET')
    try:
        with urllib.request.urlopen(r, timeout=timeout) as resp:
            return resp.status, dict(resp.headers), resp.read()
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read()


def check(url):
    try:
        code, _, body = _req(url.rstrip('/') + '/health', timeout=10)
    except Exception as e:  # connection refused, DNS, timeout
        raise SystemExit(f'VoiceStudio not reachable at {url}: {e}\n'
                         'Open the VoiceStudio app on this computer (it serves the API on port 3900), then retry.')
    if code == 503:
        raise SystemExit(f'VoiceStudio is still starting: {body[:200].decode("utf8", "replace")}. Wait and retry.')
    if code in (401, 403):
        raise SystemExit('VoiceStudio refused the request (auth). Set VOICESTUDIO_API_KEY for a remote backend.')
    if code != 200:
        raise SystemExit(f'VoiceStudio /health returned {code}: {body[:300]!r}')
    return json.loads(body or b'{}')


def _multipart(fields):
    b = uuid.uuid4().hex
    out = []
    for k, v in fields.items():
        if v is None:
            continue
        out.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode('utf8'))
    out.append(f'--{b}--\r\n'.encode())
    return b''.join(out), 'multipart/form-data; boundary=' + b


def tts(url, text, voice, speed=None):
    """One /generate call -> raw WAV bytes (validated)."""
    f = {
        'text': text,
        'language': voice.get('language', 'hi'),
        'speed': speed if speed is not None else voice.get('speed', 1.0),
        'effect_preset': voice.get('effect_preset', 'broadcast'),
        'wav_bits': '16',
        'engine': voice.get('engine'),
        'num_step': voice.get('num_step'),
        'guidance_scale': voice.get('guidance_scale'),
    }
    if voice.get('profile_id'):
        f['profile_id'] = voice['profile_id']
    else:
        f['instruct'] = voice.get('instruct', 'male, middle-aged, very low pitch')
    if voice.get('seed') is not None:
        f['seed'] = int(voice['seed'])
    if voice.get('emotion'):
        f['emotion'] = voice['emotion']
    body, ctype = _multipart(f)
    code, hdr, data = _req(url.rstrip('/') + '/generate', data=body, headers={'Content-Type': ctype}, timeout=900)
    if code != 200 or data[:4] != b'RIFF':
        raise SystemExit(f'VoiceStudio /generate failed ({code}): {data[:400].decode("utf8", "replace")}')
    if hdr.get('X-OmniVoice-Dropped-Chunks'):
        print(f'  warning: VoiceStudio dropped {hdr["X-OmniVoice-Dropped-Chunks"]} chunk(s) of: {text[:40]}...', file=sys.stderr)
    return data


# ---------- audio helpers (ffmpeg decode, numpy mix) ----------
def decode(path, ch=1):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-'],
                       capture_output=True)
    if p.returncode:
        raise SystemExit(f'ffmpeg could not decode {path}: {p.stderr.decode()[:300]}')
    a = np.frombuffer(p.stdout, np.float32)
    return a.reshape(-1, ch) if ch > 1 else a


def write_wav(path, x):
    if x.ndim == 1:
        x = x[:, None]
    p = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', str(x.shape[1]), '-i', '-',
                        '-c:a', 'pcm_s16le', path], input=x.astype(np.float32).tobytes(), capture_output=True)
    if p.returncode:
        raise SystemExit(p.stderr.decode()[:300])


def trim_silence(x, thr=0.01, pad=0.04):
    idx = np.where(np.abs(x) > thr)[0]
    if not len(idx):
        return x
    a = max(0, idx[0] - int(pad * SR)); b = min(len(x), idx[-1] + int(pad * SR))
    return x[a:b]


def load_spec(path):
    spec = json.load(open(path, encoding='utf8'))
    if 'voices' not in spec and 'voice' in spec:
        spec['voices'] = {'narrator': spec['voice']}
    spec.setdefault('voices', {'narrator': {}})
    return spec


def voice_for(spec, line):
    name = line.get('speaker', 'narrator')
    if name not in spec['voices']:
        raise SystemExit(f'line speaker "{name}" has no entry in "voices"')
    v = dict(spec['voices'][name])
    if line.get('emotion'):
        v['emotion'] = line['emotion']
    return v


# ---------- commands ----------
def cmd_sample(a):
    spec = load_spec(a.spec); check(a.url)
    v = dict(spec['voices'][a.speaker])
    text = a.text or 'समुद्र की गहराइयों में, एक ऐसी कथा छिपी है, जिसे देवता भी भूल नहीं पाए।'
    os.makedirs(a.out_dir, exist_ok=True)
    seeds = [int(s) for s in a.seeds.split(',')] if not v.get('profile_id') else [None]
    for s in seeds:
        if s is not None:
            v['seed'] = s
        out = os.path.join(a.out_dir, f'sample_{a.speaker}_seed{s}.wav' if s is not None else f'sample_{a.speaker}_profile.wav')
        open(out, 'wb').write(tts(a.url, text, v))
        print('wrote', out, f'{len(decode(out)) / SR:.2f}s')


def cmd_narrate(a):
    spec = load_spec(a.spec); check(a.url)
    dur = float(spec['duration']); N = int(dur * SR)
    lines = sorted(spec['lines'], key=lambda l: l['at'])
    cache = a.cache or os.path.join(os.path.dirname(os.path.abspath(a.out)), '.voice_cache')
    os.makedirs(cache, exist_ok=True)
    track = np.zeros(N, np.float32); report = []
    for i, ln in enumerate(lines):
        v = voice_for(spec, ln)
        nxt = lines[i + 1]['at'] if i + 1 < len(lines) else dur
        slot = float(ln.get('end', nxt - 0.15)) - ln['at']
        speed = float(ln.get('speed', v.get('speed', 1.0)))
        for attempt in range(2):
            key = hashlib.sha1(json.dumps([ln['text'], v, speed], sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:16]
            f = os.path.join(cache, key + '.wav')
            if not os.path.exists(f):
                print(f'  [{i + 1}/{len(lines)}] generating {ln["at"]:.1f}s speed {speed:.2f}: {ln["text"][:50]}')
                open(f, 'wb').write(tts(a.url, ln['text'], v, speed))
            x = trim_silence(decode(f)); d = len(x) / SR
            if d <= slot + 0.25 or attempt == 1 or speed >= MAX_SPEED:
                break
            speed = round(min(MAX_SPEED, speed * d / slot * 1.03), 3)  # one retry, a little faster
        i0 = int(ln['at'] * SR); x = x[:max(0, N - i0)]
        track[i0:i0 + len(x)] += x * float(ln.get('gain', 1.0))
        end = ln['at'] + d
        r = {'i': i + 1, 'at': ln['at'], 'end': round(end, 2), 'slot_end': round(ln['at'] + slot, 2),
             'speed': speed, 'text': ln['text']}
        if end > ln['at'] + slot + 0.25:
            r['overflow_s'] = round(end - ln['at'] - slot, 2)
        if end > nxt:
            r['overlaps_next'] = True
        report.append(r)
    pk = np.max(np.abs(track)) or 1
    track = track / pk * 0.89
    write_wav(a.out, np.stack([track, track], 1))
    rep = a.report or a.out.rsplit('.', 1)[0] + '.report.json'
    json.dump(report, open(rep, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    bad = [r for r in report if 'overflow_s' in r or r.get('overlaps_next')]
    print(f'wrote {a.out} ({dur:.1f}s, {len(lines)} lines), report {rep}')
    for r in bad:
        print(f'  TOO LONG line {r["i"]} ({r["at"]}s): ends {r["end"]}s, slot ends {r["slot_end"]}s -> shorten the text or widen the slot')


def cmd_mix(a):
    music = decode(a.film, 2)
    if not len(music):
        raise SystemExit('the film has no audio track')
    voice = decode(a.voice, 1)
    off = int(a.offset * SR)
    v = np.zeros(len(music), np.float32)
    seg = voice[:max(0, len(music) - off)]; v[off:off + len(seg)] = seg * a.voice_gain
    # voice envelope -> smooth gate with ~60 ms attack and ~450 ms release
    hop = 441; frames = np.abs(v[: len(v) // hop * hop]).reshape(-1, hop).max(1)
    on = (frames > 0.02).astype(np.float32); env = np.zeros_like(on); e = 0.
    for i, o in enumerate(on):
        e = e + (o - e) * (0.17 if o > e else 0.022); env[i] = e
    env = np.repeat(env, hop); env = np.pad(env, (0, len(v) - len(env)), 'edge')
    duck = 1 - (1 - 10 ** (-a.duck_db / 20)) * env
    out = music * duck[:, None] + v[:, None]
    pk = np.max(np.abs(out)); out = out / pk * 0.95 if pk > 0.95 else out
    tmp = a.out + '.mix.wav'; write_wav(tmp, out)
    p = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.film, '-i', tmp, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                        '-af', f'loudnorm=I={a.lufs}:TP=-1.5:LRA=11', '-ar', str(SR), '-c:a', 'aac', '-b:a', '192k',
                        '-shortest', '-movflags', '+faststart', a.out], capture_output=True)
    os.remove(tmp)
    if p.returncode:
        raise SystemExit(p.stderr.decode()[:400])
    print('wrote', a.out)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--url', default=DEFAULT_URL)
    sp = ap.add_subparsers(dest='cmd', required=True)
    sp.add_parser('check')
    s = sp.add_parser('sample'); s.add_argument('spec'); s.add_argument('out_dir')
    s.add_argument('--seeds', default='11,108,777'); s.add_argument('--text'); s.add_argument('--speaker', default='narrator')
    n = sp.add_parser('narrate'); n.add_argument('spec'); n.add_argument('out'); n.add_argument('--report'); n.add_argument('--cache')
    m = sp.add_parser('mix'); m.add_argument('film'); m.add_argument('voice'); m.add_argument('out')
    m.add_argument('--duck-db', type=float, default=8.); m.add_argument('--voice-gain', type=float, default=1.)
    m.add_argument('--offset', type=float, default=0.); m.add_argument('--lufs', type=float, default=-14.)
    a = ap.parse_args()
    if a.cmd == 'check':
        print(json.dumps(check(a.url)))
    else:
        {'sample': cmd_sample, 'narrate': cmd_narrate, 'mix': cmd_mix}[a.cmd](a)


if __name__ == '__main__':
    main()
