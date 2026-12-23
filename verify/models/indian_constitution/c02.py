"""C02 Where the Constitution's ideas came from: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The scheme the Centre-State distribution of powers is based on.
    "scheme": {"key": "goi_1935", "C02-M1": "goi_1919", "C02-M2": "iia_1947", "C02-M3": "us_constitution_s"},
    # The source of the Directive Principles of State Policy.
    "dpsp": {"key": "ireland_d", "C02-M4": "britain_d", "C02-M5": "usa_d", "C02-M6": "ussr_d"},
    # The source of the Fundamental Rights and judicial review.
    "rights": {"key": "usa_r", "C02-M4": "britain_r", "C02-M5": "ireland_r", "C02-M7": "france_r"},
    # The source of the Fundamental Duties.
    "duties": {"key": "ussr_f", "C02-M4": "britain_f", "C02-M6": "ireland_f", "C02-M8": "usa_f"},
    # The source of the federation with a strong Centre and residuary powers with the Centre.
    "federation": {"key": "canada_c", "C02-M3": "usa_c", "C02-M4": "britain_c", "C02-M9": "australia_c"},
    # Which statement is a feature of the Constitution of India.
    "feature": {"key": "rigid_flexible", "C02-M3": "president_real", "C02-M4": "parliament_sovereign",
                "C02-M10": "wholly_rigid"},
}
MODELS = mixed_models("C02", TABLE, 10)
