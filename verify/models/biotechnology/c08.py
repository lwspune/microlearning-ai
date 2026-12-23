"""C08 Selecting recombinants and competent hosts: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # A gene inserted at the BamHI site, inside tetR of pBR322: recombinants grow on ...
    "pbr322": {"key": "amp_not_tet", "C08-M1": "amp_and_tet", "C08-M2": "tet_not_amp", "C08-M3": "neither_drug"},
    # With insertional inactivation of beta-galactosidase, recombinants are picked out by ...
    "colour": {"key": "no_colour", "C08-M4": "blue_colour", "C08-M1": "grow_on_both", "C08-M3": "grow_on_none"},
    # A gene gun bombards plant cells with ...
    "gene_gun": {"key": "coated_particles", "C08-M5": "needle_into_nucleus", "C08-M6": "disarmed_ti", "C08-M7": "calcium_heat_shock"},
    # The heat-shock step of transformation.
    "heat_shock": {"key": "deg42", "C08-M8": "deg0", "C08-M9": "deg72", "C08-M10": "deg94"},
    # Bacteria are made competent by treating them with ...
    "competent": {"key": "calcium_ions", "C08-M11": "restriction_enzyme", "C08-M12": "dna_ligase", "C08-M13": "lysozyme"},
}
MODELS = mixed_models("C08", TABLE, 13)
