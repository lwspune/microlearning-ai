"""C03 Prime Minister and Council of Ministers: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Whom a no-confidence vote in the Lok Sabha brings down (Article 75(3)).
    "noconf": {"key": "whole_council", "C03-M6": "ls_ministers_only", "C03-M2": "needs_rs_too", "C03-M4": "president_dismisses"},
    # How the President chooses the Prime Minister (Article 75(1) and convention).
    "appoint": {"key": "likely_confidence", "C03-M1": "ls_elects", "C03-M3": "largest_party", "C03-M4": "president_free"},
    # A Prime Minister from the Rajya Sabha.
    "rs_pm": {"key": "ls_alone", "C03-M2": "both_houses", "C03-M5": "must_join_ls", "C03-M6": "pm_to_rs"},
    # A non-member appointed Prime Minister (Article 75(5)).
    "non_member": {"key": "either_house_six", "C03-M4": "president_wishes", "C03-M5": "ls_seat_six", "C03-M7": "void_appointment"},
    # The limit on the Council's size (Article 75(1A), 91st Amendment).
    "size": {"key": "all_15_ls", "C03-M2": "all_15_both", "C03-M8": "no_limit", "C03-M9": "cabinet_15_ls"},
    # The PM as the link between the President and the Council (Article 78).
    "link": {"key": "pm_informs", "C03-M5": "minister_in_ls", "C03-M9": "mos_outside", "C03-M10": "own_address"},
}
MODELS = mixed_models("C03", TABLE, 10)
