"""C06 Precipitation and Types of Rainfall: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # (1) Sleet is frozen raindrops and refrozen melted snow-water; (2) it forms when air below freezing lies over a warm
    # layer near the ground (NCERT: the reverse).
    "sleet": {"key": "one_only", "C06-M1": "both", "C06-M2": "two_only", "C06-M3": "neither"},
    # The one correct statement about sleet and hail.
    "hail": {"key": "hail_layers", "C06-M1": "sleet_cold_above", "C06-M3": "hail_snow_crystals",
             "C06-M8": "hail_winter_nights"},
    # A: rainfall is scanty east of the Western Ghats; R: the east of the Ghats is on the lee side.
    "ghats": {"key": "both_true_explains", "C06-M4": "a_false_r_true", "C06-M9": "both_true_not_explains",
              "C06-M10": "a_true_r_false"},
    # The one correct statement about convectional rain.
    "convection": {"key": "heated_rises_short", "C06-M5": "windward_shadow", "C06-M6": "steady_layer",
                   "C06-M8": "winter_cool"},
    # The one correct statement about cyclonic or frontal rain.
    "frontal": {"key": "middle_latitudes", "C06-M4": "sinks_cools", "C06-M6": "afternoon_heated",
                "C06-M7": "cold_lifted"},
    # The one correct statement about the world distribution of rainfall.
    "distribution": {"key": "westerlies_west", "C06-M4": "leeward_wetter", "C06-M8": "equator_relief",
                     "C06-M9": "rises_polewards"},
}
MODELS = mixed_models("C06", TABLE, 10)
