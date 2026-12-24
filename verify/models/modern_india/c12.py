"""C12 Gandhi's First Satyagrahas: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about Gandhi's years in South Africa is correct (he first used satyagraha there).
    "south_africa": {"key": "sa_satyagraha", "C12-M1": "champaran_first", "C12-M2": "sabarmati_durban",
                     "C12-M5": "returned_1905"},
    # Which campaign-cause pair is correctly matched (Ahmedabad, 1918: mill workers' wages).
    "pairs": {"key": "ahmedabad_wages", "C12-M3": "champaran_revenue", "C12-M4": "kheda_mill_strike",
              "C12-M6": "kheda_1928"},
    # Which statement about Champaran (1917) is correct (the tinkathia system: indigo on 3/20 of the land).
    "champaran": {"key": "tinkathia", "C12-M3": "patel_invited", "C12-M4": "factory_strike",
                  "C12-M1": "first_ever"},
    # Which statement about the Rowlatt Act (1919) is correct (detention without trial).
    "rowlatt_act": {"key": "detention_without_trial", "C12-M7": "dyarchy", "C12-M8": "after_massacre",
                    "C12-M9": "hunter_report"},
    # Which statement about the Jallianwala Bagh massacre is correct (General Dyer ordered the firing).
    "jallianwala": {"key": "dyer_ordered", "C12-M9": "hunter_by_congress", "C12-M8": "satyagraha_against_it",
                    "C12-M10": "gandhi_knighthood"},
    # Gandhi's first call for an all-India hartal protested against what (the Rowlatt Act).
    "hartal": {"key": "rowlatt_act", "C12-M8": "jallianwala_massacre", "C12-M7": "act_1919_dyarchy",
               "C12-M5": "partition_bengal"},
}
MODELS = mixed_models("C12", TABLE, 10)
