"""C10 Protozoan diseases and their vectors: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The pathogen of sleeping sickness.
    "sleeping": {"key": "trypanosoma_p", "C10-M1": "leishmania_p", "C10-M2": "tsetse_fly_p", "C10-M3": "virus_p"},
    # How Leishmania multiplies asexually.
    "fission": {"key": "binary_fission", "C10-M4": "multiple_fission", "C10-M5": "sporogony_r", "C10-M6": "budding_r"},
    # The vector of kala-azar.
    "kala": {"key": "sandfly_v", "C10-M2": "leishmania_v", "C10-M7": "tsetse_fly_v", "C10-M8": "anopheles_v"},
    # The vector of malaria.
    "malaria": {"key": "female_anopheles", "C10-M10": "male_anopheles", "C10-M11": "female_culex", "C10-M12": "female_aedes"},
    # How a housefly spreads typhoid and cholera germs.
    "housefly": {"key": "carries_on_body", "C10-M2": "fly_is_pathogen", "C10-M9": "bites_injects", "C10-M13": "through_air"},
    # The pair of protozoan diseases.
    "protozoan": {"key": "malaria_kala_azar", "C10-M14": "typhoid_tb", "C10-M15": "dengue_chikungunya", "C10-M16": "malaria_filariasis"},
}
MODELS = mixed_models("C10", TABLE, 16)
