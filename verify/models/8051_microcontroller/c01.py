"""C01 Microcontrollers and Microprocessors: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The correct statement about a microcontroller.
    "define": {"key": "on_one_chip", "C01-M1": "cpu_alone_external", "C01-M2": "pc_general_purpose",
               "C01-M3": "more_power"},
    # An advantage of a microprocessor-based system over a microcontroller.
    "mp_advantage": {"key": "choose_any_amount", "C01-M1": "fewer_chips_onboard", "C01-M3": "cheaper_smaller",
                     "C01-M2": "suits_one_job"},
    # The correct statement about embedded systems.
    "embedded": {"key": "fixed_program_rom", "C01-M4": "pc_embedded", "C01-M8": "program_in_ram",
                 "C01-M9": "only_big_machines"},
    # Which microcontroller to pick for a million battery-powered toy cars.
    "choose": {"key": "cheapest_enough", "C01-M5": "fastest_most_memory", "C01-M3": "separate_chips_cheaper",
               "C01-M2": "general_purpose"},
    # The 8051-family member with no on-chip ROM.
    "romless": {"key": "the_8031", "C01-M6": "the_8751", "C01-M7": "the_8085", "C01-M1": "the_8051"},
    # The correct statement about a microprocessor such as the 8085.
    "mp_8085": {"key": "no_onchip_memory", "C01-M1": "all_on_chip", "C01-M2": "one_dedicated_task",
                "C01-M7": "in_8051_family"},
}
MODELS = mixed_models("C01", TABLE, 9)
