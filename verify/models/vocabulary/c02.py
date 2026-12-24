"""C02 Confusable Word Pairs: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # 'The monsoon's arrival in Kerala is imminent.' What imminent means.
    "imminent": {"key": "about_to_happen", "C02-M1": "famous_respected", "C02-M5": "existing_within", "C02-M6": "dangerous"},
    # 'Every year, our science club members ___ a simple ___ for measuring rainfall.' (devise, device)
    "devise": {"key": "devise_device", "C02-M1": "device_devise", "C02-M2": "device_device", "C02-M3": "devise_devise"},
    # 'The storm will ___ the whole coast, and engineers hope to ___ repairs within a week.' (affect, effect)
    "affect": {"key": "affect_effect", "C02-M1": "effect_affect", "C02-M2": "effect_effect", "C02-M4": "affect_affect"},
    # 'Ravi paid back the principal and the interest on his loan.' What principal means.
    "principal": {"key": "sum_lent", "C02-M1": "moral_rule", "C02-M5": "princely_state", "C02-M7": "school_head"},
    # 'The climbers began their ___ from the summit before dark.' (descent)
    "descent": {"key": "descent", "C02-M1": "dissent", "C02-M3": "descend", "C02-M5": "decent"},
    # 'After lying to his friend, Arjun could not sleep: his ___ troubled him.' (conscience)
    "conscience": {"key": "conscience", "C02-M1": "consciousness", "C02-M3": "conscious", "C02-M5": "conscientious"},
}
MODELS = mixed_models("C02", TABLE, 7)
