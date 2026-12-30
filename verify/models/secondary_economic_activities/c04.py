"""C04 industrial regions: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # What is an industrial region?
    "q1": {"key": "area_high_concentration", "C04-M1": "any_area_industry", "C04-M4": "any_area_where", "C04-M2": "area_south_set"},
    # In which hemisphere are most of the world's industrial regions?
    "q2": {"key": "northern_answer_3", "C04-M2": "southern_answer_3", "C04-M1": "both_equally_3", "C04-M4": "whichever_has_more"},
    # Which industrial region is in Germany?
    "q3": {"key": "ruhr_answer_3", "C04-M3": "yangtze_valley_3", "C04-M4": "any_region_iron", "C04-M2": "witwatersrand_south_3"},
    # How did the Great Lakes help industry in the USA?
    "q4": {"key": "ships_carried_ore", "C04-M4": "gave_iron_ore", "C04-M1": "spread_industry_evenly", "C04-M3": "joined_ruhr_steel"},
    # Japan has few minerals, yet it is a great industrial country. What does this show?
    "q5": {"key": "ports_skill_money", "C04-M4": "minerals_decide_everything", "C04-M1": "any_country_all", "C04-M2": "industry_grows_best"},
    # Why is industry on many southern continents found near the coast?
    "q6": {"key": "ports_there_bring", "C04-M1": "industry_even_so", "C04-M4": "all_minerals_lie", "C04-M2": "south_has_more"},
}
MODELS = mixed_models("C04", TABLE, 4)
