"""C08 The frog: answer models from a table keyed by params["q"] (named answers and counts)."""
from sympy import Integer

from ._mix import mixed_models

TABLE = {
    # Pairs of cranial nerves from the frog's brain.
    "cranial": {"key": lambda v: Integer(10), "C08-M1": lambda v: Integer(12), "C08-M2": lambda v: Integer(20), "C08-M3": lambda v: Integer(31)},
    # In water, a frog respires through ...
    "water": {"key": "skin_only", "C08-M4": "lungs", "C08-M5": "skin_and_buccal", "C08-M6": "gills"},
    # The renal portal system links ...
    "renal_portal": {"key": "kidney_lower_body", "C08-M7": "liver_intestine", "C08-M8": "lungs_heart", "C08-M9": "kidney_heart"},
    # The vessel that brings deoxygenated blood from the body to the heart.
    "to_heart": {"key": "vena_cava", "C08-M10": "pulmonary_vein", "C08-M11": "aorta", "C08-M9": "hepatic_portal_vein"},
    # A male frog differs from a female in having ...
    "male": {"key": "pad_forelimb", "C08-M12": "webbed_hind_feet", "C08-M13": "pad_hindlimb", "C08-M14": "nictitating_membrane"},
}
MODELS = mixed_models("C08", TABLE, 14)
