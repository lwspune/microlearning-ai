"""C01 Networks and Topologies: answer models from a table keyed by params["q"] (named answers, and the mesh link count
computed from the number of computers n)."""
from ._mix import mixed_models

TABLE = {
    # The correct statement about LANs, MANs and WANs.
    "lan_wan": {"key": "lan_small_fast", "C01-M1": "internet_man", "C01-M2": "wan_faster", "C01-M3": "owner_lan"},
    # An advantage of a client-server network over a peer-to-peer one.
    "client_server": {"key": "central_backup", "C01-M3": "lan_only", "C01-M4": "no_server",
                      "C01-M5": "survives_server"},
    # The correct statement about the bus and star topologies.
    "bus_star": {"key": "bus_break_all", "C01-M5": "star_hub_ok", "C01-M6": "star_cable_all",
                 "C01-M12": "bus_passes_on"},
    # What happens when one link of a one-way ring breaks.
    "ring": {"key": "ring_stops", "C01-M6": "two_cut", "C01-M7": "reroute", "C01-M12": "hub_routes"},
    # The number of links in a full mesh of n computers: each pair joined once.
    "mesh": {"key": lambda v: v["n"] * (v["n"] - 1) / 2,
             "C01-M8": lambda v: v["n"] * (v["n"] - 1),   # counts each link from both ends
             "C01-M9": lambda v: v["n"] - 1,              # counts only one computer's links
             "C01-M10": lambda v: v["n"]},                # one cable per computer, as in a star
    # What happens when a branch hub (not the root) of a tree fails.
    "tree": {"key": "branch_cut", "C01-M5": "below_still_talk", "C01-M7": "other_branch", "C01-M11": "all_stop"},
}
MODELS = mixed_models("C01", TABLE, 12)
