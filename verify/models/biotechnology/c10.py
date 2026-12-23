"""C10 RNA interference: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The pest RNAi tobacco resists.
    "pest": {"key": "meloidogyne", "C10-M1": "bollworm", "C10-M2": "bacillus_t", "C10-M3": "agrobacterium_t"},
    # What RNAi silences.
    "target": {"key": "specific_mrna", "C10-M4": "gene_by_cutting_dna", "C10-M5": "pest_by_toxin", "C10-M6": "all_mrna"},
    # What the nematode genes made in the transgenic tobacco.
    "made": {"key": "sense_and_antisense", "C10-M7": "sense_only", "C10-M5": "toxic_protein", "C10-M8": "antibodies"},
    # Where RNAi happens naturally.
    "natural": {"key": "all_eukaryotes", "C10-M9": "bacteria_only", "C10-M10": "transgenic_only", "C10-M11": "viruses_only"},
    # What carried the nematode genes into tobacco.
    "vector": {"key": "agrobacterium_vectors", "C10-M12": "retroviruses", "C10-M2": "bacillus_v", "C10-M13": "pbr322_plasmid"},
}
MODELS = mixed_models("C10", TABLE, 13)
