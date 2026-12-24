"""C09 States, Union Territories and Islands: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # (1) Lakshadweep is of coral origin; (2) the Andaman and Nicobar Islands are of coral origin.
    "origin": {"key": "one_only", "C09-M1": "two_only", "C09-M2": "both_true", "C09-M3": "neither_true"},
    # Which channel separates the Andaman Islands from the Nicobar Islands.
    "ten": {"key": "ten_degree", "C09-M6": "six_degree", "C09-M5": "nine_degree", "C09-M7": "duncan_passage"},
    # Which statement about Lakshadweep is correct.
    "laksh": {"key": "kavaratti_capital", "C09-M1": "laksh_mountain", "C09-M5": "ten_in_laksh", "C09-M6": "nine_to_maldives"},
    # India's only active volcano.
    "volcano": {"key": "barren", "C09-M4": "narcondam", "C09-M1": "minicoy", "C09-M3": "saddle_peak"},
    # (1) Himachal Pradesh borders Pakistan; (2) Himachal Pradesh borders China.
    "hp": {"key": "two_only", "C09-M9": "one_only", "C09-M8": "both_true", "C09-M10": "neither_true"},
    # Which statement about the Andaman and Nicobar Islands is correct.
    "andaman": {"key": "saddle_highest", "C09-M2": "an_coral", "C09-M4": "narcondam_active", "C09-M6": "ten_to_sumatra"},
}
MODELS = mixed_models("C09", TABLE, 10)
