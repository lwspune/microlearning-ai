"""C05 subsistence farming: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # In which type of farming is forest burnt and the field left after two or three years?
    "q1": {"key": "shifting_farming_3", "C05-M1": "intensive_subsistence_farming", "C05-M4": "farming_city_market", "C05-M3": "farming_land_stays"},
    # Why do shifting cultivators leave a field after two or three years?
    "q2": {"key": "soil_has_lost", "C05-M3": "ash_has_made", "C05-M2": "small_fields_always", "C05-M4": "have_sold_all"},
    # What is the yield per hectare in intensive subsistence farming, and why?
    "q3": {"key": "high_much_labour", "C05-M2": "low_plots_very", "C05-M1": "low_field_left", "C05-M4": "high_crop_grown"},
    # Which is the main crop of intensive subsistence farming?
    "q4": {"key": "rice_crowded_parts", "C05-M4": "tea_grown_mainly", "C05-M1": "any_crop_forest", "C05-M2": "none_small_plots"},
    # What do shifting and intensive subsistence farming have in common?
    "q5": {"key": "both_grow_food", "C05-M4": "both_grow_crops", "C05-M1": "both_leave_field", "C05-M2": "both_get_little"},
    # Which harm does shifting farming do as more people take it up?
    "q6": {"key": "forest_shrinks_soil", "C05-M3": "none_burning_makes", "C05-M1": "one_field_worked", "C05-M4": "food_sold_abroad"},
}
MODELS = mixed_models("C05", TABLE, 4)
