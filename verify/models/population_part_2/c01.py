"""C01 population pyramids: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # What does a broad base in a population pyramid show?
    "q1": {"key": "large_number_children", "C01-M1": "large_number_old", "C01-M3": "large_total_population", "C01-M4": "long_average_length"},
    # Which type of pyramid is shown here?
    "q2": {"key": "expansive_answer_3", "C01-M2": "constrictive_answer_3", "C01-M3": "stationary_answer_3", "C01-M5": "two_countries_compared"},
    # Which description fits a constrictive pyramid?
    "q3": {"key": "narrow_base_broad", "C01-M2": "broad_base_narrow", "C01-M1": "few_old_people", "C01-M3": "equal_bars_showing"},
    # A country has a broad apex in its pyramid. On what will it probably have to spend more?
    "q4": {"key": "medical_care_elderly", "C01-M1": "primary_schools_children", "C01-M4": "care_large_families", "C01-M3": "food_rising_population"},
    # The bars of a pyramid are almost equal from the base up to old age. What does this tell you?
    "q5": {"key": "birth_death_rates", "C01-M4": "birth_death_rates_high", "C01-M2": "base_expanding_so", "C01-M5": "two_countries_have"},
    # In a population pyramid, what do the bars to the left and right of the middle line show?
    "q6": {"key": "males_females_each", "C01-M5": "population_two_different", "C01-M1": "old_people_children", "C01-M3": "total_population_growth"},
}
MODELS = mixed_models("C01", TABLE, 5)
