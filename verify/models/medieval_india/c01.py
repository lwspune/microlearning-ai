"""C01 Kingdoms of the Early Medieval Age: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Who stopped Harshavardhana's march south at the Narmada.
    "narmada": {"key": "pulakeshin_ii", "C01-M1": "narasimhavarman_i", "C01-M3": "dharmapala", "C01-M4": "dantidurga"},
    # The three powers of the tripartite struggle for Kanauj.
    "tripartite": {"key": "pratihara_pala_rashtrakuta", "C01-M2": "chalukya_pallava_pandya",
                   "C01-M3": "harsha_chalukya_pallava", "C01-M4": "pratihara_pala_chalukya"},
    # Statements on the Rashtrakutas: (1) first samantas of the Chalukyas (2) Dantidurga's hiranyagarbha
    # (3) Dharmapala founded Vikramashila (false: a Pala king).
    "rashtrakutas": {"key": "one_and_two", "C01-M4": "two_and_three", "C01-M5": "all_three", "C01-M6": "one_and_three"},
    # Which statement about Mahmud of Ghazni is correct.
    "mahmud": {"key": "raids_somnath", "C01-M7": "tarain_delhi", "C01-M8": "ganga_empire", "C01-M9": "first_sind"},
    # Which king and dynasty pair is correctly matched.
    "pairs": {"key": "bhoja_pratihara", "C01-M1": "pulakeshin_pallava", "C01-M4": "dantidurga_chalukya",
              "C01-M5": "dharmapala_rashtrakuta"},
    # Al-Biruni came to the subcontinent in the time of whom.
    "biruni": {"key": "mahmud_of_ghazni", "C01-M7": "muhammad_ghori", "C01-M9": "muhammad_bin_qasim",
               "C01-M10": "harshavardhana"},
}
MODELS = mixed_models("C01", TABLE, 10)
