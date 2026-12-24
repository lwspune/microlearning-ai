"""C06 India's Climate and the Monsoon: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the south-west monsoon is correct.
    "southwest": {"key": "most_rain", "C06-M1": "punjab_first", "C06-M2": "arabian_meghalaya", "C06-M8": "exact_onset"},
    # What mainly brings winter rain and snow to Jammu and Kashmir and Punjab.
    "winter_north": {"key": "western_disturbances", "C06-M5": "ne_winds_north", "C06-M6": "late_arabian", "C06-M7": "norwesters_kashmir"},
    # When, and from what, the Coromandel coast gets most of its rain.
    "tamil_nadu": {"key": "oct_dec_ne", "C06-M4": "jun_sep_sw", "C06-M6": "jan_feb_wd", "C06-M7": "mar_may_mango"},
    # Which statement about rainfall in India is correct.
    "distribution": {"key": "mawsynram_wettest", "C06-M3": "pune_wetter", "C06-M4": "tn_july", "C06-M2": "bay_konkan"},
    # Which pair of a weather event and its region is correctly matched.
    "events": {"key": "kalbaisakhi_bengal", "C06-M7": "mango_punjab", "C06-M6": "wd_kerala", "C06-M9": "ladakh_heavy"},
    # Which statement about the monsoon from onset to withdrawal is correct.
    "withdrawal": {"key": "northwest_first", "C06-M1": "delhi_before_mumbai", "C06-M8": "no_break", "C06-M5": "ne_rain_all"},
}
MODELS = mixed_models("C06", TABLE, 9)
