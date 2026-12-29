"""Stereo weather, no music. Wind across a ridge, reflected thunder, gravel rain, bore."""

import sys
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io.wavfile import write

rng = np.random.default_rng(361)
rate = 48000
t = np.arange(18 * rate) / rate


def smooth(a, b):
    u = np.clip((t - a) / (b - a), 0, 1)
    return u * u * (3 - 2 * u)


def texture(lo, hi, src=None):
    band = butter(3, [lo, hi], btype="bandpass", fs=rate, output="sos")
    y = sosfilt(band, src if src is not None else rng.normal(size=len(t)))
    return y / y.std()


def gust(hz):
    return np.interp(t * hz, np.arange(int(18 * hz) + 2), rng.random(int(18 * hz) + 2))


def thunder(offset):
    d = t - offset
    return (d > 0) * np.exp(-np.abs(d) * 0.83) * smooth(offset, offset + 0.07)


# A distant strike. Low-frequency reflections decay at several different rates.
tail = texture(33, 94) * (
    thunder(4.15) + 0.52 * thunder(4.88) + 0.45 * thunder(5.67) + 0.32 * thunder(6.65)
)
body = texture(65, 290) * (0.45 * thunder(4.18) + 0.16 * thunder(5.02))
punch = texture(115, 900) * 0.37 * thunder(4.16) ** 6
rumble = 1.48 * tail + 0.92 * body + punch
crossing = "--crossing" in sys.argv
flow = (0.37 * smooth(2.0, 6.1) + 0.63 * smooth(4.5, 15.1)
        if crossing else smooth(6, 14.4) ** 2)
wind = 0.24 + 0.35 * smooth(0, 5) + 0.16 * gust(1.45)
swash = texture(49, 165) * flow * 0.66


def channel(left):
    howl = (
        wind
        * (texture(100, 345) * 0.52 + texture(450, 1330) * 0.13)
        * (0.64 + 0.46 * gust(2.2))
    )
    echo = 0.24 * texture(54, 170) * (thunder(4.5) + thunder(5.6))
    onset = smooth(5.75, 13.3)
    rain = (
        onset
        * (0.21 * texture(1500, 7800) + 0.12 * texture(420, 1600))
        * (0.72 + 0.4 * gust(3))
    )
    q = np.zeros_like(t)
    for sec in rng.uniform(6.8, 17.95, 1100):
        j = int(sec * rate)
        q[j : j + 560] += (
            rng.uniform(0.08, 0.8)
            * rng.normal(size=560)
            * np.exp(-np.arange(560) / rng.uniform(36, 142))
        )
    rain += texture(880, 8800, q) * onset * 0.06
    rapids = (
        flow
        * (
            0.45 * texture(115, 510)
            + 0.29 * texture(530, 2320)
            + 0.23 * texture(1800, 6700)
        )
        * (0.78 + 0.42 * gust(4.2))
    )
    if crossing:
        # The head of the surge travels from the left speaker to the right.
        front = (0.52 if left else 0.24) * smooth(1.9, 4) * smooth(9, 4)
        front += (0.41 if left else 0.75) * smooth(5.2, 8.5) * smooth(13, 9.4)
        rapids += front * (texture(98, 820)*.47 + texture(1150, 4050)*.13)
        # Smooth the stop at the route decision.
        rapids *= 1 - .8 * smooth(9.05, 9.46) * smooth(9.9, 9.48)
    return (
        (howl + rumble + echo + swash + rapids + rain)
        * smooth(0, 0.5)
        * smooth(18, 17.28)
    )


mix = np.stack([channel(True), channel(False)], axis=-1)
write(sys.argv[1], rate, (np.tanh(mix * 0.277) * 30200).astype("int16"))
