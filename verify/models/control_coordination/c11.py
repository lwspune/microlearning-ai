"""C11 Hormones of the heart, kidney and gut: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Where erythropoietin is made.
    "epo": {"key": "jg_cells", "C11-M1": "marrow_cells", "C11-M2": "alpha_islet", "C11-M3": "pituitary_ant"},
    # What ANF does.
    "anf": {"key": "dilates_lowers", "C11-M4": "constricts_raises", "C11-M5": "rbc_formation", "C11-M6": "faster_heart"},
    # Where gastrin acts.
    "gastrin": {"key": "gastric_glands", "C11-M7": "intestinal_wall", "C11-M8": "exocrine_pancreas", "C11-M9": "gall_bladder"},
    # What secretin makes the pancreas secrete.
    "secretin": {"key": "water_bicarb", "C11-M10": "pancreatic_enzymes", "C11-M11": "insulin_glucagon", "C11-M12": "hcl_pepsinogen"},
    # Organ to hormone: heart, kidney, gut, adrenal cortex (in that order).
    "organs": {"key": "anf_epo_sec_ald", "C11-M13": "epo_anf_sec_ald", "C11-M14": "epo_ald_sec_anf", "C11-M15": "ald_anf_sec_epo"},
    # What GIP does.
    "gip": {"key": "inhibits_stomach", "C11-M16": "stimulates_acid", "C11-M17": "enzymes_bile", "C11-M18": "bicarb_release"},
}
MODELS = mixed_models("C11", TABLE, 18)
