"""C04 Errors with Articles and Pronouns: answer models from a table keyed by params["q"] (named answers: the part chosen)."""
from ._mix import mixed_models

TABLE = {
    # (a) After breakfast, the cadets (b) waited for a MLA (c) on the bank of the Godavari.
    "mla": {"key": "part_b", "C04-M3": "part_a", "C04-M4": "part_c", "C04-M1": "no_error"},
    # (a) Anjali hopes to become pilot (b) like her elder brother, (c) who has already flown a great many missions.
    "pilot": {"key": "part_a", "C04-M8": "part_b", "C04-M10": "part_c", "C04-M2": "no_error"},
    # (a) Though the twins are older, Meera and I practise harder than they do, (b) so for an hour each evening (c) the coach trains only Meera and I.
    "coach": {"key": "part_c", "C04-M6": "part_a", "C04-M1": "part_b", "C04-M5": "no_error"},
    # (a) The cadet who we thought was lost (b) reached the camp after dinner (c) with much of the team's luggage.
    "lost": {"key": "no_error", "C04-M7": "part_a", "C04-M3": "part_b", "C04-M10": "part_c"},
    # (a) Ravi and myself (b) have been chosen by an NCC officer (c) to lead the parade on Republic Day.
    "parade": {"key": "part_a", "C04-M1": "part_b", "C04-M4": "part_c", "C04-M9": "no_error"},
    # (a) Priya says her brother's hostel (b) does not have much rooms, (c) so a few of the boys go to bed in the dining hall.
    "rooms": {"key": "part_b", "C04-M8": "part_a", "C04-M3": "part_c", "C04-M10": "no_error"},
}
MODELS = mixed_models("C04", TABLE, 10)
