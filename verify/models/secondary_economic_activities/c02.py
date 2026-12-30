"""C02 physical location factors: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Why are sugar mills built close to sugarcane fields?
    "q1": {"key": "cane_heavy_loses", "C02-M2": "sugar_weighs_more", "C02-M4": "power_mill_can", "C02-M3": "dry_air_near"},
    # Which industry gains weight, and so stands near its market?
    "q2": {"key": "bakery_answer_3", "C02-M1": "sugar_mill_3", "C02-M3": "spinning_mill_dry", "C02-M4": "aluminium_works_own"},
    # Why did the early cotton mills grow up in Mumbai?
    "q3": {"key": "humid_air_kept", "C02-M3": "dry_air_made", "C02-M1": "cloth_weighs_far", "C02-M4": "electricity_could_used"},
    # Assertion: Mumbai's humid climate helped its cotton textile industry. Reason: Industries need plenty
    "q4": {"key": "both_true_but", "C02-M3": "assertion_false_cotton", "C02-M4": "reason_false_most", "C02-M1": "assertion_false_mills"},
    # Which factory is most free to stand far from its source of power?
    "q5": {"key": "one_runs_electricity", "C02-M4": "one_burns_coal", "C02-M1": "one_melts_ore", "C02-M2": "one_bakes_firewood"},
    # 8 tonnes of ore give 1 tonne of metal. Where is the metal works cheapest to run, if carriage is the 
    "q6": {"key": "near_ore_mine", "C02-M2": "near_city_buys", "C02-M3": "any_dry_place", "C02-M4": "next_power_station"},
}
MODELS = mixed_models("C02", TABLE, 4)
