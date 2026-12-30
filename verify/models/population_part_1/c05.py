"""C05 demographic transition: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # What makes the population grow so fast in stage 2 of the demographic transition?
    "q1": {"key": "death_rate_falls", "C05-M1": "birth_rate_rises", "C05-M5": "birth_rate_falls", "C05-M2": "both_rates_low"},
    # A country has a birth rate of 24 and a death rate of 12, and both have been falling for years. In wh
    "q2": {"key": "stage_3_late", "C05-M2": "stage_1_high", "C05-M3": "stage_5_declining", "C05-M5": "stage_2_early"},
    # Population growth is very small in both stage 1 and stage 4. How do the two stages differ?
    "q3": {"key": "both_rates_high", "C05-M2": "both_rates_low", "C05-M4": "stage_1_has", "C05-M1": "births_exceed_deaths"},
    # Which description fits a country in stage 5?
    "q4": {"key": "few_children_many", "C05-M4": "large_families_mostly", "C05-M1": "rising_birth_rate", "C05-M3": "falling_birth_rate"},
    # In stage 3 the birth rate is falling. The population of the country
    "q5": {"key": "still_grows_but", "C05-M3": "begins_fall_soon", "C05-M1": "grows_faster_than", "C05-M2": "stays_level_did"},
    # Which pair of countries does the textbook give as examples of stage 2?
    "q6": {"key": "niger_uganda_3", "C05-M2": "sweden_finland_3", "C05-M4": "usa_sweden_3", "C05-M3": "china_finland_3"},
}
MODELS = mixed_models("C05", TABLE, 5)
