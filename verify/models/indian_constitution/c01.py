"""C01 Making of the Constitution: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Who moved the Objectives Resolution.
    "mover": {"key": "nehru_m", "C01-M1": "ambedkar_m", "C01-M2": "prasad_m", "C01-M3": "sinha_m"},
    # The year the Objectives Resolution was moved.
    "year": {"key": "y1946", "C01-M5": "y1947", "C01-M6": "y1949", "C01-M7": "y1950"},
    # The constitutional adviser to the Constituent Assembly.
    "adviser": {"key": "rau_a", "C01-M1": "ambedkar_a", "C01-M2": "prasad_a", "C01-M4": "mukherjee_a"},
    # The order: (1) Objectives Resolution, (2) Drafting Committee set up, (3) national flag adopted.
    "order": {"key": "order_132", "C01-M11": "order_123", "C01-M12": "order_213", "C01-M13": "order_321"},
    # The Act that set up a Supreme Court at Calcutta.
    "court": {"key": "regulating_1773", "C01-M14": "pitt_1784", "C01-M15": "charter_1813", "C01-M16": "goi_1858"},
    # The date the Constitution as a whole came into force.
    "force": {"key": "jan26_1950", "C01-M8": "nov26_1949", "C01-M9": "aug15_1947", "C01-M10": "jan24_1950"},
}
MODELS = mixed_models("C01", TABLE, 16)
