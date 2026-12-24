"""C08 Natural Vegetation and Protected Areas: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the tropical deciduous forests is correct.
    "deciduous": {"key": "most_widespread", "C08-M3": "ebony_mahogany_deciduous", "C08-M1": "over_200_cm", "C08-M2": "shed_in_winter"},
    # Which pair of a tree and its forest is correctly matched.
    "trees": {"key": "sundari_mangrove", "C08-M3": "teak_evergreen", "C08-M4": "khejri_moist", "C08-M6": "sal_alpine"},
    # Which statement about the Himalayan forests is correct.
    "himalaya": {"key": "change_with_height", "C08-M5": "north_slopes_thicker", "C08-M6": "sal_below_pastures", "C08-M7": "sholas_himalaya"},
    # Which statement about the forests of the Western Ghats and the Nilgiris is correct.
    "ghats": {"key": "sholas_nilgiri", "C08-M3": "teak_sal_evergreen", "C08-M5": "east_slopes_thicker", "C08-M1": "west_slopes_dry"},
    # Which statement about the tropical thorn forests is correct.
    "thorn": {"key": "small_leaves_long_roots", "C08-M4": "thorn_north_east", "C08-M1": "thorn_100_200", "C08-M2": "thorn_winter_fall"},
    # Which statement about India's protected areas is correct.
    "protected": {"key": "project_tiger", "C08-M9": "sanctuary_stricter", "C08-M10": "biosphere_no_people", "C08-M8": "keibul_mangrove"},
}
MODELS = mixed_models("C08", TABLE, 10)
