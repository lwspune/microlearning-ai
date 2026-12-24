"""C08 Subject-Verb Agreement: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Spotting: (a) Everyone knows that one of the cadets (b) who have won medals (c) is my cousin. No error.
    "cadets": {"key": "no_error", "C08-M4": "a", "C08-M10": "b", "C08-M1": "c"},
    # "____ cadets from our school have joined the Navy this year."
    "navy": {"key": "a_number_of", "C08-M3": "the_number_of", "C08-M4": "every_one_of_the", "C08-M1": "one_of_the"},
    # Which sentence is correct? (neither ... nor with the plural subject nearer)
    "office": {"key": "neither_nor_were", "C08-M2": "along_with_are", "C08-M8": "trousers_is", "C08-M4": "each_have"},
    # Which sentence has an error of agreement? (the key is the faulty sentence)
    "slot": {"key": "time_slot_are", "C08-M8": "police_have", "C08-M7": "mathematics_is", "C08-M6": "bread_butter_is"},
    # Which sentence is correct? (who agrees with its antecedent, Ramesh)
    "ramesh": {"key": "ramesh_who_plans", "C08-M9": "there_is_several", "C08-M5": "either_or_are", "C08-M7": "news_were"},
    # Spotting: (a) There are many reasons why (b) the number of applicants (c) have fallen this year. No error.
    "applicants": {"key": "c", "C08-M1": "no_error", "C08-M9": "a", "C08-M3": "b"},
}
MODELS = mixed_models("C08", TABLE, 10)
