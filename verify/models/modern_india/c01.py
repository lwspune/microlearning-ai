"""C01 The European Trading Companies: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the early European companies is correct (Dutch company formed 1602, after the English).
    "early": {"key": "dutch_after_english", "C01-M2": "english_factory_first", "C01-M4": "gama_at_goa",
              "C01-M5": "fort_william_madras"},
    # Order in which the four powers set up their first factories in India.
    "order": {"key": "p_d_e_f", "C01-M1": "e_p_d_f", "C01-M2": "p_e_d_f", "C01-M3": "p_d_f_e"},
    # What Farrukhsiyar's farman of 1717 gave the English Company.
    "farman": {"key": "duty_free_bengal", "C01-M6": "bombay_gift", "C01-M7": "english_monopoly",
               "C01-M8": "diwani_bengal"},
    # Which statement about the French in India is correct.
    "french": {"key": "wandiwash_decisive", "C01-M3": "french_formed_first", "C01-M9": "plassey_ended_french",
               "C01-M10": "pondicherry_lost"},
    # How Bombay came to the English Company.
    "bombay": {"key": "dowry_lease", "C01-M5": "charnock_founded", "C01-M6": "seized_by_force",
               "C01-M7": "charter_grant"},
    # Which statement is correct (Roe at Jahangir's court).
    "roe": {"key": "roe_jahangir", "C01-M1": "english_first_by_sea", "C01-M4": "calicut_capital",
            "C01-M8": "diwani_1717"},
}
MODELS = mixed_models("C01", TABLE, 10)
