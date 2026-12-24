"""C06 The Revolt of 1857: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Who fought the British at Chinhat, near Lucknow (Maulvi Ahmadullah Shah).
    "chinhat": {"key": "ahmadullah_shah", "C06-M1": "mangal_pandey", "C06-M3": "kunwar_singh", "C06-M4": "nana_saheb"},
    # Which statement about the revolt is correct (rebel proclamations appealed to every caste and creed).
    "statement": {"key": "all_castes_creeds", "C06-M2": "princes_planned", "C06-M7": "no_rumours",
                  "C06-M9": "quick_and_easy"},
    # What the ishtahars (rebel proclamations) said (co-existence under the Mughals).
    "ishtahar": {"key": "mughal_coexistence", "C06-M6": "muslims_only", "C06-M2": "princes_alone",
                 "C06-M9": "cartridges_demand"},
    # Which centre-leader pair is right (Bareilly: Khan Bahadur Khan).
    "pairs": {"key": "bareilly_khan_bahadur", "C06-M4": "kanpur_hazrat_mahal", "C06-M3": "lucknow_kunwar_singh",
              "C06-M10": "delhi_tantia_tope"},
    # (1) broke out at Meerut, 10 May 1857, march to Delhi; (2) share of Indian soldiers raised; (3) Company rule ended.
    "after": {"key": "one_and_three", "C06-M8": "all_three", "C06-M1": "two_and_three", "C06-M9": "one_and_two"},
    # Who was tried and exiled to Rangoon, dying there in 1862 (Bahadur Shah Zafar).
    "exile": {"key": "bahadur_shah_zafar", "C06-M5": "lakshmibai", "C06-M10": "bakht_khan", "C06-M1": "mangal_pandey"},
}
MODELS = mixed_models("C06", TABLE, 10)
