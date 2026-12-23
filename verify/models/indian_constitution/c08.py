"""C08 Landmark amendments: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which amendment brought in the anti-defection provisions (the Tenth Schedule).
    "defection": {"key": "amend_52", "C08-M1": "amend_42", "C08-M3": "amend_61", "C08-M7": "amend_91"},
    # Which amendment brought in GST and the GST Council.
    "gst": {"key": "amend_101", "C08-M1": "amend_42", "C08-M4": "amend_103", "C08-M8": "no_amend_law"},
    # Which pair of an amendment and its change is correctly matched.
    "pair_right": {"key": "seventh_states", "C08-M2": "fortyfourth_duties", "C08-M3": "fiftysecond_vote",
                   "C08-M6": "eightysixth_concurrent"},
    # Which pair of an amendment and its change is NOT correctly matched.
    "pair_wrong": {"key": "fortysecond_rte", "C08-M4": "hundredthird_ews", "C08-M5": "first_ninth",
                   "C08-M7": "ninetyfirst_cap"},
    # Which amendment took the right to property out of the Fundamental Rights.
    "property": {"key": "amend_44", "C08-M2": "amend_42", "C08-M9": "amend_1", "C08-M10": "never_right"},
    # Which amendment capped the Union council of ministers at 15% of the Lok Sabha.
    "cap": {"key": "amend_91", "C08-M1": "amend_42", "C08-M7": "amend_52", "C08-M10": "since_1950"},
}
MODELS = mixed_models("C08", TABLE, 10)
