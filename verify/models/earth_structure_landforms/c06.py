"""C06 Weathering and Mass Movements: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about weathering is correct.
    "weathering": {"key": "w_in_situ", "C06-M1": "w_carries_away", "C06-M3": "w_volcanic", "C06-M6": "w_chem_deserts"},
    # Which statement about physical weathering is correct.
    "physical": {"key": "p_salt", "C06-M4": "p_exfoliation_chemical", "C06-M5": "p_hydration_physical", "C06-M7": "p_frost_deserts"},
    # Which statement about chemical weathering is correct.
    "chemical": {"key": "c_carbonation", "C06-M4": "c_salt_chemical", "C06-M5": "c_oxidation_physical", "C06-M6": "c_cold_dry"},
    # Which statement about mass movements is correct.
    "mass": {"key": "m_solifluction_slow", "C06-M8": "m_avalanche_slow", "C06-M10": "m_gentle_hard", "C06-M1": "m_needs_weathering"},
    # Which one describes a slump.
    "slump": {"key": "s_backward_rotation", "C06-M9": "s_free_fall", "C06-M8": "s_creep", "C06-M2": "s_river"},
    # Which statement about the causes of landslides is correct.
    "causes": {"key": "l_road_cut", "C06-M10": "l_forest_weight", "C06-M3": "l_no_earthquake", "C06-M2": "l_running_water"},
}
MODELS = mixed_models("C06", TABLE, 10)
