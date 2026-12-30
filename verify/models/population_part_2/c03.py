"""C03 demographic dividend: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # The demographic dividend is
    "q1": {"key": "growth_economy_when", "C03-M1": "growth_population_when", "C03-M4": "money_paid_each", "C03-M3": "pension_money_paid"},
    # Which change starts a demographic dividend?
    "q2": {"key": "fall_birth_rate", "C03-M1": "rise_birth_rate", "C03-M3": "rise_number_old", "C03-M4": "rise_dependency_ratio"},
    # In a town, 6,000 people are of working age and 4,000 are dependants. How many workers are there for 
    "q3": {"key": lambda v: v['w']/v['d'], "C03-M4": lambda v: v['d']/v['w'], "C03-M3": lambda v: (v['w']+v['d'])/v['d'], "C03-M1": lambda v: v['w']/(v['w']+v['d'])},
    # Two countries both have 64% of their people of working age. One gains a dividend and the other has m
    "q4": {"key": "policies_education_health", "C03-M2": "none_dividend_always", "C03-M1": "one_had_more", "C03-M5": "one_will_have"},
    # Why is India's working-age share projected to fall after 2030 or so?
    "q5": {"key": "many_today_s", "C03-M5": "cannot_fall_dividend", "C03-M3": "old_people_will", "C03-M1": "births_will_rise"},
    # Many developed countries are raising the age of retirement. What is the main reason?
    "q6": {"key": "elderly_many_pensions", "C03-M1": "children_many_schools", "C03-M4": "each_worker_has", "C03-M2": "workers_there_give"},
}
MODELS = mixed_models("C03", TABLE, 5)
