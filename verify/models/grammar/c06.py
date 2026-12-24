"""C06 Prepositions: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # "___ thirty years he devoted himself to public affairs": a length of time.
    "duration": {"key": "for_length", "C06-M1": "since_length", "C06-M2": "from_length", "C06-M3": "during_length"},
    # Which sentence is correct: a dated evening, a date, an age, a deadline.
    "time_points": {"key": "on_dated_evening", "C06-M4": "in_date", "C06-M5": "in_age", "C06-M6": "until_deadline"},
    # Spot the error: (a) met beside the old library, (b) discussed the plan, (c) consist from three rooms.
    "consist": {"key": "c", "C06-M8": "a", "C06-M9": "b", "C06-M10": "no_error"},
    # Which sentence is correct: abide by, prefer ... than, ordered for, in the notice board.
    "fixed_pairs": {"key": "abide_by", "C06-M4": "in_notice_board", "C06-M9": "ordered_for", "C06-M10": "prefer_than"},
    # Which sentence is correct: between two, among two, besides the river, in the bus stop.
    "place": {"key": "between_two", "C06-M5": "in_bus_stop", "C06-M7": "among_two", "C06-M8": "besides_river"},
    # Spot the error: (a) has served since six years, (b) entered the academy, (c) at the age of seventeen.
    "since_age": {"key": "a", "C06-M1": "no_error", "C06-M5": "c", "C06-M9": "b"},
}
MODELS = mixed_models("C06", TABLE, 10)
