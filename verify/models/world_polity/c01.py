"""C01 Democracy and forms of government: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Who set out the separation of law-making, executing and judging.
    "sep": {"key": "montesquieu", "C01-M1": "aristotle", "C01-M2": "rousseau", "C01-M3": "jefferson"},
    # Who described democracy as government of, by and for the people.
    "lincoln": {"key": "lincoln", "C01-M1": "aristotle", "C01-M2": "rousseau", "C01-M3": "jefferson"},
    # What makes a country a republic.
    "republic": {"key": "elected_head", "C01-M4": "elected_govt", "C01-M5": "real_head", "C01-M10": "limited_power"},
    # Which statement about India's system of government is true.
    "india_sys": {"key": "collective_ls", "C01-M4": "direct_president", "C01-M5": "president_real",
                  "C01-M6": "ministers_outside"},
    # (1) a recall removes a representative before the term ends; (2) Indian voters can recall their MP.
    "recall": {"key": "one_only", "C01-M7": "both_true", "C01-M8": "neither_true", "C01-M9": "two_only"},
    # Which statement about countries' forms of government is correct.
    "countries": {"key": "japan_democracy", "C01-M4": "uk_republic", "C01-M5": "both_presidential",
                  "C01-M10": "uk_absolute"},
}
MODELS = mixed_models("C01", TABLE, 10)
