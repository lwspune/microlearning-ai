"""C07 Conjunctions and Connectors: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # "...a career that I love and, ____, I am getting paid reasonably for it." (addition)
    "career": {"key": "what_is_more", "C07-M3": "however", "C07-M1": "therefore", "C07-M4": "in_conclusion"},
    # "The athlete suffered a minor injury. ____, she completed the race." (concession)
    "athlete": {"key": "nevertheless", "C07-M1": "as_a_result", "C07-M2": "moreover", "C07-M4": "in_short"},
    # Join: Ravi had not slept for two nights. He fell asleep in the lecture. (cause and result)
    "ravi": {"key": "fell_because_not_slept", "C07-M5": "not_slept_because_fell", "C07-M3": "fell_although_not_slept",
             "C07-M6": "because_so"},
    # Which sentence is correct (paired conjunctions).
    "pairs": {"key": "not_only_but_also", "C07-M8": "neither_or", "C07-M7": "no_sooner_when", "C07-M6": "although_but"},
    # Which sentence means: if you do not leave now, you will miss the train. (condition)
    "train": {"key": "unless_leave", "C07-M9": "unless_not_leave", "C07-M3": "although_leave", "C07-M1": "because_leave"},
    # "____ the heavy rain, the match continued as scheduled." (contrast before a noun phrase)
    "rain": {"key": "despite", "C07-M10": "although", "C07-M1": "because_of", "C07-M2": "besides"},
}
MODELS = mixed_models("C07", TABLE, 10)
