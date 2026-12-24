"""C03 The Colonial Economy: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the Permanent Settlement is correct (Cornwallis, 1793, revenue fixed for ever).
    "permanent": {"key": "cornwallis_1793_for_ever", "C03-M1": "munro_ryots_direct",
                  "C03-M2": "settled_with_ryot", "C03-M4": "reassessed_from_time_to_time"},
    # A consequence of the Permanent Settlement for rural Bengal (the jotedars rose).
    "jotedars": {"key": "jotedars_rose", "C03-M2": "ryots_paid_company", "C03-M3": "zamindars_invested",
                 "C03-M4": "debt_from_revisions"},
    # Which statement about the systems after the Permanent Settlement is correct (mahalwari: the village, revised).
    "later_systems": {"key": "mahalwari_village_revised", "C03-M1": "munro_mahalwari",
                      "C03-M2": "ryotwari_zamindars", "C03-M4": "ryotwari_for_ever"},
    # What Naoroji meant by the drain of wealth.
    "drain": {"key": "no_equal_return", "C03-M5": "weavers_ruined", "C03-M6": "trade_deficit",
              "C03-M7": "company_plunder_ended"},
    # What the Damin-i-Koh was.
    "damin": {"key": "santhal_land_1832", "C03-M8": "paharia_land", "C03-M9": "after_hul",
              "C03-M10": "indigo_land"},
    # What lay behind the Deccan riots of 1875.
    "deccan": {"key": "cotton_slump_credit", "C03-M2": "zamindars_rents", "C03-M4": "fixed_for_ever",
               "C03-M10": "indigo_planters"},
}
MODELS = mixed_models("C03", TABLE, 10)
