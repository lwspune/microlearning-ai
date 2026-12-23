"""C06 Emergency provisions: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which one is an effect of a national emergency under Article 352.
    "effects": {"key": "state_list_laws", "C06-M1": "states_dismissed", "C06-M2": "sc_pay_cut", "C06-M8": "art19_any_ground"},
    # What the Constitution requires of Parliament once a national emergency is proclaimed.
    "approval": {"key": "one_month", "C06-M3": "two_months", "C06-M4": "six_months", "C06-M5": "no_say"},
    # How long an approved national emergency stays in force.
    "duration": {"key": "renew_no_limit", "C06-M3": "until_revoked", "C06-M6": "three_year_cap", "C06-M7": "six_month_cap"},
    # Which statement about President's rule under Article 356 is correct.
    "pres_rule": {"key": "no_report_needed", "C06-M2": "hc_pay_cut", "C06-M6": "approve_one_month", "C06-M10": "beyond_courts"},
    # (1) Article 19 is suspended automatically when the ground is armed rebellion; (2) the President cannot
    # suspend the enforcement of Articles 20 and 21.
    "rights": {"key": "two_only", "C06-M3": "one_only", "C06-M8": "both_true", "C06-M9": "neither_true"},
    # A ground for a national emergency under Article 352 as it reads now.
    "grounds": {"key": "armed_rebellion", "C06-M1": "state_breakdown", "C06-M2": "financial_threat", "C06-M3": "internal_disturbance"},
}
MODELS = mixed_models("C06", TABLE, 10)
