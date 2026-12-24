"""C03 Latitude, Longitude and Time: answer models from a table keyed by params["q"].

Time items: clock times are minutes after midnight; longitudes are degrees, east positive. The Earth turns 15° an
hour, so 1° of longitude is 4 minutes, and IST is the local time of 82°30' E.
"""
from sympy import Rational

from ._mix import mixed_models

IST = Rational(165, 2)      # India's standard meridian, 82°30' E
DELHI = Rational(772, 10)   # New Delhi, about 77°12' E
WRONG_IST = 75              # a whole 5 hours ahead of GMT

TABLE = {
    # IST noon: on which meridian is the local time dt hours earlier?
    "meridian": {"key": lambda v: v["ist"] - 15 * v["dt"],
                 "C03-M4": lambda v: v["ist"] + 15 * v["dt"],      # goes east for an earlier time
                 "C03-M5": lambda v: -15 * v["dt"],                # counts from 0°, as if IST were GMT
                 "C03-M6": lambda v: WRONG_IST - 15 * v["dt"]},    # IST meridian at 75° E
    # IST time t in New Delhi: the time in London on GMT.
    "london": {"key": lambda v: v["t"] - 4 * IST,
               "C03-M4": lambda v: v["t"] + 4 * IST,               # thinks London, to the west, is ahead
               "C03-M6": lambda v: v["t"] - 4 * WRONG_IST,         # IST only 5 hours ahead
               "C03-M7": lambda v: v["t"] - 4 * DELHI},            # Delhi's clocks keep Delhi's own local time
    # IST time t: the local time on longitude lon (west of Greenwich).
    "west": {"key": lambda v: v["t"] + 4 * (v["lon"] - IST),
             "C03-M4": lambda v: v["t"] - 4 * (v["lon"] - IST),    # adds time going west
             "C03-M5": lambda v: v["t"] + 4 * v["lon"],            # counts from 0°, as if IST were GMT
             "C03-M6": lambda v: v["t"] + 4 * (v["lon"] - WRONG_IST)},
    # Local (sun) time t in a town on lon: what an IST clock there shows.
    "sunrise": {"key": lambda v: v["t"] + 4 * (IST - v["lon"]),
                "C03-M4": lambda v: v["t"] - 4 * (IST - v["lon"]),  # thinks the standard meridian, to the east, is behind
                "C03-M7": lambda v: v["t"],                         # thinks the clock shows the town's own local time
                "C03-M6": lambda v: v["t"] + 4 * (WRONG_IST - v["lon"])},
    # The correct statement about the International Date Line.
    "dateline": {"key": "zigzags_round_islands", "C03-M8": "west_repeats_date", "C03-M9": "clocks_twelve_hours",
                 "C03-M10": "through_greenwich"},
    # The correct statement about parallels and meridians.
    "grid": {"key": "parallels_shrink", "C03-M2": "parallels_all_equal", "C03-M1": "parallels_pole_to_pole",
             "C03-M3": "tropics_halve_globe"},
}
MODELS = mixed_models("C03", TABLE, 10)
