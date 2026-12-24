"""C01 The Microcomputer and the 8085's Pins: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # What ALE is made high to do.
    "ale": {"key": "latch_low_address", "C01-M3": "a15_low_data", "C01-M4": "marks_data_byte",
            "C01-M6": "input_halts"},
    # The correct statement about the 8085's buses.
    "buses": {"key": "addr_16_lines", "C01-M1": "data_16_lines", "C01-M2": "addr_two_way",
              "C01-M3": "high_byte_shared"},
    # IO/M low and WR low: what is happening.
    "iomw": {"key": "mem_write", "C01-M5": "io_write", "C01-M11": "mem_read", "C01-M6": "memory_signals_ready"},
    # How a DMA controller gets the buses.
    "dma": {"key": "hold_then_hlda", "C01-M6": "hlda_then_hold", "C01-M10": "intr_then_inta",
            "C01-M8": "ready_low_frees"},
    # The correct statement about the power and clock pins.
    "clock": {"key": "half_crystal", "C01-M7": "full_crystal", "C01-M6": "clkout_input",
              "C01-M12": "three_supplies"},
    # The correct statement about a microcomputer built round the 8085.
    "micro": {"key": "memory_holds_program", "C01-M9": "program_on_chip", "C01-M1": "eight_addr_lines",
              "C01-M11": "read_sends_out"},
}
MODELS = mixed_models("C01", TABLE, 12)
