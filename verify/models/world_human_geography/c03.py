"""C03 Population, Cities and Migration: answer models from a table keyed by params["q"].

"agri_density": inputs area, net (net cultivable area), pop, agri (agricultural population), in persons and sq km.
The key is agri / net; M1 gives the arithmetic density pop / area; M2 the physiological density pop / net; M3 keeps
the agricultural population but divides by the total area. Every other item has named answers.
"""
from ._mix import mixed_models

TABLE = {
    # A district's agricultural density.
    "agri_density": {
        "key": lambda v: v["agri"] / v["net"],
        "C03-M1": lambda v: v["pop"] / v["area"],
        "C03-M2": lambda v: v["pop"] / v["net"],
        "C03-M3": lambda v: v["agri"] / v["area"],
    },
    # Which statement about population composition is correct.
    "composition": {"key": "literate_seven", "C03-M7": "males_per_females", "C03-M3": "share_of_people", "C03-M8": "wide_base_old"},
    # Which statement about population change is correct.
    "change": {"key": "falls_despite_births", "C03-M4": "fastest_stage_one", "C03-M6": "jobs_push", "C03-M5": "rates_rise"},
    # What Japan's narrow-based pyramid shows.
    "japan": {"key": "low_rates_shrinking", "C03-M5": "first_stage", "C03-M8": "mostly_children", "C03-M4": "low_death_fast"},
    # Which statement about settlements is correct.
    "settlements": {"key": "site", "C03-M9": "plains_dispersed", "C03-M10": "conurbation_one_city", "C03-M6": "city_emigrants"},
    # Which statement about cities is correct.
    "cities": {"key": "new_york_first", "C03-M10": "megacity_million", "C03-M3": "built_up_land", "C03-M9": "town_farming"},
}
MODELS = mixed_models("C03", TABLE, 10)
