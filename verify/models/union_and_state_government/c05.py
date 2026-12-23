"""C05 How Parliament makes laws: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # (1) a Money Bill is not introduced in the Rajya Sabha; (2) the Rajya Sabha cannot reject it, only recommend.
    "money_bill": {"key": "both_true", "C05-M1": "two_only", "C05-M2": "one_only", "C05-M3": "neither_true"},
    # The Rajya Sabha does not return a Money Bill within 14 days (Article 109(5)).
    "fourteen_days": {"key": "deemed_passed", "C05-M2": "joint_sitting_called", "C05-M3": "no_time_limit",
                      "C05-M4": "bill_lapses"},
    # When the President may call a joint sitting (Article 108(1)).
    "js_when": {"key": "ordinary_six_months", "C05-M2": "money_six_months", "C05-M3": "money_rejected",
                "C05-M5": "amendment_rejected"},
    # The majority that passes a bill at a joint sitting (Article 108(4)).
    "js_majority": {"key": "present_voting", "C05-M3": "each_house", "C05-M5": "two_thirds_pv",
                    "C05-M6": "total_members"},
    # (1) the President may return an ordinary bill; (2) may withhold after it is passed again; (3) may return a
    # Money Bill (Article 111).
    "assent": {"key": "one_only", "C05-M2": "one_three", "C05-M7": "one_two", "C05-M8": "none_true"},
    # Which statement about the Union Budget is correct (Articles 113, 114, 266(3)).
    "budget": {"key": "law_needed", "C05-M1": "rs_first", "C05-M9": "judges_voted", "C05-M10": "fm_draws"},
}
MODELS = mixed_models("C05", TABLE, 10)
