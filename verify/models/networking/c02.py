"""C02 Transmission Media: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The costliest cable, and why.
    "cost": {"key": "fibre_cost", "C02-M10": "coax_metal", "C02-M4": "stp_best", "C02-M3": "utp_shield"},
    # The correct statement about UTP and STP.
    "utp_stp": {"key": "stp_shield", "C02-M3": "utp_noisy_sites", "C02-M2": "twist_strength",
                "C02-M4": "stp_immune"},
    # The layers of a coaxial cable, from the centre outward.
    "coax": {"key": "coax_layers", "C02-M11": "shield_outside", "C02-M12": "fibre_layers",
             "C02-M13": "twisted_wires"},
    # The correct statement about optical fibre.
    "fibre": {"key": "tir_core", "C02-M5": "cladding_mirror", "C02-M1": "fibre_unguided",
              "C02-M6": "multimode_far"},
    # The correct comparison of optical fibre and coaxial cable.
    "fibre_coax": {"key": "fibre_no_emi", "C02-M10": "fibre_cheaper", "C02-M12": "fibre_copper",
                   "C02-M14": "coax_farther"},
    # The correct statement about unguided media.
    "unguided": {"key": "sat_delay", "C02-M7": "microwave_no_los", "C02-M9": "ir_walls",
                 "C02-M8": "uplink_down"},
}
MODELS = mixed_models("C02", TABLE, 14)
