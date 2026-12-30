"""C05 urban land use: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # A lake is used for boating and swimming. What is its land use?
    "q1": {"key": "recreational_answer_3", "C05-M1": "water_answer_3", "C05-M3": "institutional_answer_3", "C05-M4": "none_water_has"},
    # Which of these can be read directly from a satellite picture?
    "q2": {"key": "area_covered_forest", "C05-M2": "building_used_bank", "C05-M3": "hall_used_examinations", "C05-M1": "field_used_cricket"},
    # What is the CBD of a city?
    "q3": {"key": "core_area_where", "C05-M3": "outer_area_where", "C05-M4": "only_area_where", "C05-M1": "part_city_covered"},
    # A street has flats, shops, a school and a clinic side by side. This is an example of
    "q4": {"key": "mixed_land_use", "C05-M4": "residential_use_only", "C05-M3": "industrial_land_use", "C05-M1": "mixed_land_cover"},
    # Between 2007 and 2017 the maps of Ichalkaranji show scrub wasteland changing into
    "q5": {"key": "industrial_areas_3", "C05-M3": "parks_gardens_3", "C05-M1": "use_forest_3", "C05-M4": "no_use_any"},
    # Universities, insurance offices and cantonments are placed under which urban land use?
    "q6": {"key": "institutional_answer_3", "C05-M3": "residential_answer_3", "C05-M4": "mixed_all_city", "C05-M1": "built_up_3"},
}
MODELS = mixed_models("C05", TABLE, 4)
