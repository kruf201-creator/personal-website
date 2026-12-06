"""Create two test beats using synthesis only. Run from the project root."""
import math
import random
import subprocess
from array import array

RATE = 22050
TAU = 2 * math.pi

def beat(name, bpm, seed, notes):
    rng = random.Random(seed)
    seconds = 64 * 60 / bpm
    data = array('h')
    for i in range(round(seconds * RATE)):
        t = i / RATE
        phase = t * bpm / 60
        step = int(phase)
        fraction = (phase % 1) * 60 / bpm
        half = (phase * 2 % 1) * 30 / bpm
        noise = rng.uniform(-1, 1)
        kick = .48 * math.sin(TAU * (48 * fraction + 3 * (1 - math.exp(-32 * fraction)))) * math.exp(-16 * fraction) if step % 4 in (0, 2) else 0
        snare = .18 * noise * math.exp(-28 * fraction) if step % 4 in (1, 3) else 0
        hat = .07 * noise * math.exp(-85 * half)
        bass = .21 * math.sin(TAU * notes[(step // 2) % len(notes)] * fraction) * math.sin(math.pi * (phase % 1)) ** 2
        keys = .09 * sum(math.sin(TAU * note * t * 4) for note in notes[:3]) * (.6 + .4 * math.sin(t * 1.9))
        fade = max(0, min(1, t / .025, (seconds - t) / 2))
        data.append(round(32000 * fade * (kick + snare + hat + bass + keys)))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(RATE), '-ac', '1',
                    '-i', '-', '-b:a', '80k', f'public/audio/{name}.mp3'], input=data.tobytes(), check=True)

beat('concrete', 91, 10, [55, 65.41, 82.41, 49])
beat('night', 103, 22, [46.25, 55, 69.3, 51.91])
