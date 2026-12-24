"""C05 Reforms under the Crown: 1861 to 1947: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which was a provision of the Indian Councils Act 1861 (the Viceroy could nominate Indians to his council).
    "act1861": {"key": "nominated_indians", "C05-M9": "bombay_madras_lost", "C05-M8": "indian_exec_member",
                "C05-M1": "provincial_elections"},
    # Which did the Indian Councils Act 1909 bring in (separate electorates for Muslims).
    "act1909": {"key": "separate_muslim", "C05-M1": "direct_central", "C05-M3": "provincial_dyarchy",
                "C05-M7": "two_house_centre"},
    # Which was a feature of the Government of India Act 1919 (a two-house central legislature).
    "act1919": {"key": "two_house_centre", "C05-M5": "education_reserved", "C05-M3": "autonomy_replaced",
                "C05-M2": "first_separate_muslim"},
    # Which statement about the Government of India Act 1935 is correct (three lists of powers).
    "act1935": {"key": "three_lists", "C05-M4": "federation_1937", "C05-M3": "provincial_dyarchy",
                "C05-M7": "first_two_house"},
    # Which was a provision of the Indian Independence Act 1947 (two dominions from 15 August 1947).
    "act1947": {"key": "two_dominions", "C05-M6": "sovereign_republic", "C05-M10": "assembly_set_up",
                "C05-M3": "autonomy_first"},
    # Which was a feature of the Indian Councils Act 1892 (budget discussed, questions asked).
    "act1892": {"key": "budget_questions", "C05-M1": "direct_first", "C05-M2": "separate_muslim",
                "C05-M7": "two_house_centre"},
}
MODELS = mixed_models("C05", TABLE, 10)
