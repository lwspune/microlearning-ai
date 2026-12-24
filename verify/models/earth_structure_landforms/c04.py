"""C04 Volcanoes and Igneous Landforms: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The Hawaiian volcanoes are the most famous examples of which type.
    "hawaii": {"key": "shield_volcanoes", "C04-M1": "composite_volcanoes", "C04-M2": "flood_basalt_provinces", "C04-M3": "calderas"},
    # Which statement about composite volcanoes is correct.
    "composite": {"key": "composite_layers", "C04-M1": "composite_fluid", "C04-M3": "composite_caldera", "C04-M4": "composite_transform"},
    # A huge, dome-shaped granite body, the cooled part of a magma chamber deep in the crust.
    "deep_dome": {"key": "batholith", "C04-M7": "laccolith", "C04-M10": "lopolith", "C04-M6": "lava_dome"},
    # Magma that cools along a weak plane between rock layers as a flat, near-horizontal body.
    "flat_body": {"key": "sill", "C04-M8": "dyke", "C04-M10": "lopolith", "C04-M6": "lava_plateau"},
    # Which statement about where volcanoes occur is correct.
    "where": {"key": "hawaii_hot_spot", "C04-M5": "hawaii_ridge", "C04-M1": "hawaii_steep", "C04-M4": "transform_common"},
    # Which statement about volcanic features in India is correct.
    "india": {"key": "barren_active", "C04-M9": "narcondam_active", "C04-M2": "deccan_shield", "C04-M6": "karnataka_lava_domes"},
}
MODELS = mixed_models("C04", TABLE, 10)
