"""C04 birth death growth: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # A town of 50,000 people had 900 live births in a year. What was its crude birth rate?
    "q1": {"key": lambda v: v['b']/v['p']*1000, "C04-M1": lambda v: v['b']/v['p']*100, "C04-M5": lambda v: v['b'], "C04-M4": lambda v: v['b']/(v['p']+v['b'])*1000},
    # A region's population rose from 4,00,000 to 4,60,000 in ten years. What was its growth rate for the 
    "q2": {"key": lambda v: (v['b']-v['a'])/v['a']*100, "C04-M4": lambda v: (v['b']-v['a'])/v['b']*100, "C04-M1": lambda v: (v['b']-v['a'])/v['a']*1000, "C04-M5": lambda v: v['b']/v['a']*100},
    # In a country the birth rate has stayed at 40 for years, but the death rate has fallen from 38 to 20.
    "q3": {"key": "grows_faster_than", "C04-M3": "stays_level_births", "C04-M5": "falls_because_fewer", "C04-M1": "grows_exactly_20"},
    # Which set lists all the components of population change?
    "q4": {"key": "births_deaths_migration", "C04-M2": "births_deaths_only", "C04-M3": "birth_rate_only", "C04-M5": "births_marriages_literacy"},
    # In 2017 Greece had a crude birth rate of 8.2 and a crude death rate of 11.6. Leaving migration aside
    "q5": {"key": "shrinking_3_4", "C04-M5": "growing_8_2", "C04-M1": "shrinking_3_4_every", "C04-M3": "steady_birth_rate"},
    # Last year a town had 500 births and 500 deaths, yet its population rose by 1,200. What explains the 
    "q6": {"key": "more_people_moved", "C04-M2": "nothing_can_births", "C04-M3": "birth_rate_must", "C04-M4": "growth_rate_used"},
}
MODELS = mixed_models("C04", TABLE, 5)
