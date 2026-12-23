"""C08 Cell theory and the microscope: answer models from a table keyed by params["q"] (named answers, one numeric)."""
from ._mix import mixed_models

TABLE = {
    # Who first observed and named the cell.
    "first_cell": {"key": "hooke", "C08-M1": "leeuwenhoek", "C08-M2": "robert_brown", "C08-M3": "virchow"},
    # Who first saw bacteria, through a microscope he made himself.
    "bacteria": {"key": "leeuwenhoek", "C08-M4": "hooke", "C08-M5": "pasteur", "C08-M6": "robert_brown"},
    # Who formulated the cell theory.
    "theory": {"key": "schleiden_schwann", "C08-M7": "robert_brown", "C08-M8": "singer_nicolson", "C08-M9": "virchow"},
    # Where new cells come from (Virchow's addition).
    "new_cells": {"key": "pre_existing_cells", "C08-M10": "abiotic_matter", "C08-M11": "old_cells_renewed",
                  "C08-M12": "fermentation"},
    # Which of three statements are Schwann's: (i) thin outer layer, (ii) wall unique to plant cells,
    # (iii) plants and animals are made of cells and cell products. All three are his.
    "schwann": {"key": "all_three", "C08-M13": "i_and_iii", "C08-M14": "only_iii", "C08-M15": "only_i"},
    # Total magnification of a compound microscope = eyepiece power x objective power.
    "magnification": {"key": lambda v: v["e"] * v["o"],
                      "C08-M16": lambda v: v["e"] + v["o"],
                      "C08-M17": lambda v: v["o"],
                      "C08-M18": lambda v: v["e"]},
}
MODELS = mixed_models("C08", TABLE, 18)
