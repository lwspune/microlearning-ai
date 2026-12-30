"""C15 Capacitance of a sphere: answer models from a table keyed by params["q"]: named answers, or numbers from the inputs."""
from sympy import pi

from physics import sig

from ._mix import mixed_models

TABLE = {
    "sphere": {"key": lambda v: sig(v["R_cm"] / 100 / (9 * 10**9) * 10**12), "C15-M1": lambda v: sig(2 * v["R_cm"] / 100 / (9 * 10**9) * 10**12), "C15-M2": lambda v: sig(v["R_cm"] / (9 * 10**9) * 10**12), "C15-M3": lambda v: sig((v["R_cm"] / 100)**2 / (9 * 10**9) * 10**12)},
    "gap": {"key": lambda v: sig((v["r_cm"] / 100)**2 / (4 * v["R_cm"] / 100) * 1000), "C15-M4": lambda v: sig((v["r_cm"] / 100)**2 / (v["R_cm"] / 100) * 1000), "C15-M5": lambda v: sig((v["r_cm"] / 100)**2 / (2 * v["R_cm"] / 100) * 1000), "C15-M6": lambda v: sig((v["r_cm"] / 100)**2 / (4 * pi * v["R_cm"] / 100) * 1000)},
    "shells": {"key": "equal_sigma", "C15-M7": "add_radii", "C15-M8": "half_each", "C15-M9": "zero_v"},
    "raise_c": {"key": "earthed_near", "C15-M10": "more_charge", "C15-M11": "smaller", "C15-M12": "moved_away"},
    "share": {"key": lambda v: sig(v["Q_uC"] * v["b_cm"] / (v["a_cm"] + v["b_cm"])), "C15-M13": lambda v: sig(v["Q_uC"] / 2), "C15-M14": lambda v: sig(v["Q_uC"] * v["b_cm"]**2 / (v["a_cm"]**2 + v["b_cm"]**2)), "C15-M15": lambda v: sig(v["Q_uC"] * v["a_cm"] / (v["a_cm"] + v["b_cm"]))},
    "loss": {"key": lambda v: sig(v["C1"] * v["C2"] / (2 * (v["C1"] + v["C2"])) * (v["V1"] - v["V2"])**2 / 1000), "C15-M16": lambda v: sig(0), "C15-M17": lambda v: sig(v["C1"] * v["C2"] / (v["C1"] + v["C2"]) * (v["V1"] - v["V2"])**2 / 1000), "C15-M18": lambda v: sig((v["C1"] * v["V1"]**2 + v["C2"] * v["V2"]**2) / 2 / 1000)},
}
MODELS = mixed_models("C15", TABLE, 18)
