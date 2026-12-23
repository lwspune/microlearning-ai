"""C04 Lok Sabha and Rajya Sabha: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about Parliament is correct (how Rajya Sabha members are elected).
    "rs_elect": {"key": "rs_stv", "C04-M1": "dc_nominated", "C04-M2": "ls_fixed_term", "C04-M3": "ls_votes_rs"},
    # When the Speaker votes in ordinary voting.
    "speaker_vote": {"key": "casting_vote", "C04-M4": "first_instance", "C04-M5": "never_votes", "C04-M6": "two_votes"},
    # (1) the President summons and prorogues the Houses; (2) the Speaker also presides over the Rajya Sabha.
    "summon": {"key": "one_only", "C04-M7": "both_true", "C04-M8": "neither_true", "C04-M9": "two_only"},
    # What Parliament consists of under Article 79.
    "art79": {"key": "pres_ls_rs", "C04-M10": "ls_rs_only", "C04-M11": "pres_vp_houses", "C04-M12": "pm_ls_rs"},
    # Which statement about the Rajya Sabha is correct.
    "rs_perm": {"key": "permanent_third", "C04-M13": "dissolvable", "C04-M14": "all_together", "C04-M15": "equal_states"},
    # Which statement about quorum and sessions is correct.
    "quorum": {"key": "tenth_quorum", "C04-M16": "half_quorum", "C04-M17": "three_sessions", "C04-M18": "once_a_year"},
}
MODELS = mixed_models("C04", TABLE, 18)
