"""C04 Economic Activities: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Activities that create, rearrange and interpret new and existing ideas.
    "quinary": {"key": "quinary", "C04-M2": "quaternary", "C04-M3": "tertiary", "C04-M9": "secondary"},
    # Which statement about primary activities is correct.
    "primary": {"key": "env_direct", "C04-M1": "ore_steel_primary", "C04-M4": "primary_blue_collar", "C04-M6": "ranching_subsistence"},
    # Very large mechanised wheat farms of the mid-latitude interiors: low yield per acre, high per person.
    "grain": {"key": "extensive_grain", "C04-M7": "intensive_subsistence", "C04-M8": "mixed_farming", "C04-M10": "plantation"},
    # Which statement about herding and farming is correct.
    "herding": {"key": "gaddis_summer_up", "C04-M5": "tundra_south_summer", "C04-M6": "nomads_ranches", "C04-M7": "paddy_high_per_worker"},
    # Which statement about manufacturing industries is correct.
    "industry": {"key": "footloose_anywhere", "C04-M1": "sugar_mill_primary", "C04-M4": "high_tech_blue_majority", "C04-M9": "robot_plant_quaternary"},
    # Which statement about the knowledge sector is correct.
    "knowledge": {"key": "kpo_skilled", "C04-M2": "quaternary_gold_collar", "C04-M3": "quaternary_not_outsourced", "C04-M9": "software_secondary"},
}
MODELS = mixed_models("C04", TABLE, 10)
