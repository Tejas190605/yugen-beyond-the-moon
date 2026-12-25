import json
import math
import os
import subprocess
import numpy as np

SR = 44100
DUR = 48.0
N = int(SR * DUR)
t = np.linspace(0, DUR, N, endpoint=False)

left = np.zeros(N, dtype=np.float64)
right = np.zeros(N, dtype=np.float64)

def note_hz(midi: int) -> float:
    return 440.0 * (2.0 ** ((midi - 69) / 12.0))

def add_piano(start: float, dur: float, midi: int, amp: float, pan: float = 0.0):
    i0 = int(start * SR)
    i1 = min(N, int((start + dur + 1.8) * SR))
    if i0 >= N or i1 <= i0:
        return
    lt = np.linspace(0, (i1 - i0) / SR, i1 - i0, endpoint=False)
    f = note_hz(midi)
    # Felt piano harmonic profile: warm fundamental, soft 2nd & 3rd
    sig = (
        1.0 * np.sin(2 * np.pi * f * lt) * np.exp(-lt * 1.45)
        + 0.34 * np.sin(2 * np.pi * f * 2 * lt) * np.exp(-lt * 2.6)
        + 0.11 * np.sin(2 * np.pi * f * 3 * lt) * np.exp(-lt * 4.2)
    )
    attack = np.minimum(1.0, lt / 0.018)
    env = attack * np.exp(-lt * (0.95 / max(0.5, dur * 0.6)))
    wave = sig * env * amp
    lg = math.cos((pan + 1) * math.pi / 4)
    rg = math.sin((pan + 1) * math.pi / 4)
    left[i0:i1] += wave * lg
    right[i0:i1] += wave * rg

def add_celesta(start: float, midi: int, amp: float, pan: float = 0.0):
    i0 = int(start * SR)
    i1 = min(N, int((start + 2.4) * SR))
    if i0 >= N or i1 <= i0:
        return
    lt = np.linspace(0, (i1 - i0) / SR, i1 - i0, endpoint=False)
    f = note_hz(midi)
    sig = (
        0.9 * np.sin(2 * np.pi * f * lt) * np.exp(-lt * 1.8)
        + 0.22 * np.sin(2 * np.pi * f * 4.0 * lt) * np.exp(-lt * 5.2)
    )
    attack = np.minimum(1.0, lt / 0.006)
    wave = sig * attack * amp
    lg = math.cos((pan + 1) * math.pi / 4)
    rg = math.sin((pan + 1) * math.pi / 4)
    left[i0:i1] += wave * lg
    right[i0:i1] += wave * rg

def add_pad(start: float, dur: float, midis: list[int], amp: float):
    i0 = int(start * SR)
    i1 = min(N, int((start + dur + 1.4) * SR))
    if i0 >= N or i1 <= i0:
        return
    lt = np.linspace(0, (i1 - i0) / SR, i1 - i0, endpoint=False)
    fade_in = np.minimum(1.0, lt / 1.4)
    fade_out = np.clip((dur + 1.4 - lt) / 1.8, 0.0, 1.0)
    env = fade_in * fade_out
    for idx, m in enumerate(midis):
        f = note_hz(m)
        det = 1.0 + (0.0018 if idx % 2 == 0 else -0.0018)
        vib = 1.0 + 0.0012 * np.sin(2 * np.pi * (4.1 + idx * 0.2) * lt)
        s_l = np.sin(2 * np.pi * f * vib * lt) + 0.25 * np.sin(2 * np.pi * f * 2 * lt)
        s_r = np.sin(2 * np.pi * f * det * vib * lt) + 0.25 * np.sin(2 * np.pi * f * 2 * det * lt)
        left[i0:i1] += s_l * env * (amp / len(midis))
        right[i0:i1] += s_r * env * (amp / len(midis))

# Emotional Db-major progression: DbMaj7 -> Bbm7 -> GbMaj7 -> Ab6 (6 bars x 2 cycles = 48s)
chords = [
    ([49, 53, 56, 60], [61, 65, 68, 72]),  # DbMaj7
    ([46, 53, 56, 60], [65, 68, 72, 73]),  # Bbm9
    ([42, 49, 53, 58], [61, 65, 68, 70]),  # GbMaj7
    ([44, 51, 56, 61], [63, 68, 72, 73]),  # Ab6sus
]

bar_dur = 4.0
for bar in range(12):
    t0 = bar * bar_dur
    bass_notes, arp = chords[bar % 4]
    # Swell dynamics: intimate opening -> luminous Observatory crescendo (bars 6-9) -> dawn resolve
    dyn = 0.72 if bar < 4 else (1.05 if bar < 9 else 0.78)

    # Warm string pad
    add_pad(t0, bar_dur, bass_notes, 0.14 * dyn)

    # Felt piano bass + left-hand voicing
    add_piano(t0, 3.8, bass_notes[0], 0.16 * dyn, -0.25)
    add_piano(t0 + 0.5, 3.2, bass_notes[2], 0.10 * dyn, -0.1)

    # Flowing right-hand arpeggio
    for k, m in enumerate(arp):
        add_piano(t0 + k * 0.95, 2.4, m, 0.095 * dyn, -0.35 + k * 0.25)

    # Delicate celesta bells (Scenes 04-05 sparkle)
    if bar >= 2 and bar <= 10:
        add_celesta(t0 + 0.25, arp[0] + 12, 0.055 * dyn, 0.4)
        add_celesta(t0 + 2.15, arp[2] + 12, 0.048 * dyn, -0.4)

    # Gentle poetic melody on bars 4-9
    melodies = {
        4: [(0.0, 77), (1.5, 75), (2.5, 73)],
        5: [(0.0, 72), (1.5, 73), (2.5, 75)],
        6: [(0.0, 77), (1.2, 80), (2.6, 78)],
        7: [(0.0, 75), (2.0, 73)],
        8: [(0.0, 80), (1.5, 77), (2.8, 75)],
        9: [(0.0, 73), (2.0, 72)],
    }
    if bar in melodies:
        for off, m in melodies[bar]:
            add_piano(t0 + off, 2.5, m, 0.14 * dyn, 0.12)

# Subtle dreamy railway brush cadence (gentle soft filtered pulse)
rng = np.random.default_rng(9)
for beat in np.arange(0, DUR - 4, 0.5):
    if int(beat * 2) % 4 in (0, 2):
        i0 = int(beat * SR)
        ln = int(0.08 * SR)
        if i0 + ln < N:
            burst = rng.normal(0, 1, ln) * np.hanning(ln)
            fade = 0.008 * (1.0 - max(0.0, (beat - 34) / 10.0))
            left[i0:i0 + ln] += burst * fade
            right[i0:i0 + ln] += burst * fade

# Soft stereo delay echo (ambient hall shimmer)
delay = int(0.38 * SR)
l_out = left.copy()
r_out = right.copy()
l_out[delay:] += right[:-delay] * 0.24
r_out[delay:] += left[:-delay] * 0.24

# Master fade in/out & normalize
fade_in = np.minimum(1.0, t / 1.8)
fade_out = np.clip((DUR - t) / 3.2, 0.0, 1.0)
l_out *= fade_in * fade_out
r_out *= fade_in * fade_out

peak = max(np.max(np.abs(l_out)), np.max(np.abs(r_out)), 1e-6)
scale = 0.88 / peak
stereo = np.stack([l_out * scale, r_out * scale], axis=1)

# Export WAV then encode crisp MP3 with FFmpeg
os.makedirs(r'C:\Yugen\public\assets\audio', exist_ok=True)
wav_path = r'C:\Yugen\scripts\_yugen_temp.wav'
mp3_path = r'C:\Yugen\public\assets\audio\yugen-score.mp3'
wf_path = r'C:\Yugen\public\assets\audio\yugen-waveform.json'

import wave
pcm = np.clip(stereo * 32767.0, -32768, 32767).astype('<i2')
with wave.open(wav_path, 'wb') as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(pcm.tobytes())

subprocess.run([
    'ffmpeg', '-y', '-i', wav_path,
    '-codec:a', 'libmp3lame', '-b:a', '160k',
    '-ar', '44100', '-ac', '2', mp3_path
], check=True)
os.remove(wav_path)

# Real 96-bin RMS waveform JSON
mono = 0.5 * (stereo[:, 0] + stereo[:, 1])
bins = 96
step = len(mono) // bins
rms = []
for b in range(bins):
    chunk = mono[b * step : (b + 1) * step]
    rms.append(float(np.sqrt(np.mean(chunk ** 2))))
mx = max(rms) or 1.0
norm = [round(v / mx, 3) for v in rms]
with open(wf_path, 'w', encoding='utf-8') as f:
    json.dump({'duration': DUR, 'peaks': norm}, f)

print(f'MP3: {os.path.getsize(mp3_path)/1024:.1f} KB, Waveform bins: {len(norm)}')
