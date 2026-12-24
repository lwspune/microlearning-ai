"""C04 Temperature, Salinity and Coral Reefs: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about salinity and temperature down through the ocean is correct.
    "vertical": {"key": "salinity_rises_halocline", "C04-M4": "salinity_zone_thermocline",
                 "C04-M5": "most_water_above_thermocline", "C04-M6": "salty_water_lighter"},
    # Leaving out enclosed seas, where surface salinity is usually highest.
    "highest": {"key": "subtropics", "C04-M1": "equator", "C04-M2": "river_mouths", "C04-M3": "near_poles"},
    # Which sea is paired correctly with its salinity and the reason.
    "seas": {"key": "bay_of_bengal_rivers", "C04-M2": "baltic_rivers_salt", "C04-M3": "red_sea_warm_low",
             "C04-M1": "equatorial_seas_saltiest"},
    # Which statement about the temperature of ocean water is correct.
    "temperature": {"key": "north_warmer", "C04-M1": "warmest_on_equator", "C04-M5": "deep_as_warm",
                    "C04-M4": "halocline_temperature"},
    # Which statement about coral reefs is correct.
    "reefs": {"key": "shallow_sunlight", "C04-M9": "river_mouths_food", "C04-M8": "cold_current_coasts",
              "C04-M10": "fringing_far_out"},
    # Darwin's subsidence theory: what a fringing reef becomes next as its island sinks.
    "darwin": {"key": "barrier_reef_next", "C04-M10": "atoll_next", "C04-M7": "reef_drowns",
               "C04-M8": "deep_floor_reef"},
}
MODELS = mixed_models("C04", TABLE, 10)
