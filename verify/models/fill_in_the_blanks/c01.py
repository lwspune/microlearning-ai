"""C01 Context Clues: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # My son is very ___; he trusts everyone. (restatement after a semicolon)
    "gullible": {"key": "gullible", "C01-M2": "sensible", "C01-M3": "fallible", "C01-M5": "credible"},
    # Unlike his talkative sister, Arjun is ___ and rarely speaks in class. (contrast)
    "reticent": {"key": "reticent", "C01-M1": "loquacious", "C01-M4": "mute", "C01-M5": "reverent"},
    # The lecture was so ___ that half the cadets fell asleep before it ended. (cause and effect)
    "tedious": {"key": "tedious", "C01-M2": "inspiring", "C01-M3": "brief", "C01-M6": "bored"},
    # The selectors made an ___ choice ...: no one could have done the job better. (restatement, article)
    "ideal": {"key": "ideal", "C01-M2": "awful", "C01-M4": "adequate", "C01-M7": "useful"},
    # They gave a ___ dinner to celebrate the occasion, which impressed every guest.
    "sumptuous": {"key": "sumptuous", "C01-M2": "austere", "C01-M3": "public_dinner", "C01-M5": "summary"},
    # Kavya is clever; moreover, she is ___: she keeps working at a problem until she has solved it. (continuation)
    "tenacious": {"key": "tenacious", "C01-M1": "indolent", "C01-M2": "insolent", "C01-M5": "tenuous"},
}
MODELS = mixed_models("C01", TABLE, 7)
