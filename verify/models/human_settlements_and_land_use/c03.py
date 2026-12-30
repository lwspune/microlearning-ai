"""C03 urban functions: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # As a town grows into a city, its functions usually
    "q1": {"key": "increase_number_3", "C03-M1": "stay_limited_single", "C03-M2": "change_mining_religious", "C03-M3": "depend_only_size"},
    # Which town is matched correctly with its main function?
    "q2": {"key": "jamshedpur_industrial_3", "C03-M2": "dhanbad_tourism_3", "C03-M3": "varanasi_mega_city", "C03-M1": "mumbai_port_only"},
    # A town has a large army camp around which shops and schools have grown. Its main function makes it a
    "q3": {"key": "cantonment_town_3", "C03-M2": "religious_town_3", "C03-M3": "class_i_town", "C03-M1": "town_one_function"},
    # A city has 32 lakh people. By the Indian Census it is a
    "q4": {"key": "metropolitan_city_3", "C03-M4": "mega_city_3", "C03-M3": "commercial_city_3", "C03-M2": "cantonment_answer_3"},
    # On what basis is a city called a mega city?
    "q5": {"key": "population_one_crore", "C03-M4": "population_ten_lakh", "C03-M3": "function_centre_government", "C03-M2": "factories_mines_markets"},
    # Pune is called an educational city. This means that
    "q6": {"key": "education_best_known", "C03-M1": "nothing_but_education", "C03-M3": "has_less_than", "C03-M2": "mainly_mining_town"},
}
MODELS = mixed_models("C03", TABLE, 4)
