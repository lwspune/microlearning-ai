"""C07 Amending the Constitution: answer models from a table keyed by params["q"] (named answers, and one count)."""
from sympy import Integer, ceiling, floor

from ._mix import mixed_models


def _total_majority(v):
    """More than half the total membership."""
    return floor(v["T"] / 2) + 1


def _two_thirds_present(v):
    """At least two-thirds of the members present and voting."""
    return ceiling(Integer(2) * v["P"] / 3)


TABLE = {
    # Fewest votes that pass an amendment bill in a House of T members with P present and voting (Article 368(2)):
    # a majority of the total membership AND two-thirds of those present and voting.
    "count": {
        "key": lambda v: max(_total_majority(v), _two_thirds_present(v)),
        "C07-M1": _two_thirds_present,                                  # two-thirds of those present only
        "C07-M2": lambda v: floor(v["P"] / 2) + 1,                      # simple majority, as for an ordinary bill
        "C07-M3": lambda v: ceiling(Integer(2) * v["T"] / 3),           # two-thirds of the total membership
    },
    # (1) a joint sitting may settle a disagreement on an amendment bill; (2) the President cannot withhold assent.
    "joint_assent": {"key": "two_only", "C07-M2": "one_only", "C07-M4": "both_true", "C07-M5": "neither_true"},
    # Which amendments need ratification by half the state legislatures.
    "ratify": {"key": "federal_ratify", "C07-M6": "every_ratify", "C07-M7": "rights_ratify", "C07-M10": "none_ratify"},
    # Parliament's power to amend the Constitution, as the law stands since Kesavananda Bharati (1973).
    "power": {"key": "any_but_basic", "C07-M6": "any_with_states", "C07-M8": "not_rights", "C07-M9": "no_limit"},
    # What happens to a bill changing the representation of states in Parliament after each House passes it.
    "next_federal": {"key": "ratify_must", "C07-M2": "no_states_may", "C07-M5": "ratify_may", "C07-M10": "no_states_must"},
    # What happens to a bill amending Article 19 after each House passes it by special majority.
    "next_rights": {"key": "president_must", "C07-M4": "joint_sitting", "C07-M7": "states_first", "C07-M8": "void_rights"},
}
MODELS = mixed_models("C07", TABLE, 10)
