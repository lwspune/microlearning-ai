"""C11 Modals, Infinitives and Gerunds: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Since you have been touring all day ___ (a sure guess from a clue).
    "tired": {"key": "must_be", "C11-M2": "ought_to_have_been", "C11-M1": "could_had_been", "C11-M4": "might_not_be"},
    # The train leaves at ten and it is only eight, so Arjun ___ hurry.
    "need": {"key": "need_not", "C11-M3": "must_not", "C11-M1": "needs_not", "C11-M7": "needs_not_to"},
    # He ought not to [tell] me your secret, but he did (the row's own options).
    "ought": {"key": "have_told", "C11-M1": "telling", "C11-M6": "having_told", "C11-M2": "no_improvement"},
    # Which sentence is correct (verb + to or -ing, look forward to, make + bare verb).
    "patterns": {"key": "decided_to_join", "C11-M5": "avoids_to_travel", "C11-M6": "forward_to_meet",
                 "C11-M7": "made_us_to_run"},
    # The driver felt sleepy, so he stopped ___ tea at a roadside stall.
    "stop": {"key": "to_drink", "C11-M8": "drinking", "C11-M7": "drink", "C11-M9": "for_drinking"},
    # Which sentence is correct (be used to, object to, used to, purpose).
    "used": {"key": "used_to_waking", "C11-M6": "object_to_wait", "C11-M1": "used_to_walks",
             "C11-M9": "for_borrowing"},
}
MODELS = mixed_models("C11", TABLE, 9)
