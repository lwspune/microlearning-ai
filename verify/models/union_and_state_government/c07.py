"""C07 The Supreme Court and the High Courts: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which jurisdiction hears a dispute between the Government of India and a state.
    "centre_state": {"key": "original_131", "C07-M1": "appellate_132", "C07-M2": "writ_32", "C07-M3": "advisory_143"},
    # (1) Only the President can refer a question under Article 143; (2) the opinion binds the President.
    "art143": {"key": "one_only", "C07-M1": "neither_true", "C07-M3": "two_only", "C07-M4": "both_true"},
    # (1) The President appoints every Supreme Court judge; (2) removal only after a special address of each House.
    "appoint_remove": {"key": "both_true", "C07-M5": "neither_true", "C07-M6": "two_only", "C07-M7": "one_only"},
    # Which statement about the salaries of Supreme Court judges is correct.
    "salaries": {"key": "charged_cfi", "C07-M5": "court_fixes", "C07-M7": "president_cuts", "C07-M10": "voted_yearly"},
    # Which statement about High Court judges is correct.
    "hc_judges": {"key": "transfer_222", "C07-M7": "pleasure", "C07-M9": "governor_appoints", "C07-M10": "state_votes_pay"},
    # How a common High Court for two or more states is set up.
    "common_hc": {"key": "parliament_law", "C07-M5": "sc_order", "C07-M7": "president_order", "C07-M8": "amendment"},
}
MODELS = mixed_models("C07", TABLE, 10)
