"""C04 links with other subjects: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Climatology is most closely linked with which subject?
    "q1": {"key": "meteorology_answer_3", "C04-M1": "pedology_answer_3", "C04-M2": "sociology_answer_3", "C04-M3": "none_uses_numbers"},
    # Why is human geography called multidisciplinary?
    "q2": {"key": "draws_economics_history", "C04-M2": "draws_geology_pedology", "C04-M4": "copies_other_subjects", "C04-M3": "uses_words_only"},
    # Population geography has its closest link with
    "q3": {"key": "demography_answer_3", "C04-M1": "geology_answer_3", "C04-M2": "hydrology_natural_science", "C04-M3": "no_subject_counts"},
    # Where does a geographer use mathematics?
    "q4": {"key": "map_projections_scales", "C04-M3": "nowhere_maps_drawn", "C04-M1": "pedology_study_population", "C04-M4": "only_copying_mathematics"},
    # Economics and geography both study trade. What does geography add?
    "q5": {"key": "where_trade_takes", "C04-M4": "nothing_repeats_what", "C04-M2": "rocks_weather_no", "C04-M3": "study_trade_without"},
    # Which pair is correct?
    "q6": {"key": "geology_geomorphology_3", "C04-M1": "pedology_climatology_3", "C04-M2": "history_geography_soils", "C04-M3": "statistics_not_used"},
}
MODELS = mixed_models("C04", TABLE, 4)
