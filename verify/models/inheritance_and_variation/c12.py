"""C12 Mutation and chromosomal aberrations: answer models from a table keyed by params["q"]: named answers, or numbers from the inputs."""
from sympy import pi

from ._mix import mixed_models

TABLE = {
    "sickle": {"key": "base_replaced", "C12-M1": "base_lost", "C12-M2": "piece_lost", "C12-M3": "extra_chromosome"},
    "repeat": {"key": "duplication", "C12-M4": "inversion", "C12-M5": "translocation", "C12-M6": "deletion"},
    "frameshift": {"key": "all_change", "C12-M7": "one_changes", "C12-M8": "none_change", "C12-M9": "all_vanish"},
    "tetraploid": {"key": lambda v: 4 * v["n"], "C12-M10": lambda v: 2 * v["n"] + 4, "C12-M11": lambda v: 3 * v["n"], "C12-M12": lambda v: 2 * v["n"] + 1},
    "monosomy": {"key": "monosomy", "C12-M13": "trisomy", "C12-M14": "triploidy", "C12-M15": "deletion"},
    "translocation": {"key": "translocation", "C12-M16": "crossing_over", "C12-M17": "inversion", "C12-M18": "non_disjunction"},
}
MODELS = mixed_models("C12", TABLE, 18)
