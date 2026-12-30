"""C04 animal husbandry mining: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which primary activity is **not** directly related to latitude?
    "q1": {"key": "mining_answer_3", "C04-M1": "none_every_one", "C04-M2": "animal_husbandry_cattle", "C04-M4": "wheat_farming_pampas"},
    # In which region of South America is animal husbandry carried on commercially?
    "q2": {"key": "pampas_answer_3", "C04-M4": "prairies_answer_3", "C04-M2": "amazon_forest_3", "C04-M1": "gold_mines_coast"},
    # Between which latitudes is animal husbandry mainly found?
    "q3": {"key": "n_30_60_n", "C04-M2": "n_0_10_n", "C04-M4": "n_60_90_n", "C04-M1": "all_latitudes_0"},
    # A valuable ore is found in high, roadless mountains, but no mine is opened. What is the best explana
    "q4": {"key": "digging_carrying_ore", "C04-M3": "has_not_been", "C04-M1": "ores_can_mined", "C04-M2": "mines_open_first"},
    # Why is animal husbandry little developed in the equatorial region?
    "q5": {"key": "dense_forest_harsh", "C04-M2": "fodder_rich_but", "C04-M1": "there_no_mines", "C04-M4": "steppes_there_used"},
    # What does the Mumbai High area in the Arabian Sea produce?
    "q6": {"key": "mineral_oil_natural", "C04-M3": "nothing_mines_open", "C04-M1": "no_minerals_lies", "C04-M4": "beef_downs_grassland"},
}
MODELS = mixed_models("C04", TABLE, 4)
