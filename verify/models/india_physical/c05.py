"""C05 Peninsular Rivers and Lakes: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the Narmada is correct.
    "narmada": {"key": "rift_vindhya_satpura", "C05-M2": "narmada_delta", "C05-M3": "narmada_multai", "C05-M1": "plateau_west"},
    # Which statement about the Peninsular rivers is correct.
    "divide": {"key": "western_ghats_divide", "C05-M4": "rise_eastern_ghats", "C05-M1": "most_flow_west", "C05-M7": "snow_fed"},
    # Which statement about the Godavari is correct.
    "godavari": {"key": "dakshin_ganga", "C05-M4": "godavari_mahabaleshwar", "C05-M5": "bhima_godavari", "C05-M6": "hirakud_godavari"},
    # Which statement about the Kaveri is correct.
    "kaveri": {"key": "both_monsoons", "C05-M6": "jog_kaveri", "C05-M5": "indravati_kaveri", "C05-M4": "kaveri_trimbak"},
    # Which pair of a river and a feature on it is correctly matched.
    "features": {"key": "narmada_marble", "C05-M6": "krishna_krs", "C05-M3": "tapi_dhuandhar", "C05-M2": "mahanadi_estuary"},
    # Which statement about India's lakes is correct.
    "lakes": {"key": "loktak_phumdis", "C05-M8": "sambhar_fresh", "C05-M10": "vembanad_tn", "C05-M9": "wular_glacier"},
}
MODELS = mixed_models("C05", TABLE, 10)
