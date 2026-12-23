"""C03 India's foreign policy: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which one is a principle of Panchsheel.
    "principle": {"key": "non_interference", "C03-M1": "non_alignment_p", "C03-M4": "collective_security_p",
                  "C03-M5": "non_proliferation_p"},
    # Where Panchsheel was first formally set out.
    "origin": {"key": "india_china_1954", "C03-M1": "belgrade_1961", "C03-M2": "bandung_1955",
               "C03-M10": "ceasefire_1962"},
    # What non-alignment meant.
    "nonalign": {"key": "own_judgement", "C03-M3": "neutral_no_stand", "C03-M4": "third_bloc",
                 "C03-M1": "panchsheel_renamed"},
    # Which statement about the Act East Policy is correct.
    "act_east": {"key": "from_look_east", "C03-M8": "nehru_began", "C03-M9": "south_asia_aim",
                 "C03-M4": "military_alliance_e"},
    # Which statement about India's nuclear policy is correct.
    "nuclear": {"key": "neither_npt_ctbt", "C03-M5": "signed_npt", "C03-M6": "never_use",
                "C03-M8": "nehru_test"},
    # Which statement about India's agreements is correct.
    "agreements": {"key": "simla_bilateral", "C03-M7": "tashkent_1972", "C03-M10": "panchsheel_ended_war",
                   "C03-M8": "soviet_treaty_nehru"},
}
MODELS = mixed_models("C03", TABLE, 10)
