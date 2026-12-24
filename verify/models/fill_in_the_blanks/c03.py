"""C03 Phrasal Verbs: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The final had to be ____ because the ground was flooded, so the two teams shared the trophy.
    "called_off": {"key": "called_off", "C03-M2": "put_off", "C03-M5": "turned_off", "C03-M6": "carried_on"},
    # He was eager to ____ after having resigned his position, but was advised to ____ his next move ...
    "move_on_hold_off": {"key": "move_on_hold_off", "C03-M1": "move_off_hold_off", "C03-M2": "move_on_hold_on",
                         "C03-M3": "move_off_hold_on"},
    # The sponsors withdrew at the last minute, so the plan for a new stadium fell ____, and it was never built.
    "fell_through": {"key": "fell_through", "C03-M2": "fell_behind", "C03-M4": "fell_out", "C03-M5": "fell_off"},
    # The hostel warden was rude, but the cadets **put up with** him for a whole year.
    "tolerated": {"key": "tolerated", "C03-M2": "gave_room", "C03-M4": "obeyed", "C03-M6": "complained"},
    # The doctor told my uncle to ____ the sugar in his tea, not to give it up altogether.
    "cut_down": {"key": "cut_down", "C03-M2": "cut_out", "C03-M3": "cut_up", "C03-M5": "cut_off"},
    # Our bus **broke down** halfway to Shimla, so we waited three hours for a mechanic.
    "stopped_working": {"key": "stopped_working", "C03-M1": "broke_into_pieces", "C03-M4": "crashed",
                        "C03-M5": "went_slower"},
}
MODELS = mixed_models("C03", TABLE, 6)
