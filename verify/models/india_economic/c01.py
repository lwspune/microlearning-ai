"""C01 Agriculture and Crops: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which one of the following is a rabi crop in the northern states of India.
    "rabi": {"key": "barley", "C01-M1": "rice", "C01-M3": "bajra", "C01-M2": "watermelon"},
    # Which statement about tea and coffee in India is correct.
    "plantation": {"key": "tea_frost_free", "C01-M4": "coffee_strong_sun", "C01-M5": "tea_deccan", "C01-M8": "tea_own_use"},
    # Which statement about ragi is correct.
    "ragi": {"key": "ragi_dry_red", "C01-M5": "ragi_thar", "C01-M3": "ragi_cool_winter", "C01-M8": "ragi_plantation"},
    # Which statement about land use in India is correct (land revenue records' categories).
    "landuse": {"key": "culturable_waste_five", "C01-M6": "three_years_current", "C01-M9": "nsa_grew", "C01-M8": "plantation_most"},
    # Which statement about shifting (slash-and-burn) cultivation is correct.
    "jhum": {"key": "jhum_subsistence", "C01-M7": "jhum_one_plot", "C01-M8": "jhum_cash", "C01-M5": "jhum_punjab"},
    # Which statement about the Green Revolution in India is correct.
    "green": {"key": "wheat_punjab", "C01-M9": "new_land", "C01-M10": "rice_rainfed_east", "C01-M8": "cash_over_food"},
}
MODELS = mixed_models("C01", TABLE, 10)
