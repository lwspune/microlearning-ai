"""C04 Parliament and the Company: 1773 to 1858: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which Act set up the Board of Control (Pitt's India Act, 1784).
    "board": {"key": "pitt_1784", "C04-M3": "regulating_1773", "C04-M7": "charter_1853", "C04-M4": "goi_1858"},
    # Which Act ended the Company's monopoly of trade with India (Charter Act, 1813).
    "monopoly": {"key": "charter_1813", "C04-M9": "regulating_1773", "C04-M6": "charter_1833", "C04-M10": "goi_1858"},
    # Which change the Charter Act of 1833 made (Governor-General of Bengal became Governor-General of India).
    "act1833": {"key": "gg_india", "C04-M1": "gg_bengal", "C04-M2": "viceroy_title", "C04-M6": "trade_opened"},
    # (1) 1773 made Hastings the first Governor-General of India; (2) Canning became the first Viceroy in 1858.
    "titles": {"key": "two_only", "C04-M1": "both_true", "C04-M8": "one_only", "C04-M2": "neither_true"},
    # Which was a provision of the Charter Act of 1813 (Rs 1 lakh a year for education).
    "act1813": {"key": "education_lakh", "C04-M5": "tea_china_ended", "C04-M6": "india_monopoly_renewed",
                "C04-M9": "servants_barred"},
    # Which statement about the Government of India Act 1858 is correct (Secretary of State for India).
    "act1858": {"key": "sec_of_state", "C04-M4": "board_set_up", "C04-M10": "trade_ended", "C04-M2": "bentinck_viceroy"},
}
MODELS = mixed_models("C04", TABLE, 10)
