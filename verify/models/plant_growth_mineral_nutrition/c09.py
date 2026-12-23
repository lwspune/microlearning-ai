"""C09 Tropisms and plant movements: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Shoots grow upward: the tropism that describes it.
    "shoot_up": {"key": "neg_geotropic", "C09-M1": "pos_geotropic", "C09-M2": "neg_phototropic",
                 "C09-M3": "pos_hydrotropic"},
    # The hormone that controls phototropism.
    "photo_hormone": {"key": "auxin_h", "C09-M4": "gibberellin_h", "C09-M5": "cytokinin_h",
                      "C09-M6": "ethylene_h"},
    # Why a shoot lit from one side bends towards the light.
    "bend": {"key": "shaded_longer", "C09-M7": "lit_longer", "C09-M8": "shaded_inhibited",
             "C09-M9": "lit_divide"},
    # A young sunflower turning to follow the sun.
    "sunflower": {"key": "phototropism_r", "C09-M10": "geotropism_r", "C09-M11": "chemotropism_r",
                  "C09-M12": "nastic_r"},
    # How touch-me-not (Mimosa pudica) folds its leaflets.
    "mimosa": {"key": "turgor_loss", "C09-M13": "thigmotropism_r", "C09-M14": "nerves_r",
               "C09-M15": "auxin_side"},
    # A pollen tube growing towards the ovule.
    "pollen": {"key": "chemotropism_r", "C09-M16": "hydrotropism_r", "C09-M17": "geotropism_r",
               "C09-M18": "thigmotropism_r"},
}
MODELS = mixed_models("C09", TABLE, 18)
