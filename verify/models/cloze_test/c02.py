"""C02 Grammar Blanks and Meaning Blanks: answer models from a table keyed by params["q"] (named answers).

Grammar slips: M1 a verb that takes no object before one (or one that needs an object with none), M2 the verb
agrees with the nearest noun, not its subject, M3 the partner word's fixed preposition changed or dropped, M4 a
connector whose grammar does not fit what follows (although before a noun phrase), M5 a tense that clashes with
the passage's time, M6 the right sense in the wrong word form. Meaning slips: M7 stops at grammar and takes a
grammatical option whose sense the passage rules out, M8 a near-synonym the partner word does not take, M9 the
right sense in the wrong tone.
"""
from ._mix import mixed_models

TABLE = {
    # Dams: "____ the heat, the volunteers worked all afternoon without a break."
    "heat": {"key": "despite", "C02-M4": "although", "C02-M3": "in_spite", "C02-M7": "because_of"},
    # Dams: "Today the level of the water in the wells ____ much higher than it was ten years ago."
    "level": {"key": "is_", "C02-M2": "are_", "C02-M5": "was_", "C02-M6": "being_"},
    # Dams: "The farmers who once laughed at the plan now speak of the dams with ____."
    "speak": {"key": "pride", "C02-M9": "vanity", "C02-M6": "vain", "C02-M7": "scorn"},
    # Health centre: "She weighs each newborn baby and ____ it gently on a warm blanket."
    "baby": {"key": "lays", "C02-M1": "lies", "C02-M7": "drops", "C02-M5": "placed"},
    # Health centre: "A box of medicines ____ every Monday from the district hospital."
    "box": {"key": "arrives", "C02-M5": "arrived", "C02-M2": "arrive", "C02-M1": "reaches"},
    # Health centre: "She gives the babies their vaccines and ____ a careful record of each dose."
    "record": {"key": "keeps", "C02-M6": "maintaining", "C02-M8": "does", "C02-M7": "loses"},
}
MODELS = mixed_models("C02", TABLE, 9)
