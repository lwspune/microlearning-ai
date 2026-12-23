"""C03 Directive Principles of State Policy: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which right is non-justiciable (a Directive Principle, not a Fundamental Right).
    "nonjust": {"key": "livelihood_r", "C03-M1": "education_6_14_r", "C03-M2": "public_jobs_r",
                "C03-M3": "no_forced_labour_r"},
    # What Article 37 says about the Directive Principles.
    "art37": {"key": "no_court_state_duty", "C03-M4": "no_court_state_free", "C03-M5": "courts_enforce",
              "C03-M6": "citizens_duties"},
    # Which Directive Principle the 42nd Amendment (1976) inserted.
    "amend42": {"key": "legal_aid_39a", "C03-M7": "income_inequality_38_2", "C03-M1": "early_childhood_45",
                "C03-M8": "village_panchayats_40"},
    # Which is NOT a Directive Principle.
    "notdpsp": {"key": "untouchability_abolition", "C03-M6": "environment_48a", "C03-M8": "panchayats_40",
                "C03-M9": "uniform_civil_code_44"},
    # Where the Constitution asks for the promotion of international peace and security.
    "peace": {"key": "peace_dpsp", "C03-M6": "peace_duties", "C03-M10": "peace_preamble",
              "C03-M9": "peace_nowhere"},
    # Prohibition of intoxicating drinks (Article 47): the legal position.
    "art47": {"key": "art47_no_court_state_duty", "C03-M4": "art47_state_free", "C03-M5": "art47_court_orders",
              "C03-M9": "art47_not_in_constitution"},
}
MODELS = mixed_models("C03", TABLE, 10)
