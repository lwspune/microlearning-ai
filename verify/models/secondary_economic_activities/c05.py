"""C05 industries by material output: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Leather bags and shoes are made by which kind of industry?
    "q1": {"key": "pastoral_based_3", "C05-M3": "agro_based_3", "C05-M4": "basic_raw_material", "C05-M1": "heavy_people_wear"},
    # Why is the iron and steel industry called a basic industry?
    "q2": {"key": "product_used_other", "C05-M1": "product_ready_people", "C05-M2": "makes_small_parts", "C05-M4": "raw_material_dug"},
    # A factory makes tyres and sells them to a car company. It is
    "q3": {"key": "ancillary_industry_3", "C05-M2": "consumer_industry_3", "C05-M1": "basic_industry_sells", "C05-M3": "agro_based_industry"},
    # Which pair is correct?
    "q4": {"key": "medicines_consumer_industry", "C05-M1": "steel_consumer_industry", "C05-M2": "nails_tyres_consumer", "C05-M3": "cheese_agro_based"},
    # Paper and resin are products of which kind of industry, by raw material?
    "q5": {"key": "forest_based_3", "C05-M3": "agro_based_3", "C05-M4": "consumer_answer_3", "C05-M1": "basic_home_use"},
    # A sugar mill sells sugar in shops. Which two labels fit it?
    "q6": {"key": "agro_based_consumer", "C05-M4": "consumer_material_agro", "C05-M1": "agro_based_basic", "C05-M3": "pastoral_based_consumer"},
}
MODELS = mixed_models("C05", TABLE, 4)
