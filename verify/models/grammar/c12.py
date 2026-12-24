"""C12 Clauses and the Correct Sentence: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which sentence is correct: an adverb clause with its own subject; dangling phrase; comma splice; mixed list.
    "platform": {"key": "as_we_stood", "C12-M3": "walking_rain", "C12-M2": "late_comma", "C12-M4": "reading_to_eat"},
    # They told us about the woman ...: who as the clause's subject.
    "woman": {"key": "who_lived", "C12-M8": "which_lived", "C12-M7": "who_she_lived", "C12-M1": "who_living"},
    # Ravi solved two sums and no more: where only stands.
    "only": {"key": "solved_only_two", "C12-M5": "only_ravi", "C12-M1": "only_ravi_who", "C12-M7": "ravi_he_solved"},
    # Which sentence is correct: non-defining who; that between commas; who for a thing; question order.
    "relative": {"key": "mother_who", "C12-M9": "godavari_that", "C12-M8": "bus_who", "C12-M10": "where_was_market"},
    # Do not panic because the situation is under control (NDA 2026 Sep).
    "panic": {"key": "because_is", "C12-M1": "no_verb", "C12-M2": "however_join", "C12-M7": "however_situation_it"},
    # Having finished the paper early, ...: the doer after the comma, a parallel list, no double negative.
    "paper": {"key": "rohan_checked", "C12-M3": "sums_were_checked", "C12-M4": "to_label", "C12-M6": "not_hardly"},
}
MODELS = mixed_models("C12", TABLE, 10)
