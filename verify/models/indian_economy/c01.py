"""C01 Planning Commission and NITI Aayog: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The year the Planning Commission was set up.
    "pc_year": {"key": "in_1950", "C01-M1": "in_1947", "C01-M2": "in_1951", "C01-M3": "in_1952"},
    # Which statement about the Planning Commission is correct.
    "pc_nature": {"key": "pm_chairman", "C01-M4": "by_constitution", "C01-M5": "by_act", "C01-M6": "president_chairman"},
    # (1) the PM chaired the NDC; (2) all chief ministers were members; (3) it was set up under an article.
    "ndc": {"key": "one_two", "C01-M3": "one_only", "C01-M4": "all_three", "C01-M6": "two_only"},
    # What the Bombay Plan (1944) wanted.
    "bombay": {"key": "state_invests", "C01-M8": "private_alone", "C01-M9": "village_cottage", "C01-M10": "state_owns_all"},
    # What marks NITI Aayog off from the Planning Commission.
    "niti_vs_pc": {"key": "plans_bottom_up", "C01-M5": "cabinet_resolution", "C01-M6": "pm_chairs", "C01-M7": "shares_funds"},
    # The kind of economy the Five-Year Plans aimed at.
    "economy": {"key": "mixed", "C01-M8": "free_market", "C01-M9": "village_economy", "C01-M10": "command"},
}
MODELS = mixed_models("C01", TABLE, 10)
