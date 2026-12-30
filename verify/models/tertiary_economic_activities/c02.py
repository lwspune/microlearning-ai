"""C02 transportation: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which two oceans does the Panama Canal join?
    "q1": {"key": "atlantic_pacific_3", "C02-M1": "atlantic_indian_red", "C02-M5": "any_two_every", "C02-M4": "pacific_arctic_vladivostok"},
    # Between which two stations does the Trans-Australian Railway run?
    "q2": {"key": "perth_sydney_3", "C02-M4": "moscow_vladivostok_3", "C02-M3": "any_two_avoids", "C02-M1": "suez_panama_3"},
    # Why does most of the world's trade in goods still go by sea?
    "q3": {"key": "ships_carry_heavy", "C02-M2": "aeroplanes_carry_most", "C02-M3": "roads_can_built", "C02-M5": "every_stretch_coast"},
    # Why are there few long roads and railways in the Amazon region?
    "q4": {"key": "dense_forest_makes", "C02-M3": "relief_forest_have", "C02-M2": "all_goods_sent", "C02-M5": "coast_broken_so"},
    # A ship sails from Mumbai to London. What does it gain by using the Suez Canal?
    "q5": {"key": "need_not_sail", "C02-M1": "need_not_sail_round", "C02-M2": "can_travel_faster", "C02-M4": "can_load_goods"},
    # Which feature helps a natural port, such as Kochi?
    "q6": {"key": "broken_coast_deep", "C02-M5": "any_straight_coast", "C02-M3": "high_mountains_right", "C02-M2": "long_runway_close"},
}
MODELS = mixed_models("C02", TABLE, 5)
