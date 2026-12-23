"""C06 Panchayati Raj and local government: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about local government in India is correct (Ripon's resolution of 1882).
    "history": {"key": "ripon_1882", "C06-M1": "art40_terms", "C06-M3": "amend74_panchayats",
                "C06-M8": "tiers_from_73rd"},
    # Where the three-tier system was first proposed.
    "three_tier": {"key": "balwantrai_mehta", "C06-M2": "ashok_mehta", "C06-M8": "amend_73rd",
                   "C06-M1": "article_40"},
    # Which subject is in the Eleventh Schedule.
    "eleventh": {"key": "land_improvement", "C06-M6": "police", "C06-M3": "urban_planning",
                 "C06-M9": "higher_education"},
    # Which statement about panchayats under Part IX is correct.
    "part_ix": {"key": "sc_st_proportion", "C06-M4": "eci_panchayats", "C06-M5": "president_243i",
                "C06-M7": "intermediate_always"},
    # How many of four pairs are correctly matched (Part IXA, 243ZD, Ashok Mehta, Eleventh Schedule).
    "pairs": {"key": "three", "C06-M3": "one", "C06-M2": "two", "C06-M10": "all_four"},
    # Which statement about the 74th Amendment is correct.
    "amend74": {"key": "twelfth_18", "C06-M3": "part_ix_eleventh", "C06-M10": "dpc_243ze",
                "C06-M4": "eci_municipal"},
}
MODELS = mixed_models("C06", TABLE, 10)
