"""C01 The President: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Who elects the President (Article 54).
    "elect": {"key": "elected_mps_mlas", "C01-M1": "direct_vote", "C01-M2": "parliament_only", "C01-M3": "all_legislators"},
    # What the President does with the Council of Ministers' advice (Article 74).
    "advice": {"key": "bound_return_once", "C01-M4": "own_judgement", "C01-M5": "no_return", "C01-M6": "return_endlessly"},
    # Which statement about an ordinance (Article 123) is correct.
    "ordinance": {"key": "six_weeks_reassembly", "C01-M4": "ord_own_judgement", "C01-M7": "while_sitting", "C01-M8": "six_months_issue"},
    # Which statement about impeachment (Article 61) is correct.
    "impeach": {"key": "either_house", "C01-M2": "rs_starts", "C01-M9": "misbehaviour", "C01-M10": "mlas_vote"},
    # Which statement about the power of pardon (Article 72) is correct.
    "pardon": {"key": "court_martial_president", "C01-M4": "mercy_own_judgement", "C01-M11": "governor_court_martial", "C01-M12": "no_pardon_after_sc"},
    # Which statement about the President is correct (emergency, election, ministers, removal).
    "mixed": {"key": "cabinet_writing", "C01-M3": "nominated_vote", "C01-M4": "dismiss_minister", "C01-M9": "removed_misbehaviour"},
}
MODELS = mixed_models("C01", TABLE, 12)
