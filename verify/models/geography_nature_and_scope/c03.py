"""C03 skills of a geographer: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which comes first in a geographer's study?
    "q1": {"key": "observing_collecting_data", "C03-M2": "writing_conclusion_3", "C03-M3": "drawing_graph_3", "C03-M1": "learning_names_heart"},
    # Which of these is a way of **showing** data?
    "q2": {"key": "bar_graph_3", "C03-M3": "field_survey_3", "C03-M4": "satellite_image_place", "C03-M1": "list_names_learn"},
    # Why do geographers still walk over an area that satellites have photographed?
    "q3": {"key": "check_details_image", "C03-M4": "need_not_images", "C03-M3": "draw_graphs_out", "C03-M1": "memorise_names_villages"},
    # The graph shows monthly rain in a town. When is the rainy season?
    "q4": {"key": "june_september_3", "C03-M2": "cannot_told_until", "C03-M3": "january_april_where", "C03-M1": "must_learnt_heart"},
    # Which skill finds out whether literacy and income rise together in twenty districts?
    "q5": {"key": "analysis_statistics_3", "C03-M3": "collection_photographs_3", "C03-M2": "conclusion_made_before", "C03-M1": "naming_all_twenty"},
    # Why is geography called a scientific subject?
    "q6": {"key": "findings_rest_data", "C03-M1": "has_long_list", "C03-M2": "answers_decided_before", "C03-M4": "uses_only_satellites"},
}
MODELS = mixed_models("C03", TABLE, 4)
