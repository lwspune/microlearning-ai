"""C07 Ribosomes, cytoskeleton, cilia and centrioles: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The subunits of an 80S ribosome.
    "sub80": {"key": "s60_s40", "C07-M1": "s60_s20", "C07-M3": "s50_s30", "C07-M9": "s40_s40"},
    # Prokaryotic ribosomes.
    "prok": {"key": "r70_s50_s30", "C07-M2": "r80_s60_s40", "C07-M1": "r70_s50_s20", "C07-M3": "r70_s60_s40"},
    # The axoneme of a cilium.
    "axoneme": {"key": "doublets_9_2", "C07-M4": "triplets_9_0", "C07-M5": "triplets_9_2", "C07-M10": "singlets_doublets"},
    # What a ribosome is made of.
    "ribosome": {"key": "rna_protein_no_membrane", "C07-M6": "membrane_sac_enzymes", "C07-M11": "dna_protein_no_membrane", "C07-M12": "protein_only"},
    # A function of the cytoskeleton.
    "cytoskeleton": {"key": "support_motility_shape", "C07-M7": "package_secrete", "C07-M8": "make_proteins", "C07-M13": "make_atp"},
}
MODELS = mixed_models("C07", TABLE, 13)
