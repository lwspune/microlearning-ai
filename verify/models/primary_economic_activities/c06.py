"""C06 commercial farming: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which set describes extensive commercial farming?
    "q1": {"key": "large_farm_machines", "C06-M3": "small_farm_machines", "C06-M2": "large_farm_local", "C06-M5": "large_farm_food"},
    # In extensive farming the yield per hectare is low. Why is the income per person high?
    "q2": {"key": "few_people_machines", "C06-M1": "each_hectare_gives", "C06-M3": "farm_small_so", "C06-M5": "family_eats_crop"},
    # Tea, coffee, rubber and cocoa grown on large estates are examples of
    "q3": {"key": "plantation_farming_3", "C06-M2": "extensive_grain_farming", "C06-M4": "market_gardening_beside", "C06-M5": "subsistence_farming_3"},
    # Why are market gardens close to big cities?
    "q4": {"key": "vegetables_milk_must", "C06-M4": "chance_distance_does", "C06-M3": "very_large_fields", "C06-M5": "growers_eat_most"},
    # How does a plantation differ from an extensive grain farm?
    "q5": {"key": "tropical_depends_local", "C06-M2": "temperate_depends_machines", "C06-M3": "very_small_grows", "C06-M1": "gives_higher_yield"},
    # The book's 2018 figures for people in primary work are: Africa 47%, Asia 24%, North America 15%, Eur
    "q6": {"key": "machines_do_most", "C06-M3": "farms_too_small", "C06-M5": "farms_feed_only", "C06-M1": "each_hectare_there"},
}
MODELS = mixed_models("C06", TABLE, 5)
