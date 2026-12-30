"""C02 settlement patterns: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which pattern does this satellite picture show?
    "q1": {"key": "circular_answer_3", "C02-M2": "radial_answer_3", "C02-M3": "linear_answer_3", "C02-M4": "rectangular_answer_3"},
    # Which pattern does this satellite picture show?
    "q2": {"key": "radial_answer_3", "C02-M2": "circular_answer_3", "C02-M4": "rectangular_answer_3", "C02-M1": "dispersed_answer_3"},
    # A settlement grows in the angle where two rivers meet. What pattern is it likely to have?
    "q3": {"key": "triangular_answer_3", "C02-M3": "linear_answer_3", "C02-M2": "radial_answer_3", "C02-M4": "rectangular_answer_3"},
    # What do the terms compact and linear tell you about a settlement?
    "q4": {"key": "compact_type_linear", "C02-M1": "compact_pattern_linear", "C02-M3": "compact_means_road", "C02-M4": "compact_means_planned"},
    # Which pattern is most often found in a planned city?
    "q5": {"key": "rectangular_streets_parallel", "C02-M4": "patternless_houses_every", "C02-M2": "circular_houses_packed", "C02-M1": "isolated_houses_far"},
    # Many people settle along a new highway, and houses line both its sides for two kilometres. This patt
    "q6": {"key": "linear_answer_3", "C02-M1": "compact_answer_3", "C02-M3": "triangular_answer_3", "C02-M2": "radial_answer_3"},
}
MODELS = mixed_models("C02", TABLE, 4)
