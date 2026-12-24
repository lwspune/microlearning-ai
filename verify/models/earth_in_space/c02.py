"""C02 Rotation, Revolution and Seasons: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The correct statement about the Earth's rotation.
    "rotation": {"key": "equator_fastest", "C02-M2": "rotation_year_seasons", "C02-M3": "spins_east_to_west",
                 "C02-M4": "same_speed_everywhere"},
    # The correct statement about the Earth's shape and motions.
    "shape": {"key": "spin_bulge", "C02-M2": "revolution_day_night", "C02-M7": "polar_longer",
              "C02-M5": "arctic_overhead_limit"},
    # What would happen if the Earth's axis were upright, at right angles to the plane of its orbit.
    "upright": {"key": "equal_day_night", "C02-M1": "seasons_from_distance", "C02-M9": "no_day_night",
                "C02-M6": "sun_over_cancer"},
    # The date of the shortest day in the northern hemisphere.
    "shortest": {"key": "dec_22", "C02-M10": "jun_21", "C02-M1": "jul_4", "C02-M6": "mar_21"},
    # The correct statement about the June solstice.
    "june": {"key": "arctic_24h_day", "C02-M5": "overhead_arctic", "C02-M6": "equal_everywhere",
             "C02-M10": "south_longest_day"},
    # The correct statement about the Earth as it goes round the Sun.
    "revolution": {"key": "axis_pole_star", "C02-M8": "angle_23_with_plane", "C02-M1": "nearest_in_july",
                   "C02-M10": "summer_both_june"},
}
MODELS = mixed_models("C02", TABLE, 10)
