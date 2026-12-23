"""C04 Parts, schedules and key articles: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which Schedule-subject pair is NOT correctly matched (the false pair is Fifth: the four north-eastern States).
    "sched_not": {"key": "fifth_ne", "C04-M2": "tenth_defection", "C04-M5": "twelfth_towns", "C04-M6": "first_states"},
    # Which statement about languages in the Constitution is correct.
    "language": {"key": "art343_official", "C04-M4": "national_language", "C04-M7": "langs_22_1950", "C04-M10": "eighth_official"},
    # Which Part is correctly matched with its subject.
    "part_match": {"key": "part2_citizenship", "C04-M1": "part3_dpsp", "C04-M5": "part9_towns", "C04-M8": "part18_amend"},
    # Which statement about the Schedules is correct.
    "sched_stmt": {"key": "eight_in_1950", "C04-M2": "ninth_defection", "C04-M5": "eleventh_towns", "C04-M7": "twelve_in_1950"},
    # Which article is correctly matched with what it provides.
    "art_match": {"key": "art17_untouch", "C04-M4": "art343_national", "C04-M8": "art368_emergency", "C04-M9": "art1_federation"},
    # Which statement is correct (Seventh Schedule, Parts III/IV, Article 1, Sixth Schedule).
    "mixed": {"key": "seventh_lists", "C04-M1": "parts_swapped", "C04-M3": "sixth_odisha", "C04-M9": "federation_stmt"},
}
MODELS = mixed_models("C04", TABLE, 10)
