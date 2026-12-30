"""C05 quaternary quinary: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Research, training and teaching belong to which group of activities?
    "q1": {"key": "quaternary_answer_3", "C05-M1": "quinary_answer_3", "C05-M3": "tertiary_bus_driving", "C05-M2": "secondary_not_services"},
    # What marks out quinary activities?
    "q2": {"key": "highest_level_decisions", "C05-M1": "research_teaching_new", "C05-M4": "any_work_done", "C05-M3": "carrying_selling_goods"},
    # Which of these does **not** belong with the others: research, training, hunting, teaching?
    "q3": {"key": "hunting_primary_activity", "C05-M2": "research_not_service", "C05-M1": "teaching_makes_policy", "C05-M3": "training_like_driving"},
    # A software developer writes programs for banks. Which group is this?
    "q4": {"key": "quaternary_answer_3", "C05-M3": "tertiary_like_bank", "C05-M4": "quinary_office_work", "C05-M2": "secondary_no_service"},
    # How do quaternary and quinary activities relate to the tertiary sector?
    "q5": {"key": "special_services_split", "C05-M2": "give_no_services", "C05-M3": "ordinary_services_such", "C05-M4": "offices_whatever_work"},
    # A team studies air pollution and writes a report. The chief minister uses it to order cleaner buses.
    "q6": {"key": "team_quaternary_chief", "C05-M1": "team_quinary_chief", "C05-M4": "both_quinary_both", "C05-M3": "both_tertiary_like"},
}
MODELS = mixed_models("C05", TABLE, 4)
