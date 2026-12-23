"""C02 The United Nations: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the Security Council is correct (who elects the non-permanent members).
    "sc_members": {"key": "ga_elects", "C02-M1": "any_member_blocks", "C02-M2": "all_seats_together", "C02-M10": "sc_appoints_sg"},
    # What a substantive Security Council decision needs.
    "sc_vote": {"key": "nine_no_p5_no", "C02-M1": "all_fifteen_yes", "C02-M3": "all_p5_yes", "C02-M4": "two_thirds"},
    # Where the International Maritime Organization has its headquarters.
    "imo_hq": {"key": "london", "C02-M5": "new_york", "C02-M6": "geneva", "C02-M7": "montreal"},
    # Which pair of a UN agency and its headquarters is correctly matched.
    "hq_pair": {"key": "imf_washington", "C02-M5": "fao_new_york", "C02-M6": "unesco_geneva", "C02-M7": "icao_london"},
    # Which statement about UN bodies is correct (the ILO is older than the UN).
    "un_bodies": {"key": "ilo_older", "C02-M8": "wto_agency", "C02-M9": "trusteeship_active", "C02-M10": "sc_alone_sg"},
    # Which statement about where UN bodies sit is correct (UNICEF in New York).
    "un_seats": {"key": "unicef_new_york", "C02-M5": "icj_new_york", "C02-M6": "un_hq_geneva", "C02-M7": "imo_montreal"},
}
MODELS = mixed_models("C02", TABLE, 10)
