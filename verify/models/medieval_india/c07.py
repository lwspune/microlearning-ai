"""C07 Marathas, Sikhs and Ahoms: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about Shivaji is correct.
    "shivaji": {"key": "purandar_jai_singh", "C07-M2": "afzal_mughal", "C07-M3": "agra_then_purandar", "C07-M1": "shivaji_peshwa"},
    # Which pair of a term and its meaning is correctly matched.
    "terms": {"key": "senapati_army", "C07-M4": "amatya_chief", "C07-M5": "sardeshmukhi_quarter", "C07-M9": "buranji_labour"},
    # Which statement about the Maratha state is correct.
    "peshwas": {"key": "peshwas_effective_power", "C07-M1": "peshwas_chhatrapati", "C07-M4": "amatya_chief_minister", "C07-M7": "balaji_founded"},
    # Who founded the Khalsa.
    "khalsa": {"key": "gobind_singh", "C07-M6": "guru_nanak", "C07-M7": "banda_bahadur", "C07-M8": "ranjit_singh"},
    # Which statement about the Ahoms is correct.
    "ahoms": {"key": "paik_labour", "C07-M9": "paik_historians", "C07-M10": "capital_never_taken", "C07-M7": "lachit_founded"},
    # Which pair of a person and an event is correctly matched.
    "pairs": {"key": "lachit_saraighat", "C07-M6": "nanak_khalsa", "C07-M8": "ranjit_1716", "C07-M2": "afzal_purandar"},
}
MODELS = mixed_models("C07", TABLE, 10)
