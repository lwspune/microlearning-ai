"""C03 The Industrial Revolution: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which pair of an invention and its maker is correctly matched.
    "pairs": {"key": "shuttle_kay", "C03-M1": "jenny_arkwright", "C03-M3": "miners_friend_watt",
              "C03-M7": "bridgewater_stephenson"},
    # Which statement about the cotton machines is correct.
    "cotton": {"key": "water_frame_strong", "C03-M1": "jenny_water_power", "C03-M2": "shuttle_spun",
               "C03-M3": "newcomen_jennies"},
    # Which statement about steam power in eighteenth-century Britain is correct.
    "steam": {"key": "watt_factory_power", "C03-M3": "watt_first_engine", "C03-M4": "steam_burned_wood",
              "C03-M7": "railways_before_canals"},
    # Statements on why Britain industrialised first: (1) banks, (2) coal and iron, (3) enclosures; all correct.
    "britain": {"key": "s12", "C03-M6": "s123", "C03-M4": "s13", "C03-M5": "s23"},
    # Which statement about British workers in the early nineteenth century is correct.
    "workers": {"key": "luddite_demands", "C03-M8": "luddites_charter", "C03-M6": "enclosures_kept_farmers",
                "C03-M9": "owen_led_luddites"},
    # Which pair of a writer and a work is correctly matched.
    "writers": {"key": "marx_kapital", "C03-M9": "owen_manifesto", "C03-M5": "blanc_wealth",
                "C03-M10": "engels_lectures"},
}
MODELS = mixed_models("C03", TABLE, 10)
