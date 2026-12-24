"""C07 Air Masses, Fronts and Cyclones: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The one correct statement about air masses.
    "airmass": {"key": "uniform_surface", "C07-M1": "forms_in_cyclone", "C07-M2": "maritime_dry",
                "C07-M3": "slow_change"},
    # The one correct statement about fronts.
    "fronts": {"key": "cold_lifts_sharply", "C07-M3": "cold_slow_drizzle", "C07-M4": "warm_overtakes",
               "C07-M5": "tropics_common"},
    # The one correct comparison of temperate (extra-tropical) and tropical cyclones.
    "compare": {"key": "temperate_larger", "C07-M5": "both_fronts", "C07-M6": "directions_swapped",
                "C07-M9": "land_strengthens"},
    # The one condition that favours a tropical cyclone's formation.
    "conditions": {"key": "warm_ocean", "C07-M5": "front_meeting", "C07-M7": "on_equator",
                   "C07-M9": "strong_shear"},
    # The one correct statement about a mature tropical cyclone's structure and behaviour.
    "structure": {"key": "eyewall_rises", "C07-M6": "west_to_east", "C07-M8": "eye_fiercest",
                  "C07-M9": "stronger_on_land"},
    # The one correct statement about tropical cyclones' names and where they form.
    "names": {"key": "willy_willy_australia", "C07-M6": "hurricane_west_east", "C07-M7": "near_equator",
              "C07-M10": "typhoon_atlantic"},
}
MODELS = mixed_models("C07", TABLE, 10)
