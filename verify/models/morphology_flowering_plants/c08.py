"""C08 Floral formula and three families: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # In a floral formula, the symbols for an actinomorphic flower and a superior ovary.
    "symbols": {"key": "actino_superior", "C08-M1": "zygo_superior", "C08-M2": "actino_inferior", "C08-M3": "zygo_inferior"},
    # Epiphyllous stamens are found in ...
    "epiphyllous": {"key": "lily", "C08-M4": "brinjal", "C08-M8": "peach", "C08-M6": "pea"},
    # The floral formula of Solanaceae.
    "solanaceae_formula": {"key": "formula_sol", "C08-M6": "formula_fab", "C08-M7": "formula_lil", "C08-M2": "formula_sol_inferior"},
    # The gynoecium of Solanaceae.
    "solanaceae_ovary": {"key": "superior_bicarpellary", "C08-M2": "inferior_bicarpellary", "C08-M6": "superior_monocarpellary", "C08-M7": "superior_tricarpellary"},
    # The stamens that mark Fabaceae.
    "fabaceae_stamens": {"key": "diadelphous", "C08-M5": "epipetalous", "C08-M7": "epiphyllous_st", "C08-M9": "monadelphous"},
}
MODELS = mixed_models("C08", TABLE, 9)
