"""C05 Humidity, Condensation and Clouds: answer models from a table keyed by params["q"] (named answers, and one
relative humidity computed from the definition)."""
from sympy import Integer

from ._mix import mixed_models

HUNDRED = Integer(100)

TABLE = {
    # (1) RH is the actual vapour as a share of the most the air could hold at that temperature; (2) air that warms with
    # no vapour added has a higher RH.
    "statements": {"key": "one_only", "C05-M1": "neither", "C05-M2": "both", "C05-M3": "two_only"},
    # Air holding w g/m3 warms until a cubic metre could hold c2 g (it could hold c1 g before); no vapour is added.
    "warming": {
        "key": lambda v: HUNDRED * v["w"] / v["c2"],
        "C05-M1": lambda v: HUNDRED * v["w"] / v["c1"],
        "C05-M2": lambda v: HUNDRED,
        "C05-M3": lambda v: HUNDRED - HUNDRED * v["w"] / v["c2"],
    },
    # The one correct statement about the forms of condensation.
    "forms": {"key": "frost_below_freezing", "C05-M2": "dew_by_warming", "C05-M4": "sleet_condensation",
              "C05-M5": "smoke_hinders_fog"},
    # The cloud of thunderstorms and hail.
    "storm": {"key": "cumulonimbus", "C05-M7": "cirrus", "C05-M8": "nimbostratus", "C05-M9": "stratus"},
    # The one correct statement about the cloud families.
    "families": {"key": "stratus_low_sheet", "C05-M6": "altostratus_high", "C05-M7": "cirrus_rain",
                 "C05-M8": "nimbostratus_anvil"},
    # The cloud of continuous, steady precipitation.
    "steady": {"key": "nimbostratus", "C05-M7": "cirrocumulus", "C05-M8": "cumulonimbus", "C05-M9": "cumulus"},
}
MODELS = mixed_models("C05", TABLE, 9)
