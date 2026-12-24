"""C03 Mahajanapadas and the Rise of Magadha: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the Vajji mahajanapada is correct.
    "vajji": {"key": "gana_vaishali", "C03-M3": "vajji_one_king", "C03-M2": "vajji_rajagriha",
              "C03-M4": "all_voted"},
    # Which mahajanapada is matched with its capital in the sixth century BCE.
    "capitals": {"key": "gandhara_taxila", "C03-M1": "magadha_pataliputra", "C03-M10": "kosala_kaushambi",
                 "C03-M2": "vajji_rajagriha_pair"},
    # (1) many towns were capitals of mahajanapadas; (2) punch-marked coins of silver and copper were early coins.
    "sixth": {"key": "both_true", "C03-M7": "one_only", "C03-M8": "two_only", "C03-M9": "neither_true"},
    # Which statement about the rise of Magadha is correct.
    "rise": {"key": "land_iron_elephants", "C03-M6": "only_mauryas", "C03-M1": "pataliputra_start",
             "C03-M9": "no_army"},
    # Which statement about the sixteen mahajanapadas is correct.
    "sixteen": {"key": "most_kingdoms", "C03-M5": "all_kingdoms", "C03-M2": "magadha_gana",
                "C03-M8": "village_capitals"},
    # Which statement about the rajas of the mahajanapadas is correct.
    "rajas": {"key": "forts_taxes", "C03-M9": "gifts_only", "C03-M7": "gold_named_coins",
              "C03-M3": "vajji_heir"},
}
MODELS = mixed_models("C03", TABLE, 10)
