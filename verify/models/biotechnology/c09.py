"""C09 Isolating DNA, gel electrophoresis and bioreactors: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The enzyme that breaks open fungal cells to release DNA.
    "fungus": {"key": "chitinase", "C09-M1": "cellulase", "C09-M2": "lysozyme", "C09-M3": "ribonuclease"},
    # Purified DNA comes out of solution when you add ...
    "precipitate": {"key": "chilled_ethanol", "C09-M4": "ethidium_bromide", "C09-M5": "protease", "C09-M6": "agarose"},
    # In an agarose gel, DNA fragments move towards ..., and the smaller ones go ...
    "gel": {"key": "anode_farthest", "C09-M7": "cathode_farthest", "C09-M8": "anode_least", "C09-M9": "cathode_least"},
    # The commonest vessel for growing hosts at scale: cylindrical, curved base, a stirrer.
    "bioreactor": {"key": "stirred_tank", "C09-M10": "culture_flask", "C09-M11": "gel_tank", "C09-M12": "thermal_cycler"},
    # Downstream processing is ...
    "downstream": {"key": "separate_purify_formulate", "C09-M13": "grow_host", "C09-M14": "cut_dna", "C09-M15": "insert_gene"},
}
MODELS = mixed_models("C09", TABLE, 15)
