"""C05 The Mauryan Empire and Ashoka: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the Mauryan rulers is correct.
    "rulers": {"key": "ashoka_grandson", "C05-M1": "bindusara_son_of_ashoka", "C05-M2": "father_of_samudragupta",
               "C05-M9": "lost_kalinga"},
    # What Megasthenes, author of the Indika, is known for describing.
    "megasthenes": {"key": "pataliputra_account", "C05-M1": "saw_kalinga_war", "C05-M4": "fought_porus",
                    "C05-M2": "gupta_court"},
    # Which statement about Ashoka and the Kalinga war is correct.
    "kalinga": {"key": "won_remorse_re13", "C05-M9": "lost_gave_up", "C05-M7": "buddhism_compulsory",
                "C05-M1": "chandragupta_fought"},
    # Which one was a part of Ashoka's dhamma.
    "dhamma": {"key": "respect_other_sects", "C05-M7": "buddha_only_path", "C05-M8": "animal_sacrifice",
               "C05-M10": "king_as_god"},
    # Which statement about Ashoka's inscriptions is correct.
    "script": {"key": "prakrit_brahmi", "C05-M5": "sanskrit_court", "C05-M6": "kharosthi_main",
               "C05-M8": "record_sacrifices"},
    # How most of Ashoka's inscriptions refer to him.
    "titles": {"key": "devanampiya", "C05-M10": "devaputra", "C05-M2": "maharajadhiraja",
               "C05-M3": "personal_name"},
}
MODELS = mixed_models("C05", TABLE, 10)
