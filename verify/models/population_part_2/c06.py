"""C06 impact of migration: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Men of working age leave a region in large numbers. What happens to its sex ratio?
    "q1": {"key": "rises_answer_3", "C06-M1": "falls_answer_3", "C06-M3": "cannot_change_all", "C06-M4": "becomes_equal_city"},
    # Which is a likely effect of migration on a recipient city?
    "q2": {"key": "housing_falls_short", "C06-M4": "houses_schools_lie", "C06-M2": "only_children_old", "C06-M1": "women_soon_far"},
    # After heavy out-migration, which groups form a larger share of a donor region's people?
    "q3": {"key": "children_elderly_3", "C06-M2": "men_women_20", "C06-M4": "new_arrivals_looking", "C06-M1": "males_women_leave"},
    # Mumbai had a sex ratio of 832 in Census 2011. What best explains so low a figure?
    "q4": {"key": "many_men_came", "C06-M1": "many_women_came", "C06-M4": "many_men_left", "C06-M2": "people_mostly_children"},
    # Which of these is a gain that migration brings to a recipient region?
    "q5": {"key": "new_ideas_research", "C06-M3": "none_migration_only", "C06-M4": "less_use_water", "C06-M2": "smaller_share_people"},
    # Town M's population falls, its schools lie half empty, and its elderly are many. Town N's rents soar
    "q6": {"key": "m_donor_region", "C06-M4": "m_recipient_region", "C06-M3": "n_gains_nothing", "C06-M2": "m_s_workers"},
}
MODELS = mixed_models("C06", TABLE, 4)
