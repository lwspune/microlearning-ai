"""C03 economic location factors: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which of these is a footloose industry?
    "q1": {"key": "diamond_cutting_3", "C03-M1": "cement_making_near", "C03-M2": "car_making_parts", "C03-M4": "any_industry_inside"},
    # What is the main purpose of a Special Economic Zone?
    "q2": {"key": "increase_production_export", "C03-M4": "keep_factories_off", "C03-M3": "stop_private_firms", "C03-M1": "tie_each_industry"},
    # Makers of utensils, car parts and rail engines settle round a steel plant. What is this called?
    "q3": {"key": "agglomeration_answer_3", "C03-M2": "split_location_3", "C03-M1": "footloose_industry_3", "C03-M4": "protected_zone_3"},
    # A car's engine, glass and tyres are made in three towns and joined in a fourth. What is this called?
    "q4": {"key": "split_location_3", "C03-M2": "agglomeration_answer_3", "C03-M3": "government_control_3", "C03-M1": "footloose_market_3"},
    # How can a government draw industries to a backward region?
    "q5": {"key": "offering_land_loans", "C03-M3": "cannot_only_owners", "C03-M4": "declaring_region_protected", "C03-M2": "spreading_each_factory"},
    # Why do footloose industries have no strong tie to one place?
    "q6": {"key": "materials_products_light", "C03-M1": "raw_material_heavy", "C03-M2": "parts_must_made", "C03-M3": "owners_not_allowed"},
}
MODELS = mixed_models("C03", TABLE, 4)
