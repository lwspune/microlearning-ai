"""C02 sex ratio literacy: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # A district has 5,00,000 males and 4,60,000 females. What is its sex ratio?
    "q1": {"key": lambda v: v['f']/v['m']*1000, "C02-M1": lambda v: v['m']/v['f']*1000, "C02-M2": lambda v: v['f']/(v['m']+v['f'])*1000, "C02-M5": lambda v: (v['m']-v['f'])/1000},
    # Kerala's sex ratio in Census 2011 was 1,084. This means that Kerala had
    "q2": {"key": "more_females_than", "C02-M1": "more_males_than", "C02-M2": "n_1_084_females", "C02-M5": "high_income_every"},
    # For India's literacy rate, which of these people is counted as literate?
    "q3": {"key": "woman_40_who", "C02-M3": "man_40_who", "C02-M4": "child_5_who", "C02-M5": "man_40_good"},
    # Why is literacy treated as an indicator of social and economic development?
    "q4": {"key": "reflects_schools_living", "C02-M5": "same_income_each", "C02-M2": "tells_how_many", "C02-M4": "counts_children_below"},
    # The 2016 graph gives adult literacy as 80% for men and 63% for women in Southern Asia, and 100% for 
    "q5": {"key": "gap_between_men", "C02-M1": "more_women_than", "C02-M5": "schools_women_s", "C02-M4": "children_under_seven"},
    # In India the lower age limit for working out the literacy rate is
    "q6": {"key": "seven_years_3", "C02-M4": "no_limit_every", "C02-M3": "age_first_signature", "C02-M5": "age_first_job"},
}
MODELS = mixed_models("C02", TABLE, 5)
