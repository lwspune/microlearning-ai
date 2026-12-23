"""C03 The Preamble: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Was "socialist" in the Preamble as adopted in 1949?
    "socialist": {"key": "no_42nd", "C03-M1": "no_44th", "C03-M2": "yes_from_start", "C03-M3": "yes_unamendable"},
    # The source of the Constitution's authority, according to the Preamble.
    "authority": {"key": "the_people", "C03-M4": "parliament_src", "C03-M5": "president_src", "C03-M6": "assembly_src"},
    # Which statement is NOT correct: the false one is "enforceable in court"; the others are true.
    "not_correct": {"key": "enforceable", "C03-M2": "added_1976", "C03-M7": "part_of_const", "C03-M3": "amendable_not_basic"},
    # A court asked to strike down a law only for going against the Preamble.
    "court": {"key": "interpret_only", "C03-M8": "strike_down", "C03-M7": "ignore_it", "C03-M4": "cannot_question"},
    # Which word of the Preamble is matched with its meaning.
    "meaning": {"key": "republic_elected", "C03-M4": "sovereign_parliament", "C03-M9": "secular_bans", "C03-M10": "socialist_owns"},
    # Which statement about the Preamble is correct.
    "correct": {"key": "five_liberties", "C03-M1": "amended_44th", "C03-M2": "unchanged_1949", "C03-M8": "court_strikes"},
}
MODELS = mixed_models("C03", TABLE, 10)
