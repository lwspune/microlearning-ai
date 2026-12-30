"""C04 tourism communication: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which places depend most on tourism for their income?
    "q1": {"key": "small_islands_warm", "C04-M2": "all_countries_same", "C04-M1": "any_place_forests", "C04-M4": "countries_still_use"},
    # A region has fine waterfalls but few tourists. Which cause is most likely?
    "q2": {"key": "no_good_roads", "C04-M1": "none_beauty_alone", "C04-M2": "every_region_has", "C04-M3": "no_satellite_shows"},
    # Which work is done with the help of satellites?
    "q3": {"key": "finding_cyclone_fixing", "C04-M3": "showing_television_nothing", "C04-M4": "sending_telegrams_remote", "C04-M1": "making_dull_place"},
    # What does GPS give you?
    "q4": {"key": "latitude_longitude_your", "C04-M3": "only_television_programmes", "C04-M4": "message_carried_horse", "C04-M2": "equal_share_tourists"},
    # Which order is right, from the oldest means of communication to the newest?
    "q5": {"key": "smoke_signal_telegram", "C04-M4": "telegram_smoke_signal", "C04-M3": "television_smoke_signal", "C04-M1": "internet_television_telegram"},
    # Tourism gave 38.9% of income in the Maldives and 0.7% in DR Congo in 2018. What can we conclude?
    "q6": {"key": "importance_differs_greatly", "C04-M2": "matters_about_equally", "C04-M1": "dr_congo_has", "C04-M4": "maldives_has_no"},
}
MODELS = mixed_models("C04", TABLE, 4)
