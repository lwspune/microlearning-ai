"""C03 human factors: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which of these is a human factor affecting the distribution of population?
    "q1": {"key": "transportation_answer_3", "C03-M1": "climate_answer_3", "C03-M2": "soil_answer_3", "C03-M3": "relief_answer_3"},
    # The Appalachian region of the USA is densely populated mainly because of
    "q2": {"key": "coal_iron_mined", "C03-M1": "level_plains_black", "C03-M3": "law_forbidding_people", "C03-M4": "lack_roads_leading"},
    # People live and work in parts of the hot deserts of South-West Asia today mainly because
    "q3": {"key": "mineral_oil_found", "C03-M2": "climate_there_no", "C03-M1": "soil_there_deep", "C03-M3": "governments_stopped_people"},
    # The population of Ambegaon Budruk near Pune rose sharply between 2005 and 2019. The satellite pictur
    "q4": {"key": "highway_passing_through", "C03-M1": "change_milder_climate", "C03-M2": "discovery_gold_under", "C03-M4": "people_using_highway"},
    # The government of Japan gives people money to move out of Tokyo. This shows that government policy c
    "q5": {"key": "lower_population_crowded", "C03-M3": "only_ever_raise", "C03-M2": "never_work_where", "C03-M1": "change_relief_climate"},
    # Irrigation and fertilisers are brought to a farming district. How is this likely to affect its popul
    "q6": {"key": "can_support_more", "C03-M4": "loses_people_new", "C03-M2": "no_change_only", "C03-M3": "loses_people_government"},
}
MODELS = mixed_models("C03", TABLE, 4)
