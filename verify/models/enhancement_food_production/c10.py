"""C10 Biofortification: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # What biofortification is.
    "meaning": {"key": "breeding_for_nutrients", "C10-M1": "adding_after_harvest", "C10-M2": "fertilizer_yield", "C10-M3": "pest_resistance"},
    # What Atlas 66 wheat is rich in.
    "atlas": {"key": "protein_n", "C10-M4": "lysine_tryptophan", "C10-M5": "iron_n", "C10-M6": "vitamin_c_n"},
    # What the maize hybrids have twice as much of.
    "maize": {"key": "lysine_tryptophan", "C10-M7": "vitamin_a_n", "C10-M5": "iron_n", "C10-M8": "protein_n"},
    # What the biofortified rice has five times more of.
    "rice": {"key": "iron_n", "C10-M9": "protein_n", "C10-M10": "lysine_tryptophan", "C10-M6": "vitamin_c_n"},
    # A vegetable correctly paired with its enriched nutrient.
    "vegetable": {"key": "bitter_gourd_vitamin_c", "C10-M11": "carrot_vitamin_c", "C10-M12": "spinach_protein", "C10-M13": "mustard_iron_calcium"},
}
MODELS = mixed_models("C10", TABLE, 13)
