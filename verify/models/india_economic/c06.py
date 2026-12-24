"""C06 Ports and Waterways: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about Deendayal Port is correct.
    "deendayal": {"key": "karachi_replaced", "C06-M4": "paradip_renamed", "C06-M1": "east_coast_ap", "C06-M3": "deendayal_riverine"},
    # Which pair of a port and its site is correctly matched.
    "sites": {"key": "kolkata_riverine", "C06-M3": "vizag_tidal", "C06-M2": "chennai_natural", "C06-M1": "mormugao_mahanadi"},
    # Which statement about Kamarajar Port is correct.
    "kamarajar": {"key": "ennore_renamed", "C06-M2": "kamarajar_natural", "C06-M1": "kamarajar_andhra", "C06-M5": "relieve_vizag"},
    # Which statement about India's national waterways is correct.
    "waterways": {"key": "nw1_ganga", "C06-M7": "nw2_west_coast_canal", "C06-M8": "rivers_only", "C06-M6": "states_run_nw"},
    # Which west-coast port stands at the entrance of the Zuari estuary and exports iron ore.
    "mormugao": {"key": "mormugao", "C06-M10": "new_mangalore", "C06-M3": "kochi", "C06-M1": "paradip"},
    # Which statement about the port at Kolkata is correct.
    "kolkata": {"key": "kolkata_hooghly", "C06-M9": "haldia_separate", "C06-M4": "kolkata_voc", "C06-M5": "kolkata_karachi"},
}
MODELS = mixed_models("C06", TABLE, 10)
