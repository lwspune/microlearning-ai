"""C13 Artificial hybridisation and false fruits: answer models from a table keyed by params["q"]: named answers, or numbers from the inputs."""
from ._mix import mixed_models

TABLE = {
    "emasculation": {"key": "remove_anthers", "C13-M1": "remove_stigma", "C13-M2": "cover_flower", "C13-M3": "dust_pollen"},
    "order": {"key": "e_b_d", "C13-M4": "b_e_d", "C13-M5": "d_e_b", "C13-M6": "e_d_b"},
    "not_false": {"key": "mango", "C13-M7": "apple", "C13-M8": "strawberry", "C13-M9": "cashew"},
    "why_apple": {"key": "thalamus", "C13-M10": "no_fertilization", "C13-M11": "flesh_ovule", "C13-M12": "flesh_ovary"},
    "skip": {"key": "emasculation", "C13-M13": "bagging", "C13-M14": "dusting", "C13-M15": "bagging_again"},
    "why_bag": {"key": "no_stray", "C13-M16": "own_pollen", "C13-M17": "ripen", "C13-M18": "seedless"},
}
MODELS = mixed_models("C13", TABLE, 18)
