"""C01 Reading an Idiom: answer models from a table keyed by params["q"] (named answers).

M1 literal reading, M2 opposite sense, M3 a look-alike idiom's meaning, M4 one word's everyday mood,
M5 the wrong degree, M6 fits the sentence's topic but clashes with its clue.
"""
from ._mix import mixed_models

TABLE = {
    # Ishaan spilt the beans about the surprise party (spill the beans = reveal a secret; full of beans = lively).
    "beans": {"key": "let_out_secret", "C01-M1": "knocked_over_beans", "C01-M2": "kept_quiet", "C01-M3": "lively_energetic"},
    # The cooperative was in the red (= in debt; red tape = official delay; red = anger).
    "red": {"key": "in_debt", "C01-M2": "big_profit", "C01-M4": "angry_protest", "C01-M3": "held_up_paperwork"},
    # We see him once in a blue moon (= very rarely; blue = sad).
    "blue_moon": {"key": "hardly_ever", "C01-M5": "never_at_all", "C01-M2": "quite_often", "C01-M4": "when_feeling_low"},
    # Traders fished in troubled waters (= profit from trouble; pour oil on troubled waters = calm a quarrel).
    "fish": {"key": "made_money_from_trouble", "C01-M3": "calmed_crowd", "C01-M1": "went_fishing", "C01-M6": "joined_protest"},
    # The film proved a damp squib (= a disappointment; damp = tearful).
    "squib": {"key": "let_down", "C01-M2": "huge_hit", "C01-M4": "sad_story", "C01-M6": "quiet_release"},
    # The brothers are at daggers drawn (= bitterly hostile; cloak and dagger = secret plotting).
    "daggers": {"key": "bitterly_hostile", "C01-M1": "carrying_knives", "C01-M5": "mild_quarrel", "C01-M3": "plotting_secretly"},
}
MODELS = mixed_models("C01", TABLE, 6)
