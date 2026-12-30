"""C01 where people live: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # A district has 24 lakh people and an area of 6,000 sq km. What is its population density?
    "q1": {"key": lambda v: v['p']/v['a'], "C01-M1": lambda v: v['p'], "C01-M2": lambda v: v['a']/v['p'], "C01-M5": lambda v: v['p']/v['a']/10},
    # Region P has 90 lakh people on 1,50,000 sq km. Region Q has 40 lakh people on 10,000 sq km. Which re
    "q2": {"key": "q_because_400", "C01-M1": "p_because_has", "C01-M2": "p_because_area", "C01-M3": "p_because_has_15"},
    # Which statement about the continents in 2019 is correct?
    "q3": {"key": "asia_had_about", "C01-M3": "asia_had_about_30", "C01-M1": "africa_most_crowded", "C01-M4": "south_america_crowded"},
    # Which of these places has few people even though a great river flows through it?
    "q4": {"key": "amazon_basin_3", "C01-M4": "ganga_plain_3", "C01-M3": "nile_valley_3", "C01-M1": "eastern_china_3"},
    # Two countries have equal populations, but the area of the first is four times that of the second. Ho
    "q5": {"key": "first_has_one", "C01-M2": "first_has_four", "C01-M1": "both_have_same", "C01-M3": "first_must_more"},
    # Why is Antarctica missing from a pie chart of the world's population by continent?
    "q6": {"key": "has_no_permanent", "C01-M3": "has_too_little", "C01-M1": "small_population_counted", "C01-M4": "people_live_ice"},
}
MODELS = mixed_models("C01", TABLE, 5)
