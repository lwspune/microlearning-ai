"""C05 Security and Viruses: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement describes a computer worm.
    "worm": {"key": "spreads_network_itself", "C05-M1": "needs_host_program", "C05-M2": "looks_useful_no_copy",
             "C05-M11": "worm_harmless"},
    # The correct statement about attacks on a system's security.
    "attacks": {"key": "waste_recovery_discarded", "C05-M12": "browsing_line", "C05-M10": "logic_bomb_secret_way",
                "C05-M13": "delete_erases"},
    # The correct statement about protection, passwords and logging in.
    "protection": {"key": "protection_inside", "C05-M3": "protection_outside", "C05-M8": "password_birth_date",
                   "C05-M7": "password_every_file"},
    # The correct statement about antivirus software, firewalls and backups.
    "antivirus": {"key": "update_signatures", "C05-M4": "catches_every_virus", "C05-M5": "firewall_cleans",
                  "C05-M6": "backup_stops_infection"},
    # A program hidden in a document, run when it is opened, copying itself into other documents.
    "doc_virus": {"key": "macro_virus", "C05-M9": "boot_sector_virus", "C05-M14": "file_virus",
                  "C05-M2": "trojan_horse"},
    # rw-r--r-- on Asha's program file; Ravi, outside her group, logs in correctly: what he may do.
    "perms": {"key": "read_only", "C05-M16": "read_and_run", "C05-M7": "read_change_run", "C05-M15": "nothing_at_all"},
}
MODELS = mixed_models("C05", TABLE, 16)
