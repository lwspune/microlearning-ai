"""C03 Ocean Currents: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which one is a warm current (Alaska, Canary, Labrador, West Wind Drift).
    "warm": {"key": "alaska", "C03-M1": "canary", "C03-M2": "labrador", "C03-M4": "west_wind_drift"},
    # Which statement about the Benguela current is NOT correct.
    "benguela": {"key": "off_north_west_africa", "C03-M1": "is_cold", "C03-M5": "flows_equatorward",
                 "C03-M3": "in_south_atlantic"},
    # Which statement about what moves ocean water is correct.
    "forces": {"key": "polar_water_sinks_creeps_equatorward", "C03-M7": "winds_drive_deep_currents",
               "C03-M6": "tides_drive_gyres", "C03-M5": "coriolis_left_in_north"},
    # Why the waters off Newfoundland are rich fishing grounds.
    "fishing": {"key": "mixing_adds_oxygen_plankton", "C03-M9": "fish_keep_to_warm_water",
                "C03-M7": "warm_water_sinks_with_food", "C03-M6": "tides_stir_food"},
    # Which pairing of a current with its effect on the coast is correct.
    "effect": {"key": "nad_norway_ice_free", "C03-M2": "labrador_warm_mild", "C03-M1": "canary_warm_rain",
               "C03-M8": "humboldt_cold_rain"},
    # Which statement about the Indian Ocean's currents is correct.
    "indian": {"key": "north_reverses_with_monsoon", "C03-M3": "agulhas_on_west_coast",
               "C03-M1": "west_australian_warm", "C03-M4": "west_wind_drift_warm"},
}
MODELS = mixed_models("C03", TABLE, 9)
