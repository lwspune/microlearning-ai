"""C04 Himalayan Rivers: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the Himalayan rivers is correct.
    "traits": {"key": "perennial", "C04-M1": "seasonal", "C04-M2": "all_tibet", "C04-M3": "after_uplift"},
    # Which statement about the rivers of the Indus system is correct.
    "indus": {"key": "beas_satluj", "C04-M4": "ravi_kullu", "C04-M2": "indus_ladakh", "C04-M5": "treaty_west"},
    # Below which place is the river first called the Ganga.
    "ganga_name": {"key": "devprayag", "C04-M6": "rudraprayag", "C04-M7": "gangotri", "C04-M8": "prayagraj"},
    # Which statement about the Ganga's tributaries is correct.
    "ganga_trib": {"key": "kosi_sorrow", "C04-M8": "chambal_ganga", "C04-M9": "subansiri_ganga", "C04-M10": "majuli_ganga"},
    # Which statement about the Brahmaputra is correct.
    "brahmaputra": {"key": "tsangpo_tibet", "C04-M2": "source_arunachal", "C04-M10": "padma_bangladesh", "C04-M9": "kosi_gandak"},
    # Which pair of a place and what happens there is correctly matched.
    "places": {"key": "farakka_hooghly", "C04-M6": "rudraprayag_bhagirathi", "C04-M4": "harike_ravi", "C04-M7": "gaumukh_ganga"},
}
MODELS = mixed_models("C04", TABLE, 10)
