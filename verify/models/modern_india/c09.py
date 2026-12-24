"""C09 The Early Congress and the Moderates: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The first major association of Indians, set up in Calcutta in 1851, speaking mainly for landlords.
    "bia": {"key": "british_indian_association", "C09-M1": "indian_association",
            "C09-M2": "east_india_association", "C09-M3": "indian_national_union"},
    # Which statement about the founding of the Congress is correct (Bombay, December 1885, 72 delegates).
    "founding": {"key": "bombay_1885_72", "C09-M3": "hume_presided", "C09-M4": "calcutta_naoroji",
                 "C09-M10": "safety_valve_agreed"},
    # Which statement about the Ilbert Bill is correct (Indian judges could try Europeans in criminal cases).
    "ilbert": {"key": "indian_judges_try_europeans", "C09-M5": "indians_opposed",
               "C09-M6": "lytton_brought", "C09-M7": "boycott_answer"},
    # (1) constitutional means: petitions, resolutions, meetings, speeches [true];
    # (2) British rule could not be reformed, so appeals were useless [false].
    "methods": {"key": "one_only", "C09-M7": "two_only", "C09-M8": "both", "C09-M9": "neither"},
    # Which statement about Dadabhai Naoroji is correct (elected to the House of Commons in 1892).
    "naoroji": {"key": "commons_1892", "C09-M4": "first_president", "C09-M2": "founded_indian_association",
                "C09-M9": "rule_made_richer"},
    # Which was a demand of the early Congress (civil service examinations in India as well as London).
    "demand": {"key": "ics_in_india", "C09-M7": "complete_independence", "C09-M9": "more_army_spending",
               "C09-M6": "repeal_ripon_press_act"},
}
MODELS = mixed_models("C09", TABLE, 10)
