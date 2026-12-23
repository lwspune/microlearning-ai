"""C09 More bacterial and viral diseases: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The cause of tuberculosis.
    "tb": {"key": "mycobacterium_b", "C09-M1": "airborne_virus", "C09-M2": "plasmodium_p", "C09-M3": "vibrio_b"},
    # The cause of smallpox and how it was ended.
    "smallpox": {"key": "variola_vaccination", "C09-M4": "varicella_vaccination", "C09-M5": "variola_still_common",
                 "C09-M6": "variola_antibiotics"},
    # What antibiotics act on.
    "antibiotics": {"key": "bacteria_not_viruses", "C09-M6": "cure_viral", "C09-M7": "cold_retrovirus",
                    "C09-M8": "are_antibodies"},
    # The waterborne disease among four.
    "waterborne": {"key": "cholera_d", "C09-M9": "rabies_d", "C09-M10": "malaria_d", "C09-M11": "hepatitis_b_d"},
    # The germ of dengue and the blood cells it lowers.
    "dengue": {"key": "virus_platelets", "C09-M12": "bacterium_platelets", "C09-M13": "virus_rbc",
               "C09-M14": "virus_helper_t"},
    # Statements: 1 syphilis is bacterial (true), 2 polio is bacterial (false), 3 H. pylori and ulcers (true).
    "statements": {"key": "one_and_three", "C09-M15": "three_only", "C09-M16": "one_two_three", "C09-M17": "one_only"},
}
MODELS = mixed_models("C09", TABLE, 17)
