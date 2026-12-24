"""C01 The Earth's Interior: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which discontinuity separates the crust from the mantle.
    "moho": {"key": "moho", "C01-M1": "gutenberg", "C01-M2": "conrad", "C01-M3": "lehmann"},
    # Which discontinuity lies deepest inside the Earth.
    "deepest": {"key": "lehmann", "C01-M4": "gutenberg", "C01-M3": "moho", "C01-M2": "conrad"},
    # What the lithosphere consists of.
    "litho": {"key": "crust_top_mantle", "C01-M5": "crust_only", "C01-M7": "crust_whole_mantle", "C01-M6": "plastic_upper_mantle"},
    # Which statement about the crust is correct.
    "crust": {"key": "oceanic_denser", "C01-M8": "oceanic_thicker", "C01-M2": "conrad_base_crust", "C01-M5": "crust_is_litho"},
    # Which statement about the mantle is correct.
    "mantle": {"key": "astheno_magma", "C01-M6": "astheno_rigid", "C01-M2": "conrad_in_mantle", "C01-M1": "gutenberg_top_mantle"},
    # Which statement about the core's two layers is correct.
    "core": {"key": "outer_liquid_inner_solid", "C01-M4": "both_liquid", "C01-M9": "both_solid", "C01-M3": "outer_solid_inner_liquid"},
}
MODELS = mixed_models("C01", TABLE, 9)
