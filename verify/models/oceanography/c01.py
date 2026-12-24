"""C01 Ocean Floor Relief and Waves: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Where the Challenger Deep lies.
    "deep": {"key": "mariana_west_pacific", "C01-M1": "mid_atlantic_ridge", "C01-M2": "indian_abyssal_plain",
             "C01-M6": "hudson_canyon"},
    # Which statement about the continental shelf is correct.
    "shelf": {"key": "sediments_oil_gas", "C01-M3": "steepest_part", "C01-M4": "fewer_fish",
              "C01-M5": "eighty_km_everywhere"},
    # Which feature and description are correctly matched.
    "minor": {"key": "guyot_flat_top", "C01-M1": "ridge_deepest_trough", "C01-M6": "canyon_trench_arc",
              "C01-M3": "slope_shallow_edge"},
    # Which statement about ocean waves is correct.
    "waves": {"key": "energy_moves_water_circles", "C01-M7": "water_travels_ashore", "C01-M9": "moon_raises_waves",
              "C01-M10": "every_wave_wind"},
    # Which wave term and meaning are correctly matched.
    "terms": {"key": "wavelength_crest_to_crest", "C01-M8": "height_above_still_water", "C01-M7": "speed_water_flow",
              "C01-M9": "crest_high_tide"},
    # Which statement about tsunamis is correct.
    "tsunami": {"key": "low_at_sea_high_at_coast", "C01-M9": "tsunami_high_tide", "C01-M10": "tsunami_wind",
                "C01-M7": "tsunami_water_crosses"},
}
MODELS = mixed_models("C01", TABLE, 10)
