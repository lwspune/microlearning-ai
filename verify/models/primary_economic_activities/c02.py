"""C02 lumbering: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Commercial lumbering is mainly carried on in
    "q1": {"key": "temperate_coniferous_forests", "C02-M1": "dense_equatorial_evergreen", "C02-M3": "tropical_forests_mixed", "C02-M4": "monsoon_forests_close"},
    # Why does having one species over a wide area help lumbering?
    "q2": {"key": "many_like_trees", "C02-M3": "gives_less_choice", "C02-M2": "makes_all_wood", "C02-M1": "makes_forest_denser"},
    # Which pair is correct?
    "q3": {"key": "coniferous_forest_softwood", "C02-M2": "equatorial_forest_softwood", "C02-M3": "coniferous_forest_mixed", "C02-M4": "monsoon_forest_untouched"},
    # Assertion: Equatorial evergreen forests have hardwood trees. Reason: Lumbering is not developed comm
    "q4": {"key": "both_true_hard", "C02-M2": "assertion_false_those", "C02-M1": "reason_false_thick", "C02-M3": "reason_false_mixed"},
    # Why have monsoon forests been cut down on a large scale?
    "q5": {"key": "lie_near_farms", "C02-M4": "lie_near_people", "C02-M1": "densest_forests_so", "C02-M2": "have_only_conifers"},
    # A company finds 40 useful trees in one square kilometre of forest, scattered among 300 other kinds. 
    "q6": {"key": "equatorial_forest_3", "C02-M2": "coniferous_forest_3", "C02-M1": "thin_dry_scrub", "C02-M3": "single_species_forest"},
}
MODELS = mixed_models("C02", TABLE, 4)
