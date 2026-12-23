"""C01 Fundamental Rights: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The ground NOT in Article 15's list (religion, race, caste, sex, place of birth).
    "art15": {"key": "language_g", "C01-M1": "sex_g", "C01-M2": "caste_g", "C01-M3": "place_of_birth_g"},
    # The article whose right is for citizens only.
    "citizens": {"key": "article_19", "C01-M4": "article_14", "C01-M5": "article_21", "C01-M6": "article_25"},
    # What Article 14 guarantees.
    "art14": {"key": "equality_every_person", "C01-M4": "equality_citizens_only", "C01-M7": "public_jobs_e",
              "C01-M8": "equal_resources_e"},
    # Where the right to privacy sits.
    "privacy": {"key": "privacy_art21", "C01-M9": "privacy_art19", "C01-M10": "privacy_dpsp", "C01-M11": "privacy_not_fr"},
    # Which is NOT a Fundamental Right.
    "notfr": {"key": "titles_r", "C01-M12": "education_r", "C01-M13": "minority_institutions_r",
              "C01-M14": "untouchability_r"},
    # The right to property today.
    "property": {"key": "article_300a", "C01-M15": "still_fundamental", "C01-M16": "directive_property",
                 "C01-M17": "no_protection"},
}
MODELS = mixed_models("C01", TABLE, 17)
