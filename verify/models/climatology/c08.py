"""C08 Climate Classification and Climatic Regions: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The climatic region marked by a seasonal reversal of winds.
    "reversal": {"key": "monsoon", "C08-M5": "mediterranean", "C08-M8": "tropical_wet",
                 "C08-M9": "british_type"},
    # What Koeppen's code Cs denotes.
    "code_cs": {"key": "mediterranean_dry_summer", "C08-M1": "cold_dry_summer", "C08-M2": "summer_rain",
                "C08-M4": "humid_subtropical_east"},
    # The one correct statement about the dry (B) climates.
    "dry": {"key": "subtropical_high", "C08-M1": "lettered_d", "C08-M3": "coldest_minus3",
            "C08-M6": "far_inland"},
    # The one correct statement about the Mediterranean climate.
    "mediterranean": {"key": "high_then_westerlies", "C08-M2": "code_cw", "C08-M3": "coldest_18",
                      "C08-M4": "eastern_margin_wet"},
    # The one correct statement about the China type (humid subtropical) climate.
    "china": {"key": "eastern_margins", "C08-M1": "c_for_cold", "C08-M3": "coldest_below_minus3",
              "C08-M4": "is_cs"},
    # The one correct statement about the cold climates of high latitudes.
    "polar": {"key": "tundra_below_10", "C08-M3": "d_above_minus3", "C08-M7": "both_hemispheres",
              "C08-M10": "icecap_mosses"},
}
MODELS = mixed_models("C08", TABLE, 10)
