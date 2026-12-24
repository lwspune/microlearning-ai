"""C01 Composition and Layers of the Atmosphere: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The layers from the Earth's surface upwards.
    "order": {"key": "t_s_m_th", "C01-M1": "t_s_th_m", "C01-M3": "t_m_s_th", "C01-M2": "th_m_s_t"},
    # (1) stratosphere warms with height; (2) mesosphere warms with height; (3) thermosphere warms with height.
    "temp": {"key": "one_three", "C01-M5": "all_three", "C01-M3": "two_three", "C01-M1": "one_two"},
    # After nitrogen and oxygen, the largest share of dry air.
    "gas": {"key": "argon", "C01-M6": "carbon_dioxide", "C01-M7": "water_vapour", "C01-M8": "ozone_gas"},
    # The correctly matched layer and feature.
    "pair": {"key": "iono_radio", "C01-M3": "meso_ozone", "C01-M1": "thermo_coldest", "C01-M4": "tropo_poles"},
    # (1) the solar wind, steered to the magnetic poles, causes the aurora; (2) it glows mostly in the mesosphere.
    "aurora": {"key": "one_only", "C01-M1": "both_true", "C01-M9": "neither_true", "C01-M10": "two_only"},
    # The correct statement about the stratosphere.
    "strato": {"key": "warms_ozone", "C01-M3": "above_meso", "C01-M8": "mostly_ozone", "C01-M5": "warmer_than_ground"},
}
MODELS = mixed_models("C01", TABLE, 10)
