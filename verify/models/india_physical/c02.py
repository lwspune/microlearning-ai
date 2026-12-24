"""C02 The Himalayas: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # South-to-north order of 1 Shiwaliks, 2 Himadri, 3 Himachal, 4 Karakoram in the western Himalaya.
    "order": {"key": "o1324", "C02-M1": "o4231", "C02-M2": "o1234", "C02-M3": "o4132"},
    # Which statement about the three ranges is correct.
    "ranges": {"key": "pirpanjal_himachal", "C02-M2": "peaks_himachal", "C02-M4": "himadri_older", "C02-M1": "shiwalik_inner"},
    # Which pass and the range it crosses are correctly matched.
    "pass_range": {"key": "zoji_great", "C02-M9": "khardung_karakoram", "C02-M2": "banihal_great", "C02-M3": "khardung_great"},
    # States of (i) Shipki La, (ii) Lipu Lekh, (iii) Nathu La, (iv) Bomdi La.
    "pass_state": {"key": "hp_uk_sk_ar", "C02-M6": "hp_uk_ar_sk", "C02-M7": "uk_hp_sk_ar", "C02-M8": "uk_hp_ar_sk"},
    # Which pair (division and its rivers, or peak and its range) is correctly matched.
    "division": {"key": "kumaon_satluj_kali", "C02-M10": "nepal_tista_dihang", "C02-M3": "k2_great", "C02-M2": "nandadevi_lesser"},
    # Which statement about the Purvanchal is correct.
    "purvanchal": {"key": "bends_south", "C02-M4": "peninsular_block", "C02-M10": "tista_dihang", "C02-M5": "granite"},
}
MODELS = mixed_models("C02", TABLE, 10)
