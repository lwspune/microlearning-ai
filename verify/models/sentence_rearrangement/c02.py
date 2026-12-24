"""C02 Ordering the Parts of a Sentence: answer models from a table keyed by params["q"] (named answers: the order of
the parts, e.g. "qpsr" for Q P S R)."""
from ._mix import mixed_models

TABLE = {
    # "After weeks of delay, the engineers" + P the old pump / Q finally repaired / R to the whole village /
    # S that supplies water. Verb after the subject, object after the verb, the that-part after the pump.
    "pump": {"key": "qpsr", "C02-M3": "psrq", "C02-M1": "srqp", "C02-M8": "pqrs"},
    # "The report said that" + P has risen sharply, while / Q the prices of pulses / R the price of onions /
    # S have hardly changed. Singular has with the price, plural have with the prices; while needs a second clause.
    "prices": {"key": "rpqs", "C02-M6": "qprs", "C02-M5": "qsrp", "C02-M8": "pqrs"},
    # NDA 2024 Sep: P the conflicts and disputes in their mind / Q music not only relieves the burden /
    # R on children and the young / S but also alleviates. not only before but also; on children after the burden.
    "music": {"key": "qrsp", "C02-M4": "qsrp", "C02-M2": "spqr", "C02-M5": "qprs"},
    # NDA 2026 Sep: "The movie" + P it was hardly possible / Q were so humorous that / R to keep a straight face /
    # S had many scenes which. which + were (scenes); so ... that, then the result.
    "movie": {"key": "sqpr", "C02-M7": "sprq", "C02-M5": "srqp", "C02-M6": "qprs"},
    # "Before the camp, every cadet" + P must either / Q from a doctor / R pass a fitness test or /
    # S bring a certificate. either ... or; from a doctor after the certificate.
    "cadet": {"key": "prsq", "C02-M4": "qprs", "C02-M8": "pqrs", "C02-M2": "rspq"},
    # "The villagers" + P a reward to anyone / Q have offered / R who finds / S their missing calf.
    # Verb, object, then who finds after anyone (singular), then the object of finds.
    "calf": {"key": "qprs", "C02-M1": "rsqp", "C02-M3": "prsq", "C02-M5": "qpsr"},
}
MODELS = mixed_models("C02", TABLE, 8)
