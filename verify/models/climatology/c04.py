"""C04 Seasonal and Local Winds and Jet Streams: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The one correct statement about land and sea breezes.
    "breezes": {"key": "day_land_heats", "C04-M1": "night_sea_cools", "C04-M2": "warm_land_high",
                "C04-M3": "called_land_breeze"},
    # The name of cool air draining at night from high plateaus and ice fields into the valleys.
    "drainage": {"key": "katabatic", "C04-M3": "valley_breeze", "C04-M4": "anabatic", "C04-M5": "foehn"},
    # The one correctly matched pair of local wind and region.
    "pairs": {"key": "loo_india", "C04-M6": "chinook_alps", "C04-M7": "sirocco_west_africa",
              "C04-M8": "bora_rhone"},
    # The one correct statement about the monsoon winds.
    "monsoon": {"key": "winter_land_to_sea", "C04-M1": "summer_sea_heats", "C04-M2": "summer_land_high",
                "C04-M9": "sea_to_land_all_year"},
    # The one correct statement about jet streams.
    "jets": {"key": "west_to_east_tropopause", "C04-M3": "towards_west", "C04-M9": "never_shift",
             "C04-M10": "stratosphere"},
    # The one correct statement about local winds.
    "local": {"key": "harmattan_doctor", "C04-M3": "mountain_breeze_up", "C04-M5": "chinook_cold",
              "C04-M8": "mistral_adriatic"},
}
MODELS = mixed_models("C04", TABLE, 10)
