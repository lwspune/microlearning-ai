"""C02 Collocations: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Scores of villagers are ___ a sit-in protest against ... (verb + noun)
    "protest": {"key": "staging", "C02-M1": "doing", "C02-M2": "performing", "C02-M4": "giving"},
    # Doctors advise people to stay out of ___ sunshine ... (adjective + noun)
    "sunshine": {"key": "strong", "C02-M3": "big", "C02-M4": "fast", "C02-M6": "heavy"},
    # ... the nation ___ tribute to the soldiers ... (verb + noun)
    "tribute": {"key": "paid", "C02-M2": "performed", "C02-M4": "gave", "C02-M6": "showed"},
    # Our neighbour ___ us a big favour ... (make or do)
    "favour": {"key": "did", "C02-M1": "made", "C02-M2": "gave", "C02-M6": "paid"},
    # The smuggler has ___ his full sentence and walks free today. (whose verb)
    "sentence": {"key": "served", "C02-M2": "fulfilled", "C02-M4": "cut", "C02-M5": "pronounced"},
    # ... every cadet ___ an oath to serve the nation. (whose verb)
    "oath": {"key": "took", "C02-M1": "did", "C02-M2": "spoke", "C02-M5": "administered"},
}
MODELS = mixed_models("C02", TABLE, 6)
