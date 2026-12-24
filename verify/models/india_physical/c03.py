"""C03 Plains, Plateaus, Desert and Coasts: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Match (i) bhabar (ii) terai (iii) bhangar (iv) khadar with (a) pebble belt (b) swampy belt (c) older alluvium
    # (d) new floodplain alluvium; the value spells the letters given to (i)..(iv).
    "plains": {"key": "m_cadb", "C03-M1": "m_acdb", "C03-M2": "m_cabd", "C03-M3": "m_acbd"},
    # Which statement about the Peninsular Plateau is correct.
    "plateau": {"key": "gondwana_block", "C03-M4": "aravalli_young", "C03-M8": "malwa_south", "C03-M5": "deccan_east_high"},
    # Which statement about the Western and Eastern Ghats is correct.
    "ghats": {"key": "eastern_broken", "C03-M6": "western_high_north", "C03-M5": "eastern_higher", "C03-M7": "meet_cardamom"},
    # The highest peak of the Peninsular Plateau.
    "peak": {"key": "anai_mudi", "C03-M7": "doda_betta", "C03-M5": "mahendragiri", "C03-M6": "kalsubai"},
    # Which pair of a part of the plateau and its feature is correctly matched.
    "parts": {"key": "chotanagpur_damodar", "C03-M8": "bundelkhand_south", "C03-M4": "meghalaya_purvanchal", "C03-M6": "sahyadri_highest"},
    # Which statement about India's coastal plains is correct.
    "coast": {"key": "malabar_kayals", "C03-M9": "west_wide_deltas", "C03-M10": "circars_south", "C03-M5": "eastern_wall"},
}
MODELS = mixed_models("C03", TABLE, 10)
