"""C04 rural land use: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Land that has been left without cultivation for eight months to regain its fertility is called
    "q1": {"key": "current_fallow_3", "C04-M2": "culturable_wasteland_3", "C04-M1": "barren_land_3", "C04-M3": "net_sown_area"},
    # Which of these lands is culturable wasteland?
    "q2": {"key": "field_unused_seven", "C04-M1": "rocky_hill_no", "C04-M2": "field_unsown_two", "C04-M4": "plot_taken_over"},
    # A village has 200 hectares of wheat, 30 hectares of mango orchard and 50 hectares of grazing land. W
    "q3": {"key": lambda v: v['w'], "C04-M3": lambda v: v['w']+v['o']+v['g'], "C04-M2": lambda v: v['o']+v['g'], "C04-M4": lambda v: v['w']+v['o']},
    # In the rural land record, where is the land under village houses, roads and canals entered?
    "q4": {"key": "non_agricultural_uses", "C04-M4": "barren_wastelands_3", "C04-M3": "net_area_sown", "C04-M2": "current_fallow_3"},
    # Why are ravines and deserts placed apart from culturable wasteland?
    "q5": {"key": "cannot_farmed_today", "C04-M1": "can_farmed_little", "C04-M2": "have_been_empty", "C04-M3": "used_graze_village"},
    # A field was last cropped in 2018 and is still empty in 2021. In 2021 it is
    "q6": {"key": "fallow_other_than", "C04-M2": "current_fallow_3", "C04-M1": "barren_land_3", "C04-M3": "part_net_sown"},
}
MODELS = mixed_models("C04", TABLE, 4)
