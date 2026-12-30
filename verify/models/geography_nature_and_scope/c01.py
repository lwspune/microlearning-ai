"""C01 branches of geography: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which topic belongs to human geography?
    "q1": {"key": "migration_answer_3", "C01-M2": "rivers_people_use", "C01-M3": "hydrosphere_people_live", "C01-M4": "none_people_not"},
    # Ocean currents and salinity belong to the study of the
    "q2": {"key": "hydrosphere_answer_3", "C01-M3": "atmosphere_answer_3", "C01-M1": "human_environment_3", "C01-M2": "biosphere_fishermen_use"},
    # Which does **not** belong: geomorphology, climatology, biogeography, historical geography?
    "q3": {"key": "historical_geography_3", "C01-M1": "climatology_crops_need", "C01-M2": "biogeography_people_keep", "C01-M3": "geomorphology_studies_air"},
    # A dam is built and the river below it carries less soil. What does this show?
    "q4": {"key": "people_can_change", "C01-M4": "human_physical_geography", "C01-M2": "dam_natural_part", "C01-M1": "dam_building_physical"},
    # Weather, winds and climate types are studied under which sphere?
    "q5": {"key": "atmosphere_answer_3", "C01-M3": "lithosphere_answer_3", "C01-M2": "biosphere_all_living", "C01-M4": "none_do_not"},
    # Which pair is matched correctly?
    "q6": {"key": "food_chains_biosphere", "C01-M3": "mountains_hydrosphere_3", "C01-M1": "trade_lithosphere_3", "C01-M2": "rivers_human_geography"},
}
MODELS = mixed_models("C01", TABLE, 4)
