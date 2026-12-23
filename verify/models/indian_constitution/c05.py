"""C05 Union, states and the three lists: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # How Parliament forms a new state out of part of an existing one (Articles 3 and 4).
    "new_state": {"key": "simple_law", "C05-M1": "art368_amendment", "C05-M2": "state_consent", "C05-M3": "president_order"},
    # Which statement about the division of law-making powers is correct.
    "lists": {"key": "marriage_concurrent", "C05-M4": "state_law_prevails", "C05-M5": "residuary_states", "C05-M6": "state_list_closed"},
    # (1) the President constitutes the Finance Commission under Article 280; (2) the President may establish an
    # Inter-State Council under Article 263.
    "fc_isc": {"key": "both_true", "C05-M7": "neither_true", "C05-M8": "two_only", "C05-M9": "one_only"},
    # How a Union Territory with no legislature of its own gets its laws.
    "ut_laws": {"key": "parliament_any", "C05-M3": "president_only", "C05-M6": "ut_state_list_closed", "C05-M10": "ut_like_state"},
    # When an Act of Parliament on the matters Article 371A protects applies to Nagaland.
    "art371a": {"key": "assembly_resolution", "C05-M3": "president_directs", "C05-M1": "special_majority_applies", "C05-M10": "applies_at_once"},
    # How a Legislative Council is created in a state (Article 169).
    "council": {"key": "law_after_resolution", "C05-M1": "council_amendment", "C05-M2": "assembly_alone", "C05-M3": "council_by_order"},
}
MODELS = mixed_models("C05", TABLE, 10)
