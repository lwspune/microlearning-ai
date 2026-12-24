"""C08 Stupas, Caves and Temples: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which pair of a term and its meaning is correct.
    "terms": {"key": "torana_gateway", "C08-M1": "chaitya_monastery", "C08-M2": "stupa_hall_image",
              "C08-M9": "garbhagriha_hall"},
    # Which statement about the Great Stupa at Sanchi is correct.
    "sanchi": {"key": "donor_inscriptions", "C08-M8": "all_ashokan", "C08-M3": "buddha_human_form",
               "C08-M2": "enter_dome_image"},
    # Which statement about early sculpture is correct.
    "schools": {"key": "mathura_red_sandstone", "C08-M4": "mathura_grey_schist", "C08-M10": "first_images_gupta",
                "C08-M3": "bharhut_human_form"},
    # Which statement about the Ajanta caves is correct.
    "ajanta": {"key": "jataka_paintings", "C08-M5": "hindu_jain_kailasa", "C08-M10": "all_gupta_fifth_century",
               "C08-M1": "mostly_chaityas_cells"},
    # Which statement about temples is correct.
    "temples": {"key": "nagara_north_curved", "C08-M7": "deogarh_dravida", "C08-M9": "garbhagriha_assembly",
                "C08-M6": "shore_temple_one_rock"},
    # Which statement about the Kailasa temple at Ellora is correct.
    "kailasa": {"key": "shiva_rashtrakuta", "C08-M6": "built_of_blocks", "C08-M10": "gupta_fifth_century",
                "C08-M5": "buddhist_hall"},
}
MODELS = mixed_models("C08", TABLE, 10)
