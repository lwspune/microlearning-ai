"""C02 Errors of Agreement: answer models from a table keyed by params["q"] (named answers: the part chosen)."""
from ._mix import mixed_models

TABLE = {
    # (a) A lot of the cadets in the hostel feel (b) that the taste of the meals (c) have got worse this term.
    "meals": {"key": "part_c", "C02-M2": "part_a", "C02-M10": "part_b", "C02-M1": "no_error"},
    # (a) Kavita is one of those athletes who (b) never gives up, (c) and each of her coaches says so.
    "athletes": {"key": "part_b", "C02-M10": "part_a", "C02-M4": "part_c", "C02-M8": "no_error"},
    # (a) Neither the captain nor his players was told (b) that there were two new rules, (c) and the news was a shock to all.
    "captain": {"key": "part_a", "C02-M7": "part_b", "C02-M9": "part_c", "C02-M5": "no_error"},
    # (a) Each of the students has to bring (b) his or her own copy of the book, (c) because mathematics is taught from it daily.
    "students": {"key": "no_error", "C02-M4": "part_a", "C02-M6": "part_b", "C02-M9": "part_c"},
    # (a) One of the boys (b) who sit behind me (c) have won a scholarship.
    "boys": {"key": "part_c", "C02-M11": "part_a", "C02-M8": "part_b", "C02-M3": "no_error"},
    # (a) The minister, as well as his key advisers, (b) have approved the draft, (c) which every one of the secretaries has read.
    "minister": {"key": "part_b", "C02-M10": "part_a", "C02-M4": "part_c", "C02-M1": "no_error"},
}
MODELS = mixed_models("C02", TABLE, 11)
