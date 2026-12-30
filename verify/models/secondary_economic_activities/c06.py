"""C06 industries by capital ownership: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which order runs from the least capital to the most?
    "q1": {"key": "cottage_micro_small", "C06-M3": "micro_small_medium", "C06-M4": "small_micro_cottage", "C06-M1": "joint_cottage_small"},
    # BHEL is owned by the government. To which sector does it belong?
    "q2": {"key": "public_sector_3", "C06-M1": "joint_sector_3", "C06-M2": "private_sector_few", "C06-M4": "large_sector_owner"},
    # AMUL is an example of which sector?
    "q3": {"key": "cooperative_answer_3", "C06-M1": "joint_answer_3", "C06-M2": "public_public_buys", "C06-M3": "cottage_large_machines"},
    # Which of these belongs to the joint sector?
    "q4": {"key": "gas_company_run", "C06-M1": "sugar_mill_whose", "C06-M2": "shop_open_all", "C06-M3": "potter_s_home"},
    # Weaving baskets at home by hand, from local cane, is
    "q5": {"key": "cottage_industry_3", "C06-M4": "medium_industry_baskets", "C06-M3": "large_industry_skill", "C06-M2": "public_industry_anyone"},
    # What makes a company multinational?
    "q6": {"key": "works_more_than", "C06-M1": "members_share_all", "C06-M2": "people_whole_country", "C06-M4": "makes_very_large"},
}
MODELS = mixed_models("C06", TABLE, 4)
