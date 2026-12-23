"""C05 Elections and electoral systems: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # How a candidate wins a Lok Sabha seat under first past the post.
    "fptp_win": {"key": "most_votes", "C05-M1": "over_half", "C05-M2": "quota_transfers", "C05-M3": "party_list"},
    # Which statement about Lok Sabha elections is correct (the voting age).
    "ls_stmt": {"key": "amend_61", "C05-M4": "eighteen_1950", "C05-M2": "rank_candidates", "C05-M8": "ec_disputes"},
    # Which pair of an election and its system is correctly matched.
    "stv_pair": {"key": "council_stv", "C05-M1": "ls_over_half", "C05-M2": "zila_stv", "C05-M3": "ls_party_list"},
    # Which statement about the Election Commission of India is correct.
    "ec_stmt": {"key": "pres_vp_polls", "C05-M7": "ec_panchayats", "C05-M8": "ec_petitions", "C05-M9": "cec_pm_advice"},
    # Which statement about the Delimitation Commission is correct.
    "delim": {"key": "president_appoints", "C05-M5": "house_amends", "C05-M6": "permanent_body", "C05-M7": "panchayat_wards"},
    # Which statement about a Lok Sabha seat reserved for Scheduled Castes is correct.
    "reserved": {"key": "commission_picks", "C05-M10": "sc_voters_only", "C05-M5": "house_changes_list",
                 "C05-M1": "sc_over_half"},
}
MODELS = mixed_models("C05", TABLE, 10)
