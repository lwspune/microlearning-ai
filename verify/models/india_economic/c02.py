"""C02 Minerals and Mining: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about kinds of minerals is correct.
    "kinds": {"key": "manganese_ferrous", "C02-M2": "bauxite_nonmetallic", "C02-M1": "copper_ferrous", "C02-M9": "mica_steel"},
    # Which statement about iron ore is correct.
    "iron": {"key": "magnetite_magnetic", "C02-M3": "haematite_richer", "C02-M4": "bailadila_copper", "C02-M10": "magnetite_himalaya"},
    # Which pair of a mine or field and its mineral is correctly matched.
    "sites": {"key": "khetri_copper", "C02-M4": "kudremukh_bauxite", "C02-M6": "raniganj_tertiary", "C02-M7": "neyveli_coking"},
    # Which statement about India's coal is correct.
    "coal": {"key": "gondwana_valleys", "C02-M5": "coal_dharwar", "C02-M6": "meghalaya_gondwana", "C02-M10": "coal_plains"},
    # Which statement about India's oil fields is correct.
    "oil": {"key": "mumbai_high_offshore", "C02-M8": "ankleshwar_assam", "C02-M5": "oil_crystalline", "C02-M4": "lakwa_copper"},
    # Which pair of a mineral and its main use is correctly matched.
    "uses": {"key": "limestone_cement", "C02-M1": "bauxite_steel", "C02-M2": "mica_wires", "C02-M9": "manganese_insulation"},
}
MODELS = mixed_models("C02", TABLE, 10)
