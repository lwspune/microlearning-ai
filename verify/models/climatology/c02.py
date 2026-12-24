"""C02 Insolation, Heat Budget and Temperature: answer models from a table keyed by params["q"] (named answers,
and one temperature computed from the normal lapse rate)."""
from sympy import Rational

from ._mix import mixed_models

LAPSE = Rational(13, 2)  # the normal lapse rate, 6.5 degrees C per km

TABLE = {
    # What mainly heats the Earth's atmosphere.
    "heats": {"key": "terrestrial", "C02-M1": "shortwave_solar", "C02-M2": "reflected_solar", "C02-M3": "upper_air"},
    # (I) an inversion is the normal lapse rate inverted; (II) cloudy winter nights favour it; (III) it is normal over
    # the polar areas throughout the year.
    "inversion": {"key": "one_three", "C02-M4": "all_three", "C02-M5": "one_two", "C02-M3": "two_three"},
    # A hill station h km above a plain at t0 degrees C, same latitude, on the same afternoon.
    "lapse": {
        "key": lambda v: v["t0"] - LAPSE * v["h"],
        "C02-M3": lambda v: v["t0"] + LAPSE * v["h"],
        "C02-M6": lambda v: v["t0"],
        "C02-M9": lambda v: v["t0"] - LAPSE,
    },
    # The correct statement about NCERT's heat budget of 100 units.
    "budget": {"key": "albedo_35", "C02-M1": "air_most", "C02-M2": "reflected_warms", "C02-M10": "ground_keeps"},
    # The largest annual range of temperature.
    "range": {"key": "ne_eurasia", "C02-M8": "sahara", "C02-M7": "nw_europe_coast", "C02-M6": "equator_lowlands"},
    # Why January isotherms bend towards the north over the North Atlantic.
    "isotherm": {"key": "warm_current", "C02-M6": "more_insolation", "C02-M3": "perihelion", "C02-M1": "moist_air"},
}
MODELS = mixed_models("C02", TABLE, 10)
