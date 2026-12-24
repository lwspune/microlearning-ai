"""C01 Renaissance, Voyages and the New Science: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which pair of a person and a work or idea is correctly matched.
    "pairs": {"key": "leonardo_last_supper", "C01-M1": "michelangelo_mona_lisa", "C01-M9": "cortes_incas",
              "C01-M7": "copernicus_earth_centred"},
    # Which statement about Renaissance humanist culture is correct.
    "humanism": {"key": "slackened_religion", "C01-M2": "criticised_wealth", "C01-M3": "began_after_1453",
                 "C01-M5": "erasmus_left_church"},
    # Which statement about the Reformation is correct.
    "reformation": {"key": "luther_indulgences", "C01-M6": "jesuits_protestant", "C01-M4": "print_after_luther",
                    "C01-M5": "more_led_break"},
    # Which statement about the fifteenth century is correct.
    "fifteenth": {"key": "gutenberg_mainz", "C01-M3": "renaissance_began_1453", "C01-M8": "gama_rounded_cape",
                  "C01-M1": "michelangelo_last_supper"},
    # Which statement about the new astronomy is correct.
    "astronomy": {"key": "copernicus_sun_centre", "C01-M1": "galileo_first", "C01-M7": "church_taught_sun_centre",
                  "C01-M6": "church_accepted_galileo"},
    # Which statement about the voyages of exploration is correct.
    "voyages": {"key": "dias_cape", "C01-M8": "columbus_india", "C01-M9": "pizarro_aztecs",
                "C01-M10": "magellan_completed"},
}
MODELS = mixed_models("C01", TABLE, 10)
