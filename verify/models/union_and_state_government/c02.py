"""C02 The Vice-President: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Who elects the Vice-President (Article 66).
    "elect": {"key": "all_mps", "C02-M1": "mps_and_mlas", "C02-M2": "elected_mps_only", "C02-M3": "rs_members_only"},
    # How the Vice-President is removed (Article 67(b)).
    "remove": {"key": "rs_resolution_ls_agrees", "C02-M3": "rs_alone", "C02-M4": "impeachment", "C02-M5": "ls_starts"},
    # Which statement about the Vice-President's term is correct.
    "term": {"key": "no_term_limit", "C02-M3": "six_year_term", "C02-M8": "rest_of_term_vp", "C02-M9": "one_term_only"},
    # The Vice-President resigns mid-term: how the vacancy is filled (Article 68(2)).
    "vp_vacancy": {"key": "as_soon_as_possible", "C02-M6": "within_six_months", "C02-M7": "deputy_chairman_vp", "C02-M8": "rest_of_old_term"},
    # The President dies in office: the Vice-President's part (Articles 62, 64, 65).
    "pres_vacancy": {"key": "acts_until_new", "C02-M6": "no_limit_president", "C02-M8": "finishes_term", "C02-M10": "chairs_rs_too"},
    # Which statement about the Vice-President is correct (disputes, eligibility, seat, electors).
    "mixed": {"key": "sc_disputes", "C02-M1": "lok_sabha_qualified", "C02-M2": "nominated_no_vote", "C02-M3": "keeps_seat"},
}
MODELS = mixed_models("C02", TABLE, 10)
