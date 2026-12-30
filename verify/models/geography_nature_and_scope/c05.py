"""C05 trends and careers: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which tool gives the latitude and longitude of the place where you stand?
    "q1": {"key": "gps_answer_3", "C05-M1": "gis_answer_3", "C05-M4": "model_always_right", "C05-M3": "none_since_computers"},
    # What does a GIS do?
    "q2": {"key": "stores_compares_layers", "C05-M1": "sends_signals_space", "C05-M3": "removes_need_anyone", "C05-M4": "shows_exactly_what"},
    # Which career uses cartography and GIS most directly?
    "q3": {"key": "map_maker_3", "C05-M2": "teacher_there_no", "C05-M1": "satellite_used_find", "C05-M3": "none_computers_draw"},
    # A model forecasts that a city will double in thirty years. How should planners treat this?
    "q4": {"key": "likely_result_depends", "C05-M4": "fact_cannot_turn", "C05-M3": "useless_since_computer", "C05-M2": "matter_geography_teachers"},
    # Officials must find homes that lie on low land, near a river and far from a road. What is the best t
    "q5": {"key": "gis_laying_three", "C05-M1": "gps_finding_own", "C05-M3": "none_computer_cannot", "C05-M4": "model_knows_next"},
    # Besides teaching, where can a student of geography work?
    "q6": {"key": "town_planning_census", "C05-M2": "nowhere_else_geography", "C05-M3": "nowhere_else_machines", "C05-M1": "making_gps_satellites"},
}
MODELS = mixed_models("C05", TABLE, 4)
