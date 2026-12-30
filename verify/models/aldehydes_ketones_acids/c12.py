"""C12 Named reactions of aldehydes and acids: answer models from a table keyed by params["q"]: named answers, or numbers from the inputs."""
from ._mix import mixed_models

TABLE = {
    "schmidt": {"key": "methylamine", "C12-M1": "ethylamine", "C12-M2": "acetamide", "C12-M3": "nitrile"},
    "benzoin": {"key": "benzoin", "C12-M4": "cannizzaro", "C12-M5": "cinnamic", "C12-M6": "benzoic"},
    "tischenko": {"key": "ethyl_ethanoate", "C12-M7": "aldol", "C12-M8": "acid", "C12-M9": "ether"},
    "perkin": {"key": "anhydride", "C12-M10": "cyanide", "C12-M11": "propanone", "C12-M12": "ester"},
    "hunsdiecker": {"key": "bromoethane", "C12-M13": "bromopropane", "C12-M14": "butane", "C12-M15": "alpha_bromo"},
    "kolbe": {"key": lambda v: 2 * (v["n"] - 1), "C12-M16": lambda v: 2 * v["n"], "C12-M17": lambda v: v["n"] - 1, "C12-M18": lambda v: v["n"]},
    "frankland": {"key": "butane", "C12-M19": "ethane", "C12-M20": "ethene", "C12-M21": "propane"},
}
MODELS = mixed_models("C12", TABLE, 21)
