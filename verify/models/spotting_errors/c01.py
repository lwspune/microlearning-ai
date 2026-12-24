"""C01 How to Spot an Error: answer models from a table keyed by params["q"] (named answers: the part chosen)."""
from ._mix import mixed_models

TABLE = {
    # (a) The quality of the mangoes sold here (b) have improved a great deal (c) since the new cold store opened.
    "mangoes": {"key": "part_b", "C01-M5": "part_a", "C01-M6": "part_c", "C01-M2": "no_error"},
    # (a) Physics is the subject (b) in which Kabir has done best (c) since he was in Class 9.
    "physics": {"key": "no_error", "C01-M4": "part_a", "C01-M1": "part_b", "C01-M6": "part_c"},
    # (a) One of my friends from Pune (b) is the cadet (c) whom the colonel was speaking to.
    "friends": {"key": "no_error", "C01-M7": "part_a", "C01-M2": "part_b", "C01-M8": "part_c"},
    # (a) The train to Pune has left (b) an hour ago, (c) and the next one is not due till noon.
    "train": {"key": "part_a", "C01-M5": "part_b", "C01-M1": "part_c", "C01-M3": "no_error"},
    # (a) Far from being appreciated, (b) his conduct was discussed (c) and sharply commented.
    "commented": {"key": "part_c", "C01-M1": "part_a", "C01-M9": "part_b", "C01-M3": "no_error"},
    # (a) Meera is senior (b) than me by two years, (c) but each of us holds the rank of captain.
    "senior": {"key": "part_b", "C01-M5": "part_a", "C01-M4": "part_c", "C01-M3": "no_error"},
}
MODELS = mixed_models("C01", TABLE, 9)
