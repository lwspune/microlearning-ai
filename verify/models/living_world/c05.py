"""C05 Taxonomic categories: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Arrange genus, class, order, phylum, family, kingdom, species in ascending order.
    "ascending": {"key": "s_g_f_o_c_p_k", "C05-M1": "k_p_c_o_f_g_s", "C05-M2": "s_g_o_f_c_p_k", "C05-M3": "s_g_f_c_o_p_k"},
    # A genus is a group of ...
    "genus": {"key": "related_species", "C05-M6": "related_genera", "C05-M7": "one_interbreeding_kind", "C05-M8": "related_families"},
    # The housefly Musca domestica: its order.
    "housefly_order": {"key": "diptera", "C05-M2": "muscidae", "C05-M3": "insecta", "C05-M8": "musca"},
    # Mango, Mangifera indica: its family.
    "mango_family": {"key": "anacardiaceae", "C05-M5": "sapindales", "C05-M6": "mangifera", "C05-M1": "dicotyledonae"},
    # Compared with the members of a genus, the members of a class share ...
    "shared": {"key": "fewer_characters", "C05-M4": "more_characters", "C05-M9": "same_characters", "C05-M10": "only_habitat"},
}
MODELS = mixed_models("C05", TABLE, 10)
