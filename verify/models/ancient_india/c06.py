"""C06 After the Mauryas: Kushanas, Satavahanas and the Sangam Age: answer models from a table keyed by params["q"]
(named answers)."""
from ._mix import mixed_models

TABLE = {
    # Who, as NCERT says, issued the first coins bearing the names and images of rulers.
    "coins": {"key": "indo_greeks", "C06-M2": "kushanas", "C06-M3": "mauryas", "C06-M8": "guptas"},
    # Which statement about the Kushanas is correct.
    "kushanas": {"key": "statues_at_mat", "C06-M1": "kanishka_founder", "C06-M8": "kalidasa_at_court",
                 "C06-M4": "ruled_from_paithan"},
    # Which statement about Rudradaman's inscription at Junagadh is correct.
    "junagadh": {"key": "repaired_after_storm", "C06-M8": "gupta_repair_before", "C06-M9": "new_tax_for_repair",
                 "C06-M6": "prakrit_inscription"},
    # Which statement about the Satavahanas is correct.
    "satavahanas": {"key": "metronymic_patrilineal", "C06-M5": "throne_through_mother",
                    "C06-M1": "gautamiputra_founder", "C06-M4": "ruled_north_west"},
    # Which statement about the Sangam poems is correct.
    "sangam": {"key": "tamil_muvendar", "C06-M6": "sanskrit_poems", "C06-M4": "tell_of_satavahanas",
               "C06-M8": "gupta_court"},
    # Which statement about the silk routes is correct.
    "silk": {"key": "kushanas_controlled_parts", "C06-M7": "silk_went_east", "C06-M4": "satavahanas_controlled",
             "C06-M10": "single_land_road"},
}
MODELS = mixed_models("C06", TABLE, 10)
