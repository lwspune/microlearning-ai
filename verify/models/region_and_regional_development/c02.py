"""C02 formal functional regions: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # The area that receives the signal of a TV tower is
    "q1": {"key": "functional_region_3", "C02-M1": "formal_region_3", "C02-M3": "region_whose_edge", "C02-M2": "region_ends_district"},
    # Why is the Pune Metropolitan Region called a functional region?
    "q2": {"key": "city_villages_linked", "C02-M1": "land_soil_crops", "C02-M2": "ends_exactly_where", "C02-M4": "villages_belong_no"},
    # Which of these is a formal region?
    "q3": {"key": "rice_producing_area", "C02-M1": "area_where_pizza", "C02-M4": "villages_send_milk", "C02-M2": "part_district_reached"},
    # A milk centre collects from villages in two districts. What does this show?
    "q4": {"key": "functional_region_can", "C02-M2": "centre_must_shifted", "C02-M4": "those_villages_have", "C02-M1": "two_districts_now"},
    # A bus company adds twenty new villages to its routes. What happens to its functional region?
    "q5": {"key": "grows_answer_3", "C02-M3": "nothing_edge_region", "C02-M1": "turns_into_formal", "C02-M2": "stops_taluka_border"},
    # A village can be in Haveli taluka, in a TV signal area and in a dairy's area. Is this possible?
    "q6": {"key": "yes_place_can", "C02-M4": "no_place_can", "C02-M2": "only_if_all", "C02-M1": "yes_all_three"},
}
MODELS = mixed_models("C02", TABLE, 4)
