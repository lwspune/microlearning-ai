"""C04 Adjectives, Adverbs and Comparison: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which sentence is correct: a linking verb takes an adjective; sings sweet, tastes deliciously, worked hardly are wrong.
    "adj_adv": {"key": "smells_sour", "C04-M1": "sings_sweet", "C04-M2": "tastes_deliciously", "C04-M3": "worked_hardly"},
    # Major Rao joined three years before Captain Sen, so he is ___ Captain Sen: senior to; senior than, elder than, more superior to are wrong.
    "senior": {"key": "senior_to", "C04-M4": "senior_than", "C04-M7": "elder_than", "C04-M5": "more_superior"},
    # Of all the essays, Priya's was ___: the best; the better, the most best, the most unique are wrong.
    "essays": {"key": "the_best", "C04-M9": "the_better", "C04-M5": "the_most_best", "C04-M6": "the_most_unique"},
    # Spotting errors: (a) looks smart / (b) woollen black new coat / (c) walks very fast; the error is in (b).
    "coat": {"key": "b", "C04-M2": "a", "C04-M3": "c", "C04-M10": "no_error"},
    # Which sentence is correct: seen him lately; farther proof, silk red beautiful scarf, superior than are wrong.
    "lately": {"key": "seen_lately", "C04-M8": "farther_proof", "C04-M10": "silk_red_beautiful", "C04-M4": "superior_than"},
    # We saw ___: the oldest monument in the city; eldest, most oldest, older of all are wrong.
    "monument": {"key": "oldest", "C04-M7": "eldest", "C04-M5": "most_oldest", "C04-M9": "older_of_all"},
}
MODELS = mixed_models("C04", TABLE, 10)
