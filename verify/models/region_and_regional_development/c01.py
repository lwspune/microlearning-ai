"""C01 what is a region: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # What makes an area a region?
    "q1": {"key": "feature_shared_all", "C01-M1": "size_least_one", "C01-M2": "river_or_mountain", "C01-M4": "nearness_other_such"},
    # Which does **not** belong with the others: Thar, Sahara, Himalaya, Gobi?
    "q2": {"key": "himalaya_answer_3", "C01-M4": "sahara_far_others", "C01-M1": "thar_smallest_them", "C01-M2": "none_all_them"},
    # Which of these is a political region?
    "q3": {"key": "pune_district_3", "C01-M2": "ganga_river_basin", "C01-M4": "hills_near_pune", "C01-M1": "none_district_too"},
    # Haveli taluka lies in Pune district, which lies in Maharashtra. Which statement is right?
    "q4": {"key": "all_three_regions", "C01-M3": "only_state_region", "C01-M1": "only_state_large", "C01-M2": "none_region_people"},
    # Which is a natural base for dividing an area into regions?
    "q5": {"key": "relief_answer_3", "C01-M2": "language_people_born", "C01-M4": "distance_capital_3", "C01-M3": "number_talukas_3"},
    # The Northern Plains of India include the Ganga–Yamuna plains and the Brahmaputra plains. What are th
    "q6": {"key": "sub_regions_one", "C01-M3": "not_regions_lie", "C01-M1": "too_small_called", "C01-M4": "parts_share_only"},
}
MODELS = mixed_models("C01", TABLE, 4)
