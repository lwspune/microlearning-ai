"""C02 nature of geography: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # The view that man dominates nature and can choose is called
    "q1": {"key": "possibilism_answer_3", "C02-M1": "determinism_answer_3", "C02-M3": "static_view_3", "C02-M4": "strabo_s_ges"},
    # Who wrote Geographica, a work of 17 volumes?
    "q2": {"key": "strabo_answer_3", "C02-M4": "hecataeus_answer_3", "C02-M3": "no_one_earth", "C02-M2": "list_places_without"},
    # Why is geography called dynamic?
    "q3": {"key": "what_studies_changes", "C02-M3": "facts_fixed_long", "C02-M2": "lists_more_place", "C02-M1": "holds_nature_decides"},
    # Why is geography called dualistic?
    "q4": {"key": "has_pairs_opposite", "C02-M4": "founded_two_greek", "C02-M3": "studies_two_places", "C02-M2": "gives_each_place"},
    # Which is a question of cause and effect?
    "q5": {"key": "why_rice_grown", "C02-M2": "what_name_this", "C02-M3": "which_fact_about", "C02-M4": "which_book_did"},
    # People in a cold land heat glasshouses and grow tomatoes all winter. Which view does this support?
    "q6": {"key": "possibilism_people_overcame", "C02-M1": "determinism_people_overcame", "C02-M3": "neither_climates_never", "C02-M2": "neither_geography_only"},
}
MODELS = mixed_models("C02", TABLE, 4)
