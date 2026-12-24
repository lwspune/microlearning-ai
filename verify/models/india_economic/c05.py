"""C05 Roads, Railways and Pipelines: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the Golden Quadrilateral is correct.
    "gq": {"key": "gq_four_metros", "C05-M1": "gq_srinagar_kanyakumari", "C05-M2": "gq_freight_rail", "C05-M3": "gq_bro"},
    # Where the North-South and East-West corridors cross.
    "cross": {"key": "jhansi", "C05-M4": "nagpur", "C05-M2": "itarsi", "C05-M1": "delhi"},
    # Which railway zone and headquarters pair is correctly matched.
    "zones": {"key": "east_central_hajipur", "C05-M8": "north_eastern_maligaon", "C05-M9": "west_central_bhopal", "C05-M10": "south_east_central_bhubaneswar"},
    # Which statement about India's railways is correct.
    "railways": {"key": "first_train_thane", "C05-M5": "broad_gauge_1m", "C05-M6": "konkan_east_coast", "C05-M7": "eastern_dadri_jnpt"},
    # Which pair of a route and its ends (or builder) is correctly matched.
    "routes": {"key": "konkan_roha_thokur", "C05-M7": "western_ludhiana_sonnagar", "C05-M1": "ns_silchar_porbandar", "C05-M3": "gq_built_by_bro"},
    # Which statement about the dedicated freight corridors is correct.
    "dfc": {"key": "eastern_ludhiana_sonnagar", "C05-M7": "western_kolkata_mumbai", "C05-M5": "dfc_metre_gauge", "C05-M2": "dfc_expressways"},
}
MODELS = mixed_models("C05", TABLE, 10)
