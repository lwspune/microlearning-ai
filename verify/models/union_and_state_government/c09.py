"""C09 Governor, Chief Minister and state legislature: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # How a state's Governor takes office (Article 155).
    "appoint": {"key": "president_appoints", "C09-M1": "assembly_elects", "C09-M2": "elected_like_president", "C09-M10": "cm_appoints"},
    # The Governor's tenure (Article 156(1)).
    "tenure": {"key": "presidents_pleasure", "C09-M2": "impeachment_only", "C09-M1": "assembly_removes", "C09-M10": "cm_removes"},
    # (1) the Governor may return a Money Bill; (2) a bill endangering the High Court must be reserved (Article 200).
    "bills": {"key": "two_only", "C09-M7": "one_only", "C09-M6": "both_true", "C09-M4": "neither_true"},
    # The Governor's power of pardon (Article 161).
    "pardon": {"key": "commute_death", "C09-M3": "president_only_death", "C09-M4": "own_discretion", "C09-M1": "assembly_approves"},
    # To whom the state Council of Ministers is collectively responsible (Article 164(2)).
    "responsible": {"key": "to_assembly", "C09-M5": "to_governor", "C09-M9": "to_both_houses", "C09-M3": "to_president"},
    # An Assembly bill rejected by the Legislative Council (Article 197).
    "council": {"key": "assembly_prevails", "C09-M8": "joint_sitting", "C09-M9": "bill_fails", "C09-M3": "president_decides"},
}
MODELS = mixed_models("C09", TABLE, 10)
