"""C03 Errors of Tense and Verb Form: answer models from a table keyed by params["q"] (named answers: the part chosen)."""
from ._mix import mixed_models

TABLE = {
    # (a) Ananya has been knowing Kabir (b) since they were in Class 6, (c) and she will call him when she reaches Delhi.
    "knowing": {"key": "part_a", "C03-M10": "part_b", "C03-M7": "part_c", "C03-M2": "no_error"},
    # (a) She wouldn't have (b) has an accident, (c) if she had driven carefully.
    "accident": {"key": "part_b", "C03-M1": "part_a", "C03-M7": "part_c", "C03-M5": "no_error"},
    # (a) I did not know (b) that you have left your handbag in our office (c) when you came to see me last Friday.
    "handbag": {"key": "part_b", "C03-M1": "part_a", "C03-M4": "part_c", "C03-M8": "no_error"},
    # (a) The rebel leader was hanged at dawn, (b) a week after the court had rejected his appeal, (c) and the old fort where it happened is now a museum.
    "hanged": {"key": "no_error", "C03-M6": "part_a", "C03-M3": "part_b", "C03-M10": "part_c"},
    # (a) As soon as the rain stopped, (b) the villagers saw that the river had risen, (c) but Rohan did not went to check it.
    "river": {"key": "part_c", "C03-M4": "part_a", "C03-M6": "part_b", "C03-M5": "no_error"},
    # (a) Hardly had the bowler (b) begun his first over (c) than it started to rain.
    "bowler": {"key": "part_c", "C03-M1": "part_a", "C03-M5": "part_b", "C03-M9": "no_error"},
}
MODELS = mixed_models("C03", TABLE, 10)
