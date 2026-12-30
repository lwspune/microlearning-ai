"""C09 Methanol, ethanol and the Lucas test: answer models from a table keyed by params["q"]: named answers, or numbers from the inputs."""
from physics import sig

from ._mix import mixed_models

TABLE = {
    "lucas": {"key": "hcl_zncl2", "C09-M1": "clemmensen", "C09-M2": "tollens", "C09-M3": "friedel"},
    "cloudy": {"key": "tertiary", "C09-M4": "primary", "C09-M5": "secondary", "C09-M6": "branched_primary"},
    "water_gas": {"key": "co_h2", "C09-M7": "co_n2", "C09-M8": "steam_co2", "C09-M9": "co2_n2"},
    "zymase": {"key": "zymase", "C09-M10": "invertase", "C09-M11": "diastase", "C09-M12": "maltase"},
    "mass": {"key": lambda v: sig(v["m"] / 180 * 2 * 46), "C09-M13": lambda v: sig(v["m"] / 180 * 46), "C09-M14": lambda v: sig(v["m"]), "C09-M15": lambda v: sig(v["m"] / 180 * 3 * 46)},
    "air": {"key": "ethanoic_acid", "C09-M16": "methanol", "C09-M17": "ethene", "C09-M18": "glucose"},
}
MODELS = mixed_models("C09", TABLE, 18)
