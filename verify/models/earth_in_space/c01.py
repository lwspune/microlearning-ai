"""C01 The Solar System: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The correct statement about the terrestrial planets, Mercury, Venus, Earth and Mars.
    "terrestrial": {"key": "between_sun_belt", "C01-M1": "less_dense_than_giants",
                    "C01-M2": "mercury_hottest_inner", "C01-M9": "mars_shorter_year"},
    # The correctly matched planet and feature.
    "pair": {"key": "venus_hottest", "C01-M1": "jupiter_densest", "C01-M10": "neptune_tilted", "C01-M4": "pluto_farthest"},
    # The correct statement about comets, meteors, asteroids and the origin theories.
    "small": {"key": "comet_tail_away", "C01-M7": "meteorite_streak", "C01-M3": "asteroids_jupiter_saturn",
              "C01-M5": "nebular_universe"},
    # The correct statement about sunlight, the light year, the Moon and the hottest planet.
    "light": {"key": "sunlight_eight_min", "C01-M6": "light_year_time", "C01-M8": "moon_no_spin",
              "C01-M2": "mercury_hottest"},
    # The statement that is NOT correct (each wrong pick takes a true statement for the false one).
    "notcorrect": {"key": "mars_largest_rocky", "C01-M1": "earth_densest", "C01-M2": "venus_hotter",
                   "C01-M4": "pluto_dwarf"},
    # The planet that takes the longest to go round the Sun.
    "year": {"key": "neptune", "C01-M4": "pluto", "C01-M9": "jupiter", "C01-M10": "uranus"},
}
MODELS = mixed_models("C01", TABLE, 10)
