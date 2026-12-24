"""C02 Tides: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The main cause of the tides.
    "cause": {"key": "moon_mostly_nearer", "C02-M1": "sun_more_massive", "C02-M2": "moon_alone_sun_too_far",
              "C02-M6": "winds_air_pressure"},
    # The gap between one high tide and the next.
    "gap": {"key": "about_12h25m", "C02-M5": "exactly_12h", "C02-M4": "about_24h50m", "C02-M8": "no_fixed_gap"},
    # When spring tides come.
    "spring": {"key": "new_and_full_moon", "C02-M3": "quarter_moons", "C02-M10": "moon_between_only",
               "C02-M6": "spring_season"},
    # What makes tidal ranges greater than average.
    "range_up": {"key": "earth_at_perihelion", "C02-M7": "moon_at_apogee", "C02-M3": "moon_at_quarter",
                 "C02-M9": "bulge_at_mid_ocean_island"},
    # Which statement about tidal range is correct.
    "range": {"key": "funnel_gulfs_high", "C02-M9": "mid_ocean_islands_high", "C02-M2": "same_all_month",
              "C02-M6": "onshore_winds_high"},
    # Which statement about the uses of tides is correct.
    "uses": {"key": "ships_cross_bars", "C02-M8": "no_help_unforeseen", "C02-M9": "power_at_mid_ocean_islands",
             "C02-M5": "same_clock_time_daily"},
}
MODELS = mixed_models("C02", TABLE, 10)
