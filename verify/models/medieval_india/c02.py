"""C02 The Cholas: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which category of land in Chola inscriptions was meant for the maintenance of a school.
    "school_land": {"key": "shalabhoga", "C02-M5": "vellanvagai", "C02-M6": "tirunamattukkani", "C02-M7": "pallichchhandam"},
    # Which pair of Chola land categories is correctly matched.
    "land_pair": {"key": "tiru_temples", "C02-M5": "vellan_brahmanas", "C02-M6": "devadana_jaina", "C02-M7": "palli_school"},
    # Which ruler built the Brihadeshvara temple at Thanjavur.
    "brihad_builder": {"key": "rajaraja_i", "C02-M1": "rajendra_i", "C02-M2": "vijayalaya", "C02-M4": "narasimhavarman_ii"},
    # Which statement about Rajendra I is correct.
    "rajendra": {"key": "ganga_raid", "C02-M1": "built_brihad", "C02-M2": "founded_line", "C02-M3": "overland_asia"},
    # Which statement about the sabha of the Uttaramerur inscriptions is correct.
    "uttaramerur": {"key": "lot_tickets", "C02-M8": "traders_body", "C02-M9": "open_to_all", "C02-M10": "king_named"},
    # Which statement about the Chola kingdom is correct.
    "chola_state": {"key": "ur_nadu", "C02-M3": "land_only", "C02-M4": "pallava_temple", "C02-M8": "nagaram_brahmana"},
}
MODELS = mixed_models("C02", TABLE, 10)
