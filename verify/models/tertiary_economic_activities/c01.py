"""C01 service sector: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which of these is a tertiary activity?
    "q1": {"key": "transport_goods_road", "C01-M2": "catching_fish_sea", "C01-M1": "making_cloth_yarn", "C01-M4": "growing_wheat_rich"},
    # Why are tertiary activities called the service sector?
    "q2": {"key": "people_pay_help", "C01-M1": "change_raw_materials", "C01-M2": "give_raw_materials", "C01-M3": "free_climate_land"},
    # Fresh grapes are exported by air, but cotton by sea. Why?
    "q3": {"key": "grapes_spoil_quickly", "C01-M3": "chance_nature_has", "C01-M1": "grapes_made_factories", "C01-M2": "grapes_primary_cotton"},
    # Shares of national income in 2018 (primary, secondary, tertiary): P is 29%, 33%, 38%; Q is 1%, 22%, 
    "q4": {"key": "q_most_income", "C01-M4": "p_developed_countries", "C01-M1": "p_transport_trade", "C01-M3": "neither_services_do"},
    # A shopkeeper buys pots from a potter and sells them. What are the two people's activities?
    "q5": {"key": "potter_secondary_shopkeeper", "C01-M1": "both_secondary_both", "C01-M2": "potter_tertiary_shopkeeper", "C01-M4": "both_primary_most"},
    # Why are markets always found near settlements?
    "q6": {"key": "buyers_live_there", "C01-M3": "markets_can_anywhere", "C01-M2": "raw_material_dug", "C01-M4": "farm_land_richest"},
}
MODELS = mixed_models("C01", TABLE, 4)
