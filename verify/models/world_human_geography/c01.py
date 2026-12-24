"""C01 World Rivers, Canals and Straits: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the Congo is correct.
    "congo": {"key": "congo_twice", "C01-M1": "congo_most_water", "C01-M2": "congo_north", "C01-M9": "congo_mozambique"},
    # Which pair of a river and the sea or ocean it flows into is correctly matched.
    "mouths": {"key": "volga_caspian", "C01-M9": "mekong_andaman", "C01-M2": "nile_atlantic", "C01-M3": "danube_north_sea"},
    # Which statement about the world's lakes is correct.
    "lakes": {"key": "baikal_deepest", "C01-M4": "superior_largest", "C01-M5": "caspian_bosphorus", "C01-M9": "titicaca_chile"},
    # Which statement about the Suez Canal is correct.
    "suez": {"key": "sea_level_no_locks", "C01-M8": "africa_europe_isthmus", "C01-M7": "suez_persian_gulf", "C01-M6": "suez_1914"},
    # Which statement about the Strait of Hormuz is correct.
    "hormuz": {"key": "persian_gulf_oman", "C01-M8": "yemen_djibouti", "C01-M7": "red_sea_arabian", "C01-M9": "jeddah_hormuz"},
    # Which statement about straits and canals is correct.
    "straits": {"key": "dover_england_france", "C01-M8": "bosphorus_africa", "C01-M7": "florida_caribbean", "C01-M6": "panama_sea_level"},
}
MODELS = mixed_models("C01", TABLE, 9)
