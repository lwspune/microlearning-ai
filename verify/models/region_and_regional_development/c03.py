"""C03 development indicators: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # A region earns ₹400 crore in a year and has 5,00,000 people. What is its per capita income?
    "q1": {"key": lambda v: v['y']/v['p'], "C03-M1": lambda v: v['y'], "C03-M2": lambda v: v['y']/v['p']*5, "C03-M3": lambda v: v['y']/v['p']/10},
    # Why is per capita income alone not a true sign of development?
    "q2": {"key": "hides_how_income", "C03-M1": "ignores_total_income", "C03-M5": "rises_poverty_so", "C03-M4": "counts_farming_which"},
    # Region X: 14% below the poverty line and 45% in towns. Region Y: 48% and 16%. Which seems more devel
    "q3": {"key": "x_answer_3", "C03-M5": "y_poverty_figure", "C03-M4": "y_more_people", "C03-M3": "x_town_figure"},
    # What does the Human Development Index combine?
    "q4": {"key": "income_education_length", "C03-M3": "income_alone_every", "C03-M1": "total_income_total", "C03-M4": "farm_output_number"},
    # Region M gets 1% of its income from primary work and 65% from services; region N gets 14% and 56%. W
    "q5": {"key": "m_answer_3", "C03-M4": "n_depends_more", "C03-M1": "whichever_has_larger", "C03-M5": "n_lower_hdi"},
    # Region P's income stays the same while its population doubles. What happens to its per capita income
    "q6": {"key": "halved_answer_3", "C03-M1": "stays_same_total", "C03-M2": "stays_same_each", "C03-M4": "doubles_there_more"},
}
MODELS = mixed_models("C03", TABLE, 5)
