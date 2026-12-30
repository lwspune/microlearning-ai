"""C05 migration: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which of these is a pull factor?
    "q1": {"key": "better_jobs_city", "C05-M1": "drought_village_3", "C05-M5": "war_home_country", "C05-M6": "falling_wages_donor"},
    # Workers move to the sugar cane fields for the harvest and go back when it is over, every year. This 
    "q2": {"key": "seasonal_migration_3", "C05-M4": "permanent_migration_3", "C05-M3": "not_migration_only", "C05-M2": "external_migration_3"},
    # A family moves from Guwahati in Assam to Kochi in Kerala for work. This is
    "q3": {"key": "internal_migration_within", "C05-M2": "external_migration_distance", "C05-M3": "not_migration_still", "C05-M5": "involuntary_migration_nobody"},
    # People flee a war and take shelter in the neighbouring country. How is this migration classified?
    "q4": {"key": "external_involuntary_political", "C05-M2": "internal_involuntary_country", "C05-M5": "external_voluntary_economic", "C05-M1": "external_war_acting"},
    # Many young people leave a dry village for a city. Which is the donor region, and why?
    "q5": {"key": "village_because_people", "C05-M6": "city_because_gives", "C05-M1": "city_because_pushes", "C05-M3": "neither_because_may"},
    # Which statement about migration is correct?
    "q6": {"key": "may_last_season", "C05-M4": "migration_only_if", "C05-M5": "always_happens_person", "C05-M3": "includes_week_s"},
}
MODELS = mixed_models("C05", TABLE, 6)
