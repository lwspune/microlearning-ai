"""C02 The 8051's Features and Architecture: answer models from a table keyed by params["q"].

Named answers for the fact items; the register-bank address and the PSW byte are computed here, bit by bit, from
the stems' values. x0dh is 0DH, x49h is 49H (ans from i8085).
"""
from i8085 import ans

from ._mix import mixed_models

# Mazidi's PSW: CY AC F0 RS1 RS0 OV -- P, from PSW.7 down to PSW.0.
PSW_BITS = {"CY": 7, "AC": 6, "F0": 5, "RS1": 4, "RS0": 3, "OV": 2, "P": 0}


def bank(psw, rs_swapped=False):
    """The register bank PSW selects: RS1 (PSW.4) is the high bit, RS0 (PSW.3) the low bit."""
    rs1, rs0 = psw >> 4 & 1, psw >> 3 & 1
    return 2 * rs0 + rs1 if rs_swapped else 2 * rs1 + rs0


# The bank item's stem: PSW = 08H, register R5.
PSW_Q, REG = 0x08, 5


def r_address(_v):
    return ans(8 * bank(PSW_Q) + REG)


def r_address_swapped(_v):
    """M5: RS0 read as the high bit of the bank number."""
    return ans(8 * bank(PSW_Q, rs_swapped=True) + REG)


def r_address_bank0(_v):
    """M6: R0 to R7 taken as always 00H to 07H."""
    return ans(REG)


def r_address_decimal(_v):
    """M11: the bank's base and the register number added in decimal, then written with an H."""
    return ans(int(str(8 * bank(PSW_Q) + REG), 16))


# The PSW item's stem: A = 07H after an instruction, AC = 1, bank 1, every other bit 0.
A_Q = 0x07


def parity(a):
    """P is 1 when A holds an odd number of 1s."""
    return bin(a).count("1") % 2


def psw_byte(flags):
    return sum(v << PSW_BITS[k] for k, v in flags.items())


def stem_flags(bank_no=1, rs_swapped=False):
    hi, lo = bank_no >> 1 & 1, bank_no & 1
    if rs_swapped:
        hi, lo = lo, hi
    return {"CY": 0, "AC": 1, "F0": 0, "RS1": hi, "RS0": lo, "OV": 0, "P": parity(A_Q)}


def psw_key(_v):
    return ans(psw_byte(stem_flags()))


def psw_parity_reversed(_v):
    """M8: P = 1 for an even number of 1s."""
    f = stem_flags()
    return ans(psw_byte({**f, "P": 1 - f["P"]}))


def psw_rs_swapped(_v):
    """M5: bank 1 written as RS1 = 1, RS0 = 0."""
    return ans(psw_byte(stem_flags(rs_swapped=True)))


def psw_ac_as_cy(_v):
    """M9: the auxiliary carry put in CY's place, PSW.7."""
    f = stem_flags()
    return ans(psw_byte({**f, "CY": f["AC"], "AC": f["CY"]}))


TABLE = {
    # The one that is NOT a feature of the 8051.
    "not_feature": {"key": "ram_4kb", "C02-M1": "rom_4kb", "C02-M3": "two_16bit_timers", "C02-M2": "cpu_8bit"},
    # The 8051's on-chip ROM.
    "rom_size": {"key": "rom_is_4kb", "C02-M1": "rom_is_128b", "C02-M3": "rom_is_8kb", "C02-M4": "rom_is_64kb"},
    # The RAM address of R5 when PSW = 08H.
    "r5_address": {"key": r_address, "C02-M5": r_address_swapped, "C02-M6": r_address_bank0,
                   "C02-M11": r_address_decimal},
    # The PSW byte for A = 07H, AC = 1, bank 1.
    "psw_byte": {"key": psw_key, "C02-M8": psw_parity_reversed, "C02-M5": psw_rs_swapped, "C02-M9": psw_ac_as_cy},
    # The scratch-pad range of internal RAM.
    "scratch_pad": {"key": "ram_30h_7fh", "C02-M7": "ram_20h_2fh", "C02-M3": "ram_30h_ffh", "C02-M6": "ram_08h_1fh"},
    # The correct statement about the 8051's registers.
    "registers": {"key": "dptr_16bit", "C02-M10": "sp_16bit", "C02-M2": "a_16bit", "C02-M6": "r0_r7_fixed"},
}
MODELS = mixed_models("C02", TABLE, 11)
