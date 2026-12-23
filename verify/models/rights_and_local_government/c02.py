"""C02 Writs and constitutional remedies: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which is NOT a writ (PYQ: severability is a doctrine, not a writ).
    "notwrit": {"key": "severability_w", "C02-M1": "prohibition_w", "C02-M2": "certiorari_w",
                "C02-M3": "habeas_corpus_w"},
    # Declaring that a respondent is not entitled to the office he holds.
    "office": {"key": "quo_warranto_w", "C02-M4": "mandamus_w", "C02-M5": "prohibition_w",
               "C02-M6": "habeas_corpus_w"},
    # Which court can issue a writ for a legal right that is not a Fundamental Right.
    "legalright": {"key": "high_court_226", "C02-M7": "supreme_court_32", "C02-M8": "either_court",
                   "C02-M9": "neither_court"},
    # Statements: (1) Article 32 is itself a FR (T); (2) Article 226 reaches other legal rights (T);
    # (3) Article 32 can never be suspended, even in an emergency (F).
    "statements": {"key": "s_1_2", "C02-M9": "s_1_3", "C02-M10": "s_2_3", "C02-M11": "s_1_2_3"},
    # Setting aside an order a tribunal has already passed without jurisdiction.
    "passed": {"key": "certiorari_w", "C02-M12": "prohibition_w", "C02-M2": "appeal_only",
               "C02-M13": "mandamus_w"},
    # What the writ of prohibition does.
    "prohibition": {"key": "stop_exceeding", "C02-M1": "ban_liquor", "C02-M5": "bar_from_office",
                    "C02-M12": "quash_passed"},
    # Whom a High Court can issue mandamus to.
    "mandamus": {"key": "municipal_duty", "C02-M14": "governor_duty", "C02-M15": "private_contract",
                 "C02-M4": "show_authority"},
}
MODELS = mixed_models("C02", TABLE, 15)
