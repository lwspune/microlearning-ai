"""C09 Texts and Inscriptions: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about ancient Indian inscriptions is correct.
    "inscr": {"key": "prinsep_1830s", "C09-M1": "earliest_sanskrit", "C09-M2": "record_daily_life",
              "C09-M3": "inscr_numismatics"},
    # Who issued the first coins carrying rulers' names and images.
    "portraits": {"key": "indo_greeks", "C09-M4": "mauryas", "C09-M5": "guptas", "C09-M6": "kushanas"},
    # Which statement about early Indian coins is correct.
    "coins": {"key": "kushana_first_gold", "C09-M4": "punch_portraits", "C09-M5": "gupta_first_portraits",
              "C09-M3": "coins_epigraphy"},
    # Which work is paired with the author tradition gives it.
    "authors": {"key": "mricchakatika_shudraka", "C09-M7": "mahabharata_valmiki",
                "C09-M8": "arthashastra_megasthenes", "C09-M9": "manusmriti_kautilya"},
    # What the Arthashastra deals mainly with.
    "arthashastra": {"key": "statecraft", "C09-M8": "greek_envoy", "C09-M9": "varna_marriage",
                     "C09-M10": "grammar"},
    # Which statement about ancient Indian texts is correct.
    "texts": {"key": "critical_edition", "C09-M7": "ramayana_vyasa", "C09-M10": "ashtadhyayi_yoga",
              "C09-M9": "manusmriti_statecraft"},
}
MODELS = mixed_models("C09", TABLE, 10)
