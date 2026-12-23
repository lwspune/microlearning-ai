"""C07 Ecosystem services: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # What ecosystem services are.
    "meaning": {"key": "benefits_to_people", "C07-M1": "harmful_effects", "C07-M2": "artificial_inputs", "C07-M3": "goods_sold_only"},
    # How many categories the Millennium Ecosystem Assessment (2005) names.
    "categories": {"key": "four", "C07-M4": "three", "C07-M5": "two", "C07-M6": "one"},
    # The category of waste decomposition and detoxification.
    "waste": {"key": "regulating", "C07-M7": "provisioning", "C07-M8": "supporting", "C07-M9": "cultural"},
    # The most important service.
    "main": {"key": "photosynthesis_s", "C07-M10": "respiration_s", "C07-M11": "chemosynthesis_s", "C07-M12": "predation_s"},
    # The service fruit formation in crops needs.
    "fruit": {"key": "pollination_s", "C07-M13": "photosynthesis_s", "C07-M14": "pest_control_s", "C07-M15": "soil_formation_s"},
}
MODELS = mixed_models("C07", TABLE, 15)
