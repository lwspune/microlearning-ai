"""C06 Parliament's control over the executive: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # (1) a starred question gets an oral answer and supplementaries; (2) Zero Hour is in the Rules of Procedure;
    # (3) Rajya Sabha members sit on the Public Accounts Committee.
    "question_hour": {"key": "one_three", "C06-M1": "three_only", "C06-M2": "all_three", "C06-M8": "one_only"},
    # (1) a no-confidence motion need not state reasons; (2) a censure motion can be against one minister;
    # (3) a calling attention motion is voted on and, if passed, censures the government.
    "motions": {"key": "one_two", "C06-M4": "two_only", "C06-M5": "one_only", "C06-M7": "all_three"},
    # The device that sets aside the listed business for an urgent matter, admitted with 50 members' support.
    "urgent": {"key": "adjournment", "C06-M2": "zero_hour", "C06-M6": "no_confidence", "C06-M7": "calling_attention"},
    # Which of PAC, Estimates Committee, Committee on Public Undertakings has no Rajya Sabha members.
    "no_rs": {"key": "two_only", "C06-M3": "none_of_them", "C06-M8": "all_three", "C06-M9": "one_only"},
    # Which statement about the Public Accounts Committee is correct.
    "pac": {"key": "cag_reports", "C06-M8": "ls_only", "C06-M9": "suggests_economies", "C06-M10": "fm_chairs"},
    # Which statement about the Estimates Committee is correct.
    "estimates": {"key": "economies", "C06-M3": "fifteen_each", "C06-M9": "audit_reports", "C06-M10": "minister_chairs"},
}
MODELS = mixed_models("C06", TABLE, 10)
