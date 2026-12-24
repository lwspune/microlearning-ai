"""C08 Landforms of Glaciers, Wind and Waves: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about landforms carved by glaciers is correct.
    "cirques": {"key": "g_horn", "C08-M1": "g_cirque_wind", "C08-M2": "g_arete_till", "C08-M4": "g_arete_hollow"},
    # Which statement about glacial valleys is correct.
    "troughs": {"key": "t_hanging", "C08-M3": "t_floor_only", "C08-M4": "t_tarn_drowned", "C08-M2": "t_u_moraines"},
    # Which statement about drumlins is correct.
    "drumlins": {"key": "d_till_axes", "C08-M4": "d_winding", "C08-M2": "d_bedrock", "C08-M1": "d_wind"},
    # Which statement about a barchan is correct.
    "barchan": {"key": "b_horns_downwind", "C08-M5": "b_slip_windward", "C08-M4": "b_parallel", "C08-M1": "b_waves"},
    # Which statement about desert landforms is correct.
    "desert": {"key": "s_playa", "C08-M6": "s_wind_alone", "C08-M4": "s_yardang_stalk", "C08-M1": "s_loess_gravel"},
    # Which statement about coastal landforms is correct.
    "coast": {"key": "w_stack", "C08-M8": "w_reversed", "C08-M7": "w_deposits", "C08-M9": "w_east_coast"},
}
MODELS = mixed_models("C08", TABLE, 9)
