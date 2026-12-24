"""C07 The Gupta Age: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the Allahabad pillar is correct.
    "pillar": {"key": "ashoka_and_harishena", "C07-M7": "raised_by_samudragupta", "C07-M6": "kalidasa_prashasti",
               "C07-M2": "prashasti_of_chandragupta_i"},
    # Which statement about Chandragupta I is correct.
    "cg1": {"key": "first_maharajadhiraja", "C07-M1": "founded_dynasty", "C07-M2": "subject_of_prashasti",
            "C07-M8": "overthrew_nanda"},
    # Which statement about Samudragupta's dealings with other rulers, per the prashasti, is correct.
    "rulers": {"key": "dakshinapatha_restored", "C07-M5": "aryavarta_restored", "C07-M10": "sri_lanka_annexed",
               "C07-M3": "shakas_uprooted"},
    # Which statement about Chandragupta II is correct.
    "cg2": {"key": "last_shakas", "C07-M3": "veena_coins", "C07-M8": "megasthenes", "C07-M4": "xuanzang_at_court"},
    # Faxian came in the reign of.
    "faxian": {"key": "chandragupta_ii", "C07-M4": "harshavardhana", "C07-M8": "chandragupta_maurya",
               "C07-M2": "chandragupta_i"},
    # Which statement about Aryabhata is correct.
    "aryabhata": {"key": "eclipses", "C07-M9": "sun_round_earth", "C07-M6": "wrote_meghaduta",
                  "C07-M4": "harsha_astronomer"},
}
MODELS = mixed_models("C07", TABLE, 10)
