"""C03 fishing: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which is the ideal set of conditions for a fishing ground?
    "q1": {"key": "shallow_sea_meeting", "C03-M2": "shallow_sea_meeting_currents", "C03-M1": "deep_sea_meeting", "C03-M3": "shallow_sea_one"},
    # Why does plankton matter to fishing?
    "q2": {"key": "food_which_fish", "C03-M1": "grows_floor_deepest", "C03-M2": "needs_hot_air", "C03-M3": "grows_only_where"},
    # Which two currents meet near Japan and make a rich fishing ground?
    "q3": {"key": "warm_kuroshio_cold", "C03-M3": "two_warm_currents", "C03-M5": "currents_grand_bank", "C03-M2": "two_currents_warm"},
    # In which waters is the Dogger Bank?
    "q4": {"key": "north_sea_north", "C03-M5": "north_west_pacific", "C03-M1": "deepest_part_open", "C03-M2": "hot_seas_along"},
    # How does a broken coastline help fishing?
    "q5": {"key": "inlets_give_sheltered", "C03-M4": "lets_waves_reach", "C03-M1": "makes_sea_near", "C03-M3": "keeps_cold_currents"},
    # What does a tropical country need more than a cold one, to sell its fish far away?
    "q6": {"key": "refrigeration_answer_3", "C03-M2": "nothing_heat_keeps", "C03-M1": "boats_fish_only", "C03-M4": "coast_without_bays"},
}
MODELS = mixed_models("C03", TABLE, 5)
