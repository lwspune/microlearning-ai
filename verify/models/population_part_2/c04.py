"""C04 occupational structure: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # In which sector was the largest share of India's workers in 2011?
    "q1": {"key": "primary_about_49", "C04-M3": "secondary_about_49", "C04-M2": "tertiary_about_72", "C04-M1": "primary_about_72"},
    # Why is the percentage of people in agriculture low in developed countries?
    "q2": {"key": "machines_do_much", "C04-M2": "those_countries_grow", "C04-M1": "economies_early_stage", "C04-M3": "farm_work_there"},
    # Which list has one primary, one secondary and one tertiary occupation, in that order?
    "q3": {"key": "fishing_cloth_making", "C04-M3": "banking_fishing_cloth", "C04-M4": "village_work_city", "C04-M1": "farming_mining_lumbering"},
    # Between 1951 and 2011 the tertiary share of India's workers rose from about 17% to about 27%. This s
    "q4": {"key": "developing_more_services", "C04-M1": "slipping_back_less", "C04-M2": "no_longer_growing", "C04-M3": "moving_workers_into"},
    # In general, an area is called urban when most of its working people are in
    "q5": {"key": "non_primary_work", "C04-M3": "primary_work_such", "C04-M4": "any_work_once", "C04-M1": "large_farms_which"},
    # Country P has 70% of its workers in primary work and country Q has 5%. Which is the best conclusion?
    "q6": {"key": "q_probably_more", "C04-M1": "p_probably_more", "C04-M2": "q_must_short", "C04-M4": "p_must_have"},
}
MODELS = mixed_models("C04", TABLE, 4)
