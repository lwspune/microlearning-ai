"""C05 Errors of Word Choice and Prepositions: answer models from a table keyed by params["q"] (named answers: the part chosen)."""
from ._mix import mixed_models

TABLE = {
    # (a) The coach discussed (b) about the plan with us (c) beside the practice nets.
    "discussed": {"key": "part_b", "C05-M9": "part_a", "C05-M4": "part_c", "C05-M1": "no_error"},
    # (a) The pilot was angry on the crew (b) because fewer of them than he had expected (c) had worked hard on the drill.
    "angry": {"key": "part_a", "C05-M8": "part_b", "C05-M5": "part_c", "C05-M2": "no_error"},
    # (a) Why does the lapse rate (b) effect the tendency (c) of air to rise?  (NDA 2021 Sep)
    "lapse": {"key": "part_b", "C05-M9": "part_a", "C05-M3": "part_c", "C05-M4": "no_error"},
    # (a) The cadets passed out of the academy in May, (b) and the general, who is senior to the commandant,
    # (c) praised them for working hard.
    "passed": {"key": "no_error", "C05-M10": "part_a", "C05-M2": "part_b", "C05-M5": "part_c"},
    # (a) Fewer cadets passed the test this year, (b) and since it's the last week of term,
    # (c) those who failed must repeat it again tomorrow.
    "repeat": {"key": "part_c", "C05-M8": "part_a", "C05-M7": "part_b", "C05-M6": "no_error"},
    # (a) In the fog the convoy lost it's way, (b) so the drivers rose early the next morning
    # (c) and discussed the route with the guide.
    "convoy": {"key": "part_a", "C05-M3": "part_b", "C05-M1": "part_c", "C05-M7": "no_error"},
}
MODELS = mixed_models("C05", TABLE, 10)
