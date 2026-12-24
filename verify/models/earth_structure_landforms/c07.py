"""C07 Landforms of Running Water and Groundwater: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about a river's stages is correct.
    "stages": {"key": "st_youth_downcut", "C07-M2": "st_oxbow_youth", "C07-M5": "st_delta_hills", "C07-M3": "st_old_downcut"},
    # Which statement about river valleys and erosional forms is correct.
    "valleys": {"key": "v_canyon_steps", "C07-M4": "v_gorge_beds", "C07-M1": "v_pothole_deposit", "C07-M2": "v_falls_old"},
    # Which statement about alluvial fans and deltas is correct.
    "fans": {"key": "f_delta_sorted", "C07-M5": "f_fan_sea", "C07-M3": "f_fan_speeds_up", "C07-M1": "f_delta_erosional"},
    # Which statement about meanders and oxbow lakes is correct.
    "meanders": {"key": "m_neck_cutoff", "C07-M6": "m_inner_eroded", "C07-M3": "m_steep_slopes", "C07-M1": "m_deposition_alone"},
    # Which statement about the features inside a limestone cave is correct.
    "cave": {"key": "c_pillar", "C07-M8": "c_swapped", "C07-M7": "c_carved", "C07-M10": "c_gains_co2"},
    # Which statement about karst landforms is correct.
    "karst": {"key": "k_uvala", "C07-M7": "k_lapies_deposit", "C07-M9": "k_any_rock", "C07-M10": "k_no_co2"},
}
MODELS = mixed_models("C07", TABLE, 10)
