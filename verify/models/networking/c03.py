"""C03 Network Devices and Protocols: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The device that joins one LAN's computers and sends each frame out of its destination's port only.
    "one_port": {"key": "switch_dev", "C03-M1": "hub_dev", "C03-M2": "repeater_dev", "C03-M8": "router_dev"},
    # The correct statement about the types of hub.
    "hub_types": {"key": "intelligent_monitors", "C03-M7": "passive_regenerates", "C03-M1": "intelligent_one_port",
                  "C03-M6": "active_to_analog"},
    # What the modem at the receiving end of a telephone line does.
    "modem_rx": {"key": "demodulates", "C03-M5": "modulates_rx", "C03-M6": "regenerates_line",
                 "C03-M14": "routes_by_ip"},
    # The device that joins a TCP/IP LAN to the Internet and chooses each packet's path.
    "lan_internet": {"key": "router_join", "C03-M8": "bridge_join", "C03-M4": "gateway_join",
                     "C03-M14": "modem_join"},
    # The correct statement about TCP/IP.
    "tcp_ip": {"key": "tcp_resends", "C03-M9": "tcp_addresses", "C03-M3": "ip_in_card", "C03-M13": "tcpip_cable"},
    # The protocol a mail program uses to fetch new email from the mail server.
    "fetch_mail": {"key": "pop_proto", "C03-M10": "smtp_proto", "C03-M11": "ftp_proto", "C03-M12": "telnet_proto"},
}
MODELS = mixed_models("C03", TABLE, 14)
