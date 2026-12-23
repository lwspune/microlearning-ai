"""C07 Vitamin names, minerals and a balanced diet: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The chemical name of vitamin B1.
    "b1": {"key": "thiamine", "C07-M1": "riboflavin", "C07-M2": "retinol", "C07-M3": "tocopherol"},
    # The vitamins that leave the body in urine (the water-soluble ones).
    "urine": {"key": "b_and_c", "C07-M4": "a_and_b", "C07-M5": "c_and_d", "C07-M6": "d_and_k"},
    # The vitamin made by bacteria in the large intestine.
    "bacteria": {"key": "vit_k", "C07-M7": "vit_d", "C07-M8": "vit_c", "C07-M9": "vit_a"},
    # What iodine in iodised salt is needed to make.
    "iodine": {"key": "thyroxine", "C07-M10": "haemoglobin", "C07-M11": "insulin", "C07-M12": "adrenaline"},
    # The two minerals that build bones and teeth.
    "bones": {"key": "ca_and_p", "C07-M13": "ca_and_fe", "C07-M14": "na_and_k", "C07-M15": "iodine_and_ca"},
    # The components of a balanced diet.
    "diet": {"key": "all_seven", "C07-M16": "no_roughage_water", "C07-M17": "no_fat_roughage", "C07-M18": "no_carbohydrate"},
}
MODELS = mixed_models("C07", TABLE, 18)
