"""C06 fringe and suburbs: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # What is the rural-urban fringe?
    "q1": {"key": "zone_where_rural", "C06-M1": "line_map_where", "C06-M2": "busiest_part_centre", "C06-M3": "town_grew_far"},
    # The outward spread of a city over the land around it is called
    "q2": {"key": "urban_sprawl_3", "C06-M4": "return_villages_3", "C06-M1": "city_limit_3", "C06-M3": "separate_city_3"},
    # Kalyan and Virar are called suburbs of Mumbai because
    "q3": {"key": "developed_result_mumbai", "C06-M3": "grew_up_no", "C06-M2": "wholly_rural_places", "C06-M4": "streets_tall_towers"},
    # Which sight is most typical of the rural-urban fringe?
    "q4": {"key": "block_flats_beside", "C06-M2": "only_fields_forest", "C06-M4": "only_office_towers", "C06-M1": "wall_city_inside"},
    # What usually happens to farmland in the fringe as a city grows?
    "q5": {"key": "turned_into_housing", "C06-M4": "left_alone_cities", "C06-M2": "stays_rural_all", "C06-M3": "untouched_suburbs_need"},
    # In the fringe, how do services in villages far from the main city usually compare with those in town
    "q6": {"key": "generally_poorer_3", "C06-M2": "same_all_urban", "C06-M3": "better_suburbs_have", "C06-M1": "change_exactly_city"},
}
MODELS = mixed_models("C06", TABLE, 4)
