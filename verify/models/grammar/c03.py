"""C03 Conditionals and the Sequence of Tenses: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # If Mohan ____ at 5 a.m., he would not have missed the train.
    "third": {"key": "had_started", "C03-M3": "started", "C03-M2": "would_have_started", "C03-M4": "starts"},
    # Spot the error: (a) If you have asked me then, (b) I would have told you (c) that the meeting was cancelled.
    "asked": {"key": "part_a", "C03-M5": "part_b", "C03-M8": "part_c", "C03-M3": "no_error"},
    # Which sentence is correct (unless, will in a condition, wish + can).
    "unless": {"key": "unless_repaired", "C03-M7": "unless_do_not_train", "C03-M1": "unless_will_rain",
               "C03-M6": "wish_can_speak"},
    # Kavya missed the farewell last week: I wish I ____ to the farewell.
    "wish": {"key": "had_gone", "C03-M3": "went", "C03-M6": "can_go", "C03-M2": "would_have_gone"},
    # Which sentence is correct (inversion, mixed patterns, sequence of tenses).
    "were": {"key": "were_i_captain", "C03-M9": "if_had_i_known", "C03-M4": "were_to_will",
             "C03-M8": "sure_will_stop"},
    # Spot the error: (a) Had the cadets known (b) that light travels faster than sound, (c) they would have expected ...
    "light": {"key": "no_error", "C03-M9": "part_a", "C03-M10": "part_b", "C03-M5": "part_c"},
}
MODELS = mixed_models("C03", TABLE, 10)
