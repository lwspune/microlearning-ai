"""C02 How the Company Won India: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the Battle of Plassey (1757) is correct (Mir Jafar held his troops back).
    "plassey": {"key": "jafar_held_back", "C02-M1": "plassey_diwani", "C02-M2": "qasim_after_plassey",
                "C02-M3": "emperor_joined_clive"},
    # Who fought against the Company at Buxar (1764).
    "buxar": {"key": "qasim_shuja_shahalam", "C02-M1": "siraj_and_french", "C02-M2": "jafar_shuja_shahalam",
              "C02-M3": "qasim_marathas_emperor_for"},
    # How the Anglo-Mysore Wars ended (Tipu killed at Seringapatam, fourth war, 1799).
    "mysore": {"key": "tipu_killed_1799", "C02-M4": "ended_1792", "C02-M5": "annexed_after_first",
               "C02-M6": "mysore_lapsed"},
    # Which statement about the Anglo-Maratha Wars is correct (Bassein 1802: the Peshwa's subsidiary alliance).
    "maratha": {"key": "bassein_subsidiary", "C02-M8": "bassein_hands_off", "C02-M9": "dalhousie_1818",
                "C02-M10": "bassein_ended_peshwa"},
    # What a ruler accepted under Wellesley's subsidiary alliance.
    "subsidiary": {"key": "pay_force_resident", "C02-M7": "company_pays_force", "C02-M8": "outside_only",
                   "C02-M9": "lapse_clause"},
    # Why Dalhousie annexed Awadh in 1856.
    "awadh": {"key": "misgovernment", "C02-M5": "buxar_prize", "C02-M6": "awadh_lapsed",
              "C02-M9": "subsidiary_arrears"},
}
MODELS = mixed_models("C02", TABLE, 10)
