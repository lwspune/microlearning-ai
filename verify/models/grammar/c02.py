"""C02 Verbs and Tenses: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which is correct: the police ... the accused last night (a finished past time, negative).
    "arrest": {"key": "did_not_arrest", "C02-M1": "have_not_arrested", "C02-M2": "had_not_arrested", "C02-M8": "did_not_arrested"},
    # Which is correct: When I ..., I will call you (a time clause about the future).
    "when": {"key": "when_arrive", "C02-M3": "when_will_arrive", "C02-M2": "when_had_arrived", "C02-M7": "when_arrived"},
    # I ... Meera since we were in Class 5, and we are still close friends (a stative verb, up to now).
    "know": {"key": "have_known", "C02-M4": "have_been_knowing", "C02-M6": "know_now", "C02-M2": "had_known"},
    # Arjun has been learning the guitar ... (a length of time up to now).
    "length": {"key": "for_two_years", "C02-M5": "since_two_years", "C02-M9": "from_two_years", "C02-M1": "two_years_ago"},
    # By the time the police arrived, the thieves ... (the earlier of two past actions).
    "bytime": {"key": "had_escaped", "C02-M7": "escaped_past", "C02-M1": "have_escaped", "C02-M10": "will_have_escaped"},
    # I hope the bus comes soon because ... (an action that began in the past and is still going on).
    "wait": {"key": "have_been_waiting_for", "C02-M6": "waited_for", "C02-M2": "had_been_waiting_for", "C02-M5": "have_been_waiting_since"},
}
MODELS = mixed_models("C02", TABLE, 10)
