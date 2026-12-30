"""C01 hunting gathering: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which of these is **not** a primary activity?
    "q1": {"key": "making_motor_cars", "C01-M3": "hunting_wild_animals", "C01-M5": "gathering_honey_thick", "C01-M4": "fishing_crowded_sea"},
    # Cotton is picked, spun into yarn, woven into cloth and sold. Which step is primary?
    "q2": {"key": "picking_cotton_3", "C01-M1": "spinning_yarn_3", "C01-M2": "selling_cloth_3", "C01-M3": "none_no_one"},
    # Why is commercial hunting banned?
    "q3": {"key": "drives_species_extinction", "C01-M3": "no_people_anywhere", "C01-M4": "harms_one_species", "C01-M1": "secondary_activity_uses"},
    # Which people still hunt for a living in the Kalahari desert?
    "q4": {"key": "bushmen_answer_3", "C01-M3": "no_one_all", "C01-M5": "pygmies_dense_forest", "C01-M1": "makers_canned_meat"},
    # Why is gathering not done on a large scale in equatorial forests?
    "q5": {"key": "humid_air_insects", "C01-M5": "thick_forest_gives", "C01-M4": "taking_one_product", "C01-M2": "gathering_service_so"},
    # If all the deer in a forest are hunted out, what is likely to happen to the tigers there?
    "q6": {"key": "go_short_food", "C01-M4": "nothing_only_deer", "C01-M3": "safe_hunting_has", "C01-M5": "thrive_forest_thick"},
}
MODELS = mixed_models("C01", TABLE, 5)
