"""C02 The Five-Year Plans: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The model and the stress of the Second Plan (1956-61).
    "second": {"key": "mahal_heavy", "C02-M1": "hd_agri", "C02-M2": "hd_heavy", "C02-M3": "mahal_consumer"},
    # Match (i) Fifth, (ii) Seventh, (iii) Ninth, (iv) Eleventh with their aims.
    "slogans": {"key": "gh_fwp_sj_inc", "C02-M4": "inc_sj_fwp_gh", "C02-M5": "inc_fwp_sj_gh", "C02-M6": "gh_sj_fwp_inc"},
    # Which plan was titled 'Towards Faster and More Inclusive Growth'.
    "title11": {"key": "eleventh", "C02-M5": "fifth", "C02-M7": "twelfth", "C02-M10": "ninth"},
    # Order of (1) Garibi Hatao as a plan aim, (2) the plan holiday, (3) food, work and productivity.
    "order": {"key": "o213", "C02-M5": "o231", "C02-M8": "o123", "C02-M9": "o132"},
    # Which pair is correctly matched (the Third Plan's aim).
    "third": {"key": "third_selfreliant", "C02-M1": "first_mahal", "C02-M3": "second_consumer", "C02-M9": "seventh_holiday"},
    # Which pair is correctly matched (the Eighth Plan after the 1991 reforms).
    "eighth": {"key": "eighth_reforms", "C02-M6": "ninth_fwp", "C02-M7": "eleventh_sustainable", "C02-M8": "fifth_holiday"},
}
MODELS = mixed_models("C02", TABLE, 10)
