"""C02 physical factors: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which of these is a physical factor affecting the distribution of population?
    "q1": {"key": "relief_answer_3", "C02-M3": "transport_answer_3", "C02-M1": "urbanisation_answer_3", "C02-M2": "mining_answer_3"},
    # Why do many people live on the slopes of volcanoes in Java?
    "q2": {"key": "weathered_ash_lava", "C02-M4": "volcanoes_there_can", "C02-M1": "every_flat_part", "C02-M3": "government_pays_people"},
    # The Congo basin gets heavy rain and heat all through the year. Its population is sparse mainly becau
    "q3": {"key": "climate_unhealthy_forest", "C02-M2": "needs_still_more", "C02-M5": "desert_except_few", "C02-M1": "high_mountain_where"},
    # Al-Ahsa in Saudi Arabia and Phalodi in the Thar are both settlements that grew
    "q4": {"key": "round_oasis_desert", "C02-M1": "mountain_pass_between", "C02-M2": "rainforest_rain_all", "C02-M4": "slopes_old_volcano"},
    # Which pair of places would you expect to be thinly peopled because of climate?
    "q5": {"key": "greenland_sahara_3", "C02-M2": "mediterranean_coast_java", "C02-M4": "ganga_plain_yangtze", "C02-M5": "nile_valley_coastal"},
    # Leh lies high in the Himalayas, yet it is a fair-sized town. What does this show?
    "q6": {"key": "mountains_can_hold", "C02-M1": "high_mountains_crowded", "C02-M2": "colder_place_more", "C02-M3": "relief_has_no"},
}
MODELS = mixed_models("C02", TABLE, 5)
