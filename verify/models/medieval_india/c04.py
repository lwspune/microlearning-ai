"""C04 The Vijayanagara Empire: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Order the dynasties: (1) Tuluva (2) Sangama (3) Aravidu (4) Saluva.
    "order_dynasties": {"key": "order_2413", "C04-M1": "order_1243", "C04-M2": "order_2143", "C04-M10": "order_2431"},
    # Krishnadeva Raya's dynasty.
    "kr_dynasty": {"key": "tuluva", "C04-M1": "sangama", "C04-M2": "saluva", "C04-M3": "aravidu"},
    # Which statement about Krishnadeva Raya is correct.
    "kr_statement": {"key": "defeated_bijapur", "C04-M3": "led_at_talikota", "C04-M4": "beat_babur", "C04-M5": "sanskrit_work"},
    # Which statement about the battle of Rakshasi-Tangadi (Talikota), 1565, is correct.
    "talikota": {"key": "deccan_sultans", "C04-M3": "kr_commanded", "C04-M4": "akbar_won", "C04-M10": "empire_ended"},
    # Which statement about the amara-nayakas is correct.
    "nayaka": {"key": "territory_troops", "C04-M6": "owned_outright", "C04-M7": "mansab_rank", "C04-M10": "loyal_to_1565"},
    # Which statement about Hampi is correct.
    "hampi": {"key": "mackenzie", "C04-M4": "akbar_sacked", "C04-M8": "dibba_shrine", "C04-M9": "vitthala_guardian"},
}
MODELS = mixed_models("C04", TABLE, 10)
