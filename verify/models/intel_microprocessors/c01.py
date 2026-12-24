"""C01 80286, 80486 and Pentium: answer models from a table keyed by params["q"] (named answers, and one computed
memory size)."""
from sympy import Integer

from ._mix import mixed_models

TABLE = {
    # The physical memory a processor can address, in bytes, from its address-bus width a and data-bus width d
    # (each address picks one byte).
    "memory": {"key": lambda v: Integer(2) ** v["a"], "C01-M1": lambda v: Integer(2) ** v["d"],
               "C01-M2": lambda v: Integer(2) ** v["a"] / 8, "C01-M3": lambda v: Integer(2) ** 20},
    # The 80286 register that holds the PE (protection enable) bit.
    "pe_bit": {"key": "msw", "C01-M9": "flags_r", "C01-M8": "eflags_r", "C01-M11": "cs_r"},
    # What the 80486 put on the chip that the 80386 did not have there.
    "added486": {"key": "fpu_and_cache", "C01-M4": "two_pipelines", "C01-M10": "protected_mode",
                 "C01-M5": "split_caches"},
    # Which is NOT a feature of the Pentium.
    "not_pentium": {"key": "regs_64", "C01-M4": "uv_pipelines", "C01-M5": "code_data_caches",
                    "C01-M7": "data_bus_64"},
    # What the Pentium's U and V pipelines do.
    "uv": {"key": "both_integer_pair", "C01-M6": "u_int_v_float", "C01-M4": "one_per_clock",
           "C01-M12": "two_programs"},
    # Which bits of the Pentium's 32-bit EAX form AH.
    "ah": {"key": "bits_15_8", "C01-M13": "bits_7_0", "C01-M14": "bits_31_16", "C01-M15": "bits_15_0"},
}
MODELS = mixed_models("C01", TABLE, 15)
