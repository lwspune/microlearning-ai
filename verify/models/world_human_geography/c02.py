"""C02 Places on the World Map: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the equator is correct.
    "equator": {"key": "sumatra_borneo", "C02-M1": "java_sri_lanka", "C02-M5": "ghana_togo", "C02-M6": "saudi_egypt"},
    # Which statement about the tropics is correct.
    "tropics": {"key": "capricorn_brazil_australia", "C02-M2": "cancer_chile_south_africa",
                "C02-M3": "capricorn_colombia_kenya", "C02-M1": "cancer_nepal_bhutan"},
    # Which pair of countries the prime meridian passes through.
    "prime": {"key": "algeria_ghana", "C02-M4": "morocco_senegal", "C02-M2": "russia_fiji", "C02-M5": "kenya_somalia"},
    # Which statement about deserts is correct.
    "deserts": {"key": "kalahari_southern_africa", "C02-M8": "namib_south_america", "C02-M1": "atacama_southern_chile",
                "C02-M6": "sahara_equator"},
    # Which statement about grasslands is correct.
    "grass": {"key": "steppes_temperate", "C02-M9": "pampas_tropical", "C02-M8": "veld_australia",
              "C02-M6": "savanna_equatorial"},
    # Which capital lies farthest north (New Delhi 28.6 N, Kathmandu 27.7 N, Thimphu 27.5 N, Dhaka 23.8 N).
    "north": {"key": "new_delhi", "C02-M1": "kathmandu", "C02-M10": "thimphu", "C02-M7": "dhaka"},
}
MODELS = mixed_models("C02", TABLE, 10)
