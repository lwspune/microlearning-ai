"""C08 Bhakti and Sufi Traditions: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which pair of a Sufi term and its meaning is correctly matched.
    "sufi_terms": {"key": "ziyarat_pilgrimage", "C08-M8": "pir_disciple", "C08-M9": "khanqah_tomb", "C08-M10": "suhrawardi_nizamuddin"},
    # Which statement about the Chishti silsila is correct.
    "chishti": {"key": "chishti_sama", "C08-M10": "zakariya_chishti", "C08-M8": "khusrau_pir", "C08-M7": "muinuddin_delhi"},
    # (1) Kabir followed the nirguna path; (2) Tulsidas followed the saguna path.
    "paths": {"key": "both_true", "C08-M4": "neither_true", "C08-M5": "two_only", "C08-M6": "one_only"},
    # Which pair of a teacher or saint and a teaching or practice is correctly matched.
    "teachers": {"key": "ramanuja_vishishtadvaita", "C08-M2": "shankara_distinct_soul", "C08-M7": "chaitanya_namghar", "C08-M1": "andal_nayanar"},
    # Which statement about the Virashaivas is correct.
    "virashaiva": {"key": "caste_rebirth", "C08-M3": "dharmashastra_widows", "C08-M1": "vishnu_shoulder", "C08-M7": "basavanna_nayanar"},
    # Which statement about Guru Nanak is correct.
    "nanak": {"key": "adi_granth_arjan", "C08-M3": "caste_meals", "C08-M5": "nanak_saguna", "C08-M7": "nanak_pandharpur"},
}
MODELS = mixed_models("C08", TABLE, 10)
