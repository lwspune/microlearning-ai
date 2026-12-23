"""C03 IMF, World Bank and WTO: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which two bodies are the "Bretton Woods twins".
    "twins": {"key": "imf_wb", "C03-M1": "gatt_wto", "C03-M2": "ibrd_ida", "C03-M3": "un_wto"},
    # Which statement about the IMF is correct.
    "imf": {"key": "short_term_bop", "C03-M4": "long_term_projects", "C03-M6": "equal_votes", "C03-M7": "sdr_cash"},
    # Which World Bank Group (or Bretton Woods) pair is correctly matched.
    "wbg": {"key": "ifc_private", "C03-M2": "ida_1944", "C03-M4": "imf_dams", "C03-M5": "ida_private"},
    # Which statement about the WTO is correct.
    "wto": {"key": "wto_1995", "C03-M1": "wto_1944", "C03-M8": "mfn_pick", "C03-M10": "trips_investment"},
    # Which statement (India, GATT, World Bank, IFC) is correct.
    "mixed": {"key": "india_founder", "C03-M1": "gatt_1944", "C03-M4": "wb_bop", "C03-M5": "ifc_soft"},
    # (1) TRIMS covers patents; (2) MFN gives every member the best terms; (3) national treatment means one tariff for all.
    "rules": {"key": "two_only", "C03-M8": "none_true", "C03-M9": "three_only", "C03-M10": "one_two"},
}
MODELS = mixed_models("C03", TABLE, 10)
