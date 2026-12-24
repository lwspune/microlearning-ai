"""C01 The Harappan Civilisation: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Why the civilisation is called Harappan.
    "name": {"key": "first_found", "C01-M1": "oldest_site", "C01-M2": "capital_kings", "C01-M3": "best_known_city"},
    # What Harappan seals were usually made of.
    "seal": {"key": "steatite_s", "C01-M4": "baked_clay_s", "C01-M5": "bronze_s", "C01-M7": "iron_s"},
    # What Harappan weights usually were.
    "weight": {"key": "chert_cubes", "C01-M4": "steatite_tablets", "C01-M5": "bronze_balls", "C01-M8": "silver_coins"},
    # Which statement about the Harappan script is correct.
    "script": {"key": "undeciphered_rtl", "C01-M9": "undeciphered_ltr", "C01-M6": "sanskrit_rtl",
               "C01-M8": "alphabet_ltr"},
    # What historians say about the decline of the Mature Harappan cities.
    "decline": {"key": "several_causes", "C01-M2": "one_river", "C01-M7": "aryan_invasion", "C01-M10": "sudden_end"},
    # Where most of our knowledge of the Harappans comes from.
    "sources": {"key": "archaeology_src", "C01-M6": "own_inscriptions", "C01-M7": "vedas_src", "C01-M8": "travellers_src"},
}
MODELS = mixed_models("C01", TABLE, 10)
