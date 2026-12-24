"""C05 Rocks, Minerals and Geological Time: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Quartzite is formed by the metamorphism of which rock.
    "quartzite": {"key": "sandstone", "C05-M1": "limestone", "C05-M2": "shale", "C05-M3": "granite"},
    # Which statement about igneous rocks is correct.
    "igneous": {"key": "ig_primary", "C05-M4": "ig_no_metamorphism", "C05-M5": "ig_deep_small_grains", "C05-M7": "ig_layers_fossils"},
    # Which statement about sedimentary rocks is correct.
    "sedimentary": {"key": "sed_fossils", "C05-M6": "sed_weathering_binds", "C05-M7": "sed_layers_foliation", "C05-M8": "sed_chalk_coal_chemical"},
    # Which statement about metamorphic rocks is correct.
    "metamorphic": {"key": "met_heat_pressure_fluids", "C05-M1": "met_marble_from_sandstone", "C05-M3": "met_all_from_igneous", "C05-M6": "met_weathering"},
    # Which statement about geological time is correct.
    "time": {"key": "time_radioactive", "C05-M9": "time_palaeozoic_oldest", "C05-M10": "time_dinosaurs_cenozoic", "C05-M3": "time_igneous_older"},
    # Which statement about the rock cycle is correct.
    "cycle": {"key": "cycle_meta_to_sed", "C05-M4": "cycle_igneous_never_meta", "C05-M2": "cycle_shale_quartzite", "C05-M5": "cycle_fast_large"},
}
MODELS = mixed_models("C05", TABLE, 10)
