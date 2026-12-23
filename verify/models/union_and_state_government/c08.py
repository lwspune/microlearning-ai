"""C08 Constitutional and statutory bodies: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which body is statutory (set up by an Act, not by the Constitution).
    "statutory": {"key": "nhrc", "C08-M5": "niti_aayog", "C08-M7": "ncbc", "C08-M8": "cag"},
    # Which statement about the CAG is correct.
    "cag": {"key": "removed_like_judge", "C08-M1": "at_pleasure", "C08-M2": "reports_to_pm", "C08-M8": "act_1971"},
    # Which statement about the Attorney General is correct.
    "ag": {"key": "pleasure_of_president", "C08-M2": "pm_appoints", "C08-M3": "removed_like_judge", "C08-M4": "cabinet_member"},
    # Which statement about the UPSC is correct.
    "upsc": {"key": "consulted_recruitment", "C08-M1": "members_at_pleasure", "C08-M3": "removed_by_parliament", "C08-M10": "upsc_appoints"},
    # Who removes a member of a state Public Service Commission.
    "spsc_removal": {"key": "president", "C08-M1": "governor", "C08-M2": "chief_minister", "C08-M3": "parliament"},
    # (1) NITI Aayog was set up by an Act of Parliament; (2) the CVC now works under a 2003 Act.
    "niti_cvc": {"key": "two_only", "C08-M5": "both_true", "C08-M6": "neither_true", "C08-M9": "one_only"},
}
MODELS = mixed_models("C08", TABLE, 10)
