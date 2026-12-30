"""C11 The haloform reaction and iodoform test: answer models from a table keyed by params["q"]: named answers, or numbers from the inputs."""
from sympy import Integer

from ._mix import mixed_models

TABLE = {
    "which": {"key": "propan_2_ol", "C11-M1": "propan_1_ol", "C11-M2": "propanal", "C11-M3": "pentan_3_one"},
    "propanone": {"key": "ethanoate", "C11-M4": "propanoate", "C11-M5": "iodomethane", "C11-M6": "formate"},
    "chain": {"key": "ketone_iodoform", "C11-M7": "aldehyde_iodoform", "C11-M8": "ketone_iodomethane", "C11-M9": "acid_iodoform"},
    "ethanol_methanol": {"key": "iodine_alkali", "C11-M10": "sodium", "C11-M11": "tollens", "C11-M12": "bicarbonate"},
    "butanone": {"key": "propanoic", "C11-M13": "butanoic", "C11-M14": "ethanoic", "C11-M15": "methanoic"},
    "count": {"key": lambda v: Integer(4), "C11-M16": lambda v: Integer(3), "C11-M17": lambda v: Integer(2), "C11-M18": lambda v: Integer(5)},
}
MODELS = mixed_models("C11", TABLE, 18)
