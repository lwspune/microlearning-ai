"""C02 Continental Drift and Plate Tectonics: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about Wegener's continental drift theory is correct.
    "wegener": {"key": "mesosaurus_evidence", "C02-M1": "laurasia_supercontinent", "C02-M2": "pangaea_ocean", "C02-M3": "convection_force"},
    # In drift theory, which landmass peninsular India was part of.
    "india_home": {"key": "gondwanaland", "C02-M1": "laurasia", "C02-M2": "panthalassa", "C02-M8": "lemuria"},
    # Which statement about sea-floor spreading is correct.
    "sea_floor": {"key": "floor_younger_than_continents", "C02-M4": "oldest_at_ridge", "C02-M5": "floor_forms_where_converge", "C02-M3": "wegener_spreading"},
    # Which landform formed where an oceanic plate sinks under a continental plate.
    "ocean_continent": {"key": "andes", "C02-M6": "himalayas", "C02-M5": "mid_atlantic_ridge", "C02-M7": "mariana_trench"},
    # Which statement about the Indian plate is correct.
    "indian_plate": {"key": "north_edge_continent_collision", "C02-M6": "himalaya_ocean_subduction", "C02-M1": "india_in_laurasia", "C02-M9": "drifts_over_outer_core"},
    # Which statement about the plates is correct.
    "plates": {"key": "pacific_major", "C02-M9": "slide_over_outer_core", "C02-M5": "trench_where_apart", "C02-M10": "transform_makes_crust"},
}
MODELS = mixed_models("C02", TABLE, 10)
