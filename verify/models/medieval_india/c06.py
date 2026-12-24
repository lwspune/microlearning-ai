"""C06 How the Mughals Ruled: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the mansabdari system is correct.
    "mansab": {"key": "zat_rank_salary", "C06-M1": "zat_horsemen", "C06-M2": "zat_inherited", "C06-M4": "zat_aurangzeb"},
    # Which statement about the jagirs of Mughal mansabdars is correct.
    "jagir": {"key": "revenue_via_agents", "C06-M3": "governed_like_muqti", "C06-M2": "jagir_to_sons", "C06-M4": "aurangzeb_jagirs_matched"},
    # Which pair of a Mughal term and its meaning is correctly matched.
    "terms": {"key": "sadr_religious", "C06-M5": "bakhshi_revenue", "C06-M1": "sawar_personal_rank", "C06-M8": "harem_wives_only"},
    # Which statement about Akbar's zabt system is correct.
    "zabt": {"key": "cash_rates_ten_years", "C06-M6": "every_province", "C06-M7": "abul_fazl_survey", "C06-M5": "bakhshi_ran_zabt"},
    # Which statement about the Ain-i Akbari is correct.
    "ain": {"key": "third_volume", "C06-M7": "todar_mal_report", "C06-M4": "compiled_aurangzeb", "C06-M9": "battle_narrative"},
    # Which statement about the Mughal court is correct.
    "court": {"key": "khilat_robe", "C06-M8": "harem_wives", "C06-M4": "aurangzeb_jharoka", "C06-M2": "titles_inherited"},
}
MODELS = mixed_models("C06", TABLE, 9)
