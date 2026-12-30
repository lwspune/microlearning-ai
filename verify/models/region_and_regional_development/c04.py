"""C04 development factors: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Antarctica has minerals but is not developed. What is the best reason?
    "q1": {"key": "climate_too_harsh", "C04-M1": "developed_minerals_bring", "C04-M3": "few_people_live", "C04-M2": "needs_only_larger"},
    # How can a landlocked position slow down development?
    "q2": {"key": "trade_costs_more", "C04-M4": "cannot_position_has", "C04-M1": "cannot_if_land", "C04-M2": "population_there_always"},
    # Region A has 70 dependents for every 100 workers; region B has 40. Other things being equal, which c
    "q3": {"key": "b_fewer_dependents", "C04-M5": "more_dependents_bring", "C04-M2": "has_more_people", "C04-M4": "both_alike_people"},
    # A region has forests, water and minerals but very few people. What is likely?
    "q4": {"key": "resources_stay_largely", "C04-M3": "develops_fastest_few", "C04-M1": "developed_resources_enough", "C04-M5": "gains_having_many"},
    # How does land use usually change as a region develops?
    "q5": {"key": "land_under_homes", "C04-M1": "more_land_left", "C04-M2": "more_people_move", "C04-M4": "land_use_stays"},
    # Which mix is most helpful to a region's development?
    "q6": {"key": "good_resources_skilled", "C04-M1": "large_resources_whoever", "C04-M2": "largest_possible_population", "C04-M3": "smallest_possible_population"},
}
MODELS = mixed_models("C04", TABLE, 5)
