"""C04 Wars and Revolutions of the Twentieth Century: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # (1) Bloody Sunday started the 1905 Revolution; (2) the middle classes' Union of Unions demanded a Constituent Assembly.
    "russia_1905": {"key": "both_true", "C04-M2": "one_only", "C04-M1": "two_only", "C04-M3": "neither_true"},
    # Which statement about Russia in 1917 is correct.
    "russia_1917": {"key": "overthrew_kerensky", "C04-M3": "overthrew_tsar", "C04-M4": "stalin_led_october",
                    "C04-M1": "bloody_sunday_1917"},
    # Which statement about Europe after the First World War is correct.
    "after_ww1": {"key": "creditors_to_debtors", "C04-M5": "dictators_lost_support", "C04-M6": "usa_joined_league",
                  "C04-M7": "hitler_march_1922"},
    # Which statement about the end of the Second World War is correct.
    "end_ww2": {"key": "charter_san_francisco", "C04-M6": "un_from_versailles", "C04-M8": "bretton_woods_un",
                "C04-M10": "wall_built_1945"},
    # Which statement about the years after 1945 is correct.
    "after_1945": {"key": "truman_containment", "C04-M9": "nato_soviet_led", "C04-M8": "floating_rates",
                   "C04-M10": "wall_fell_after_ussr"},
    # Which pair of a leader and a programme or event is correctly matched.
    "leaders": {"key": "lenin_april_theses", "C04-M4": "stalin_nep", "C04-M7": "hitler_march_on_rome",
                "C04-M6": "roosevelt_league"},
}
MODELS = mixed_models("C04", TABLE, 10)
