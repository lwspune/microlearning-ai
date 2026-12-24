"""C01 India's Location, Extent and Neighbours: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Between which latitudes the mainland lies.
    "lat": {"key": "lat_8_37", "C01-M1": "lat_indira_37", "C01-M2": "lat_tropic_37", "C01-M3": "lon_68_97"},
    # (1) the Tropic of Cancer crosses Tripura; (2) it crosses Uttar Pradesh.
    "tropic": {"key": "one_only", "C01-M4": "two_only", "C01-M3": "both_true", "C01-M2": "neither_true"},
    # How long before western Gujarat the sun rises in eastern Arunachal Pradesh.
    "gap": {"key": "two_hours", "C01-M5": "one_hour", "C01-M6": "no_gap_ist", "C01-M7": "gujarat_first"},
    # Sunrise order of 1 Itanagar, 2 Imphal, 3 Agartala, 4 Aizawl on an equinox day.
    "sunrise": {"key": "o2143", "C01-M7": "o3412", "C01-M8": "o1243", "C01-M3": "o1234"},
    # Which statement about India's extent is correct.
    "extent": {"key": "thirty_both", "C01-M1": "indira_mainland", "C01-M4": "tropic_ganga", "C01-M6": "same_sunrise"},
    # Which statement about India's neighbours is correct.
    "neigh": {"key": "palk_mannar", "C01-M9": "maldives_andaman", "C01-M10": "mcmahon_pakistan", "C01-M1": "indira_tip_mainland"},
}
MODELS = mixed_models("C01", TABLE, 10)
