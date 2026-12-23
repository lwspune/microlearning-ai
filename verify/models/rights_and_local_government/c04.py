"""C04 Fundamental Duties: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # How Article 51A came into the Constitution.
    "amend": {"key": "amend_42", "C04-M3": "amend_44", "C04-M6": "amend_86", "C04-M2": "original_1950"},
    # How many duties the 42nd Amendment added, and how many Article 51A lists today.
    "count": {"key": "ten_eleven", "C04-M4": "ten_ten", "C04-M5": "eight_nine", "C04-M6": "eleven_eleven"},
    # Which statement about the Fundamental Duties is correct.
    "which_true": {"key": "parliament_laws", "C04-M7": "courts_enforce", "C04-M8": "binds_foreigners",
                   "C04-M1": "binds_state"},
    # What the 86th Amendment (2002) added to Part IVA.
    "amend86": {"key": "clause_k", "C04-M1": "state_childcare", "C04-M4": "nothing_iva", "C04-M6": "whole_51a"},
    # Which one is included in Article 51A.
    "in51a": {"key": "scientific_temper", "C04-M1": "civil_code", "C04-M10": "pay_taxes", "C04-M7": "court_penalty"},
    # Which one is NOT a Fundamental Duty.
    "not_fd": {"key": "voting_d", "C04-M1": "environment_d", "C04-M4": "education_k_d", "C04-M9": "defence_d"},
}
MODELS = mixed_models("C04", TABLE, 10)
