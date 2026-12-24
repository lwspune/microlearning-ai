"""C01 Finding What the Passage States: answer models from a table keyed by params["q"] (named answers).

M1 true in the world but not in the passage, M2 the passage's words with the cause reversed, M3 a changed quantifier
or degree, M4 a detail about a different thing in the passage, M5 a stated fact in new words taken as not stated,
M6 trusts copied words over matched meaning, M7 misses the NOT in the question, M8 checks only part of the passage.
"""
from ._mix import mixed_models

TABLE = {
    # Mangroves: villages suffer less cyclone damage because the roots slow the waves.
    "mangrove_why": {"key": "roots_slow_waves", "C01-M1": "trees_break_wind", "C01-M3": "roots_stop_all_waves",
                     "C01-M4": "silt_forms_wall"},
    # Mangroves: (1) roots catch the soil rivers bring (stated as "trap silt"); (2) cleared in every district (some).
    "mangrove_stmts": {"key": "one_only", "C01-M6": "two_only", "C01-M3": "both", "C01-M5": "neither"},
    # Stepwells: which is NOT stated (watering fields is not in the passage).
    "stepwell_not": {"key": "watered_fields", "C01-M5": "cool_deep_levels", "C01-M7": "built_by_queens",
                     "C01-M8": "cleaned_for_tourists"},
    # Stepwells: most were no longer needed because piped water and hand pumps came.
    "stepwell_why": {"key": "pipes_and_pumps", "C01-M2": "filled_with_rubbish", "C01-M1": "land_grew_drier",
                     "C01-M4": "water_sank_deep"},
    # Bees: a poorer diet comes when wild flowers give way to one crop (M2 reverses diet -> winter losses).
    "bee_diet": {"key": "one_crop_replaces_flowers", "C01-M2": "losses_cause_diet", "C01-M3": "cannot_feed_on_crops",
                 "C01-M4": "mite_eats_food"},
    # Flood rescue: the major crossed first to show the villagers the bridge was safe.
    "major_first": {"key": "show_bridge_safe", "C01-M1": "lead_from_front", "C01-M6": "check_bridge_safe",
                    "C01-M4": "lead_villagers_out"},
}
MODELS = mixed_models("C01", TABLE, 8)
