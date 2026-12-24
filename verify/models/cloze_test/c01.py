"""C01 How to Solve a Cloze Passage: answer models from a table keyed by params["q"] (named answers).

M1 fits the blank's own sentence but clashes with the sentences either side, M2 misses a turn (however, yet,
in fact, once ... today) and carries the earlier sense on, M3 misses a reason or result link (because, so) and
turns the sense, M4 the right meaning in the wrong part of speech, M5 a near-synonym that does not go with its
partner word, M6 the right idea in a shade that clashes with the passage's tone, M7 a word tied to the
passage's topic that does not fit the blank's sense.
"""
from ._mix import mixed_models

TABLE = {
    # Millets: "came to be seen as ___ food. Today that view is changing: doctors ... rich in fibre".
    "millet_view": {"key": "inferior", "C01-M1": "nutritious", "C01-M4": "badly", "C01-M7": "irrigated"},
    # Millets: "now value millets as a ___ crop, because a crop that needs little water survives a weak monsoon".
    "millet_crop": {"key": "hardy", "C01-M3": "risky", "C01-M6": "lowly", "C01-M2": "forgotten"},
    # Road safety: "asking students to pay ___ to speed limits".
    "pay": {"key": "attention", "C01-M5": "notice", "C01-M4": "careful", "C01-M7": "fines"},
    # Road safety: "expected little difference. In fact, its effect was ___: accidents fell by a third".
    "effect": {"key": "striking", "C01-M2": "slight", "C01-M6": "alarming", "C01-M7": "damaging"},
    # Teacher: "refused her a room, she was ___. She wrote ... every month for two years".
    "teacher": {"key": "determined", "C01-M6": "obstinate", "C01-M1": "discouraged", "C01-M4": "persistence"},
    # Teacher: "the old belief that girls need not read has ___".
    "belief": {"key": "faded", "C01-M2": "spread", "C01-M5": "expired", "C01-M7": "graduated"},
}
MODELS = mixed_models("C01", TABLE, 7)
