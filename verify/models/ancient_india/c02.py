"""C02 The Vedic Age: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which Veda is matched correctly with what it mainly holds.
    "vedas": {"key": "sama_melody", "C02-M1": "yajur_spells", "C02-M4": "rig_prose", "C02-M2": "atharva_oldest"},
    # How the Rig Veda reached us.
    "oral": {"key": "oral_then_written", "C02-M3": "written_at_once", "C02-M2": "composed_together",
             "C02-M6": "ganga_composed"},
    # Which statement about the rajas of the Rig Veda is correct.
    "rajas": {"key": "led_no_capitals", "C02-M5": "son_succeeds", "C02-M9": "no_assemblies", "C02-M6": "ganga_villages"},
    # Which statement about varna in the Vedic texts is correct.
    "varna": {"key": "mouth_feet", "C02-M7": "kshatriya_mouth", "C02-M2": "upanishad_kshatriya", "C02-M8": "varna_by_work"},
    # What the Upanishads are.
    "upanishads": {"key": "atman_brahman", "C02-M4": "ritual_prose", "C02-M2": "before_rig", "C02-M1": "spells_charms"},
    # (1) farming spread into the doab; (2) varna by birth; (3) the rajasuya horse.
    "later": {"key": "one_two", "C02-M10": "all_three", "C02-M8": "one_three", "C02-M6": "two_three"},
}
MODELS = mixed_models("C02", TABLE, 10)
