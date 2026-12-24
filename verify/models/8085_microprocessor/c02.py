"""C02 Registers and Flags: answer models from a table keyed by params["q"].

Flag values after a program come from the i8085 simulator (run(...).f); a flag byte is decoded bit by bit here.
Named answers: "set_z_ac_p_cy" lists the flags that are 1; "s0_z1_cy1" gives S, Z and CY; x2050h is 2050H.
"""
from sympy import Symbol

from i8085 import ans, run

from ._mix import mixed_models

ORDER = ["S", "Z", "AC", "P", "CY"]
BITS = {"S": 7, "Z": 6, "AC": 4, "P": 2, "CY": 0}            # Gaonkar's flag register
SWAP_S_CY = {"S": 0, "Z": 6, "AC": 4, "P": 2, "CY": 7}       # M4: CY at D7 (the carry out of D7), S at D0
PACKED = {"S": 7, "Z": 6, "AC": 5, "P": 4, "CY": 3}          # M5: no unused bits, the flags side by side from D7


def flag_set(f, among=ORDER):
    """The flags that are 1, as an option id."""
    return Symbol("set_" + "_".join(k.lower() for k in among if f[k]))


def decode(byte, bits=BITS):
    return {k: byte >> b & 1 for k, b in bits.items()}


def szcy(f):
    return Symbol(f"s{f['S']}_z{f['Z']}_cy{f['CY']}")


def flip(f, k):
    return {**f, k: 1 - f[k]}


def swap_ac_cy(f):
    return {**f, "AC": f["CY"], "CY": f["AC"]}


def flags(program):
    return dict(run(program).f)


ADD = "MVI A, 3AH\nADI 46H\nHLT"
SUB = "MVI A, 25H\nMVI B, 46H\nSUB B\nHLT"
MVI = "MVI A, 80H\nADI 80H\nMVI A, 05H\nHLT"
AMONG_SUB = ["S", "Z", "P", "CY"]


def mvi_sets_flags(_v):
    """M6: MVI A, 05H sets S and Z from the byte it loads, with no carry."""
    a = run(MVI).r["A"]
    return szcy({"S": a >> 7 & 1, "Z": int(a == 0), "CY": 0})


H, L, SP, PC = 0x20, 0x50, 0x2400, 0x0008  # the m_addr item's stem


def m_address(_v):
    return run(f"MVI H, {H:02X}H\nMVI L, {L:02X}H\nHLT").pair("H")


TABLE = {
    # The stack pointer (from the HSC MCQ "the invalid register pair is SP").
    "sp": {"key": "sp_16bit_stack_top", "C02-M1": "sp_pair_of_8bit", "C02-M7": "sp_next_instruction",
           "C02-M8": "sp_8bit_stack_top"},
    # The flag register holds 55H: which flags are set.
    "flags55": {"key": lambda v: flag_set(decode(0x55)),
                "C02-M4": lambda v: flag_set(decode(0x55, SWAP_S_CY)),
                "C02-M5": lambda v: flag_set(decode(0x55, PACKED)),
                "C02-M12": lambda v: flag_set(decode(55))},  # 55 decimal = 37H
    # MVI A, 3AH then ADI 46H: which flags are set.
    "add": {"key": lambda v: flag_set(flags(ADD)),
            "C02-M2": lambda v: flag_set(flip(flags(ADD), "P")),
            "C02-M3": lambda v: flag_set(swap_ac_cy(flags(ADD))),
            "C02-M10": lambda v: flag_set(flip(flags(ADD), "S"))},
    # 25H minus 46H by SUB B: which of S, Z, P and CY are set.
    "sub": {"key": lambda v: flag_set(flags(SUB), AMONG_SUB),
            "C02-M9": lambda v: flag_set({**flags(SUB), "CY": 0}, AMONG_SUB),
            "C02-M2": lambda v: flag_set(flip(flags(SUB), "P"), AMONG_SUB),
            "C02-M10": lambda v: flag_set(flip(flags(SUB), "S"), AMONG_SUB)},
    # ADI 80H to 80H, then MVI A, 05H: S, Z and CY at the end.
    "mvi": {"key": lambda v: szcy(flags(MVI)),
            "C02-M6": mvi_sets_flags,
            "C02-M3": lambda v: szcy(swap_ac_cy(flags(MVI))),
            "C02-M10": lambda v: szcy(flip(flags(MVI), "S"))},
    # The address of M, given H, L, SP and PC.
    "m_addr": {"key": lambda v: ans(m_address(v), 4),
               "C02-M11": lambda v: ans(L << 8 | H, 4),
               "C02-M13": lambda v: ans(SP, 4),
               "C02-M14": lambda v: ans(PC, 4)},
}
MODELS = mixed_models("C02", TABLE, 14)
