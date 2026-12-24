"""C05 Articles, Determiners and Quantifiers: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which phrase uses its article correctly (a or an by sound; no a/an before an uncountable noun).
    "a_an": {"key": "a_one_day", "C05-M1": "a_honest", "C05-M2": "an_huge", "C05-M3": "a_good_advice"},
    # Spot the error: (a) After the breakfast, (b) Ravi read the Hindu (c) to a European guest.
    "meal": {"key": "part_a", "C05-M4": "part_b", "C05-M1": "part_c", "C05-M5": "no_error"},
    # Ravi is shy and has ___ friends; he is almost always alone.
    "few": {"key": "few_q", "C05-M6": "a_few_q", "C05-M7": "much_q", "C05-M8": "any_q"},
    # Which sentence is correct (a number of / the number of, less with a count, every of).
    "number": {"key": "a_number_were", "C05-M10": "the_number_were", "C05-M7": "less_number", "C05-M9": "every_of"},
    # The clerk at the station gave us ___ information about the trains.
    "info": {"key": "some_q", "C05-M3": "an_q", "C05-M7": "many_q", "C05-M8": "any_q"},
    # Which sentence is correct (the before a river; no article before a game; a or an by sound).
    "the": {"key": "the_ganga", "C05-M4": "no_the_himalayas", "C05-M5": "the_chess", "C05-M1": "a_mla"},
}
MODELS = mixed_models("C05", TABLE, 10)
