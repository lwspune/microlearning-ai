"""C07 Soils of India: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about black soil (regur) is correct.
    "black": {"key": "lime_iron_poor_p", "C07-M2": "regur_sandy", "C07-M5": "regur_humus", "C07-M1": "regur_granite"},
    # What leaching leaves behind in a laterite soil.
    "laterite": {"key": "iron_aluminium_oxides", "C07-M4": "lime_silica", "C07-M3": "humus_nitrogen", "C07-M8": "surface_salts"},
    # Which statement about red and yellow soils is correct.
    "red": {"key": "iron_diffused", "C07-M1": "red_basalt", "C07-M9": "red_heavy_rain", "C07-M6": "red_river_laid"},
    # Which statement about India's alluvial soils is correct.
    "alluvial": {"key": "bhangar_kankar", "C07-M6": "alluvium_in_place", "C07-M7": "khadar_old", "C07-M10": "alluvium_deccan"},
    # Which statement about where India's soils are found is correct.
    "regions": {"key": "arid_rajasthan", "C07-M9": "laterite_punjab", "C07-M10": "black_ganga_plain", "C07-M1": "red_lava_plateau"},
    # Why rain-fed cotton does well in black soil.
    "cotton": {"key": "holds_moisture", "C07-M6": "floods_renew", "C07-M2": "sandy_roots", "C07-M5": "humus_feeds"},
}
MODELS = mixed_models("C07", TABLE, 10)
