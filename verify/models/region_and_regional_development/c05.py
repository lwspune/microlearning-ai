"""C05 regional imbalance: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # What does regional imbalance mean?
    "q1": {"key": "some_regions_more", "C05-M1": "nature_gives_every", "C05-M3": "all_regions_receive", "C05-M4": "all_industries_country"},
    # Why do private firms often add to regional imbalance?
    "q2": {"key": "invest_where_roads", "C05-M2": "invest_evenly_so", "C05-M1": "can_work_only", "C05-M3": "prefer_regions_need"},
    # Which step comes first in a plan to reduce imbalance?
    "q3": {"key": "identify_regions_behind", "C05-M3": "divide_funds_equally", "C05-M4": "shift_every_industry", "C05-M2": "wait_private_firms"},
    # What is meant by decentralisation of industries?
    "q4": {"key": "setting_up_industries", "C05-M4": "bringing_all_industries", "C05-M1": "letting_climate_decide", "C05-M2": "leaving_each_firm"},
    # Himachal Pradesh and parts of the North-East are less industrialised than many other states. Which r
    "q5": {"key": "hilly_land_makes", "C05-M1": "nature_alone_so", "C05-M3": "given_funds_exactly", "C05-M4": "factories_spread_out"},
    # Region P has good schools but no water for its farms. Region Q has water but no schools. How should 
    "q6": {"key": "irrigation_p_schools", "C05-M3": "same_two_projects", "C05-M2": "none_each_will", "C05-M1": "none_such_lacks"},
}
MODELS = mixed_models("C05", TABLE, 4)
