"""C05 The Mughal Emperors: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Order: (1) Akbar's forces defeat Hemu at Panipat; (2) Babur defeats Rana Sanga at Khanua;
    # (3) Sher Khan defeats Humayun at Chausa; (4) Babur defeats Ibrahim Lodi at Panipat.
    "order_early": {"key": "order_4231", "C05-M1": "order_2431", "C05-M2": "order_1423", "C05-M3": "order_3421"},
    # Which statement about Fatehpur Sikri is correct.
    "sikri": {"key": "gujarat_gate", "C05-M4": "moved_to_delhi", "C05-M5": "muinuddin_tomb", "C05-M6": "shah_jahan_built"},
    # Which statement about the third battle of Panipat is correct.
    "panipat3": {"key": "abdali_shah_alam", "C05-M9": "nadir_muhammad_shah", "C05-M10": "nadir_aurangzeb", "C05-M2": "akbar_hemu"},
    # Which statement about Akbar is correct.
    "akbar": {"key": "abolished_taxes", "C05-M7": "imposed_jizya", "C05-M2": "beat_ibrahim", "C05-M8": "nur_jahan_queen"},
    # Which pair of emperor and work is correctly matched.
    "pairs": {"key": "sj_peacock", "C05-M6": "akbar_red_fort", "C05-M8": "jahangir_taj", "C05-M7": "aurangzeb_ended_jizya"},
    # Which statement about Aurangzeb is correct.
    "aurangzeb": {"key": "deccan_marathas", "C05-M7": "abolished_jizya", "C05-M10": "nadir_in_reign", "C05-M6": "built_taj"},
}
MODELS = mixed_models("C05", TABLE, 10)
