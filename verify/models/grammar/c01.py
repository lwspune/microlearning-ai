"""C01 Nouns and Pronouns: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which sentence is correct (pronoun case and -self words).
    "case": {"key": "invited_neha_me", "C01-M3": "between_you_i", "C01-M4": "whom_has", "C01-M5": "myself_subject"},
    # Which sentence is correct (uncountable nouns, foreign plurals, a reflexive the verb needs).
    "nouns": {"key": "some_advice", "C01-M1": "furnitures", "C01-M2": "this_phenomena", "C01-M6": "enjoyed_no_object"},
    # Spot the error: (a) Ravi and I visited / (b) the cadets' mess / (c) and admired it's new furniture.
    "its": {"key": "part_c", "C01-M4": "part_a", "C01-M9": "part_b", "C01-M8": "no_error"},
    # Which pair gives a noun and its correct plural.
    "plurals": {"key": "crisis_crises", "C01-M1": "equipment_equipments", "C01-M2": "criterion_criterias",
                "C01-M9": "cadet_cadet_s"},
    # One must not neglect ___ health.
    "one": {"key": "one_s", "C01-M8": "ones_bare", "C01-M10": "your", "C01-M9": "ones_pl"},
    # What "Ravi and Kabir blamed themselves for the defeat" means.
    "self": {"key": "each_himself", "C01-M7": "each_other", "C01-M6": "they_alone", "C01-M5": "other_players"},
}
MODELS = mixed_models("C01", TABLE, 10)
