"""C09 Soils: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the soil-forming factors is correct.
    "factors": {"key": "f_time_matures", "C09-M1": "f_human_habitation", "C09-M2": "f_old_match_rock", "C09-M4": "f_thick_steep"},
    # Which statement about climate, living things and soils is correct.
    "climate": {"key": "c_humus_cold", "C09-M3": "c_humus_equatorial", "C09-M4": "c_tropics_shallow", "C09-M7": "c_podzol_equatorial"},
    # Which statement about the horizons of a soil profile is correct.
    "horizons": {"key": "h_b_gains", "C09-M5": "h_swap_eluviation", "C09-M6": "h_humus_bottom", "C09-M2": "h_young_deep"},
    # Which statement about soil-forming processes and climate is correct.
    "regimes": {"key": "r_calcification_dry", "C09-M7": "r_laterite_cold", "C09-M8": "r_dry_acidic", "C09-M4": "r_desert_deep"},
    # Which statement about soils, climate and acidity is correct.
    "acidity": {"key": "a_humid_acidic", "C09-M8": "a_lime_acid", "C09-M3": "a_equatorial_humus", "C09-M2": "a_old_keep_rock"},
    # Which statement about soil erosion and its control is correct.
    "erosion": {"key": "e_terraces", "C09-M9": "e_plough_downslope", "C09-M10": "e_sheet_gully", "C09-M1": "e_soil_regrows"},
}
MODELS = mixed_models("C09", TABLE, 10)
