"""C01 Instruction Formats and Addressing Modes: answer models from a table keyed by params["q"].

Byte counts come from i8085.size(); addresses add the sizes from the program's start. An addressing mode is found by
Gaonkar's rules in `mode()`; each misconception is a different rule. Named answers: the modes (`immediate`,
`register`, `direct`, `register_indirect`, `implied`); a byte list in memory is `b21_50_20` (hex, in address order);
an address is `x2006h` (ans from i8085).
"""
from sympy import Integer, Symbol

from i8085 import ans, size

from ._mix import mixed_models

REGS = {"A", "B", "C", "D", "E", "H", "L", "M", "SP", "PSW"}
IMMEDIATE = {"MVI", "LXI", "ADI", "ACI", "SUI", "SBI", "ANI", "ORI", "XRI", "CPI"}
DIRECT = {"LDA", "STA", "LHLD", "SHLD", "IN", "OUT"}
INDIRECT = {"LDAX", "STAX"}
IMPLIED = {"CMA", "CMC", "STC", "RLC", "RRC", "RAL", "RAR", "DAA"}
A_UNDERSTOOD = DIRECT - {"LHLD", "SHLD"} | INDIRECT | IMPLIED  # A is used but not written
OPCODE = {"LXI H": 0x21}  # Gaonkar's opcode table


def parse(line):
    op, _, rest = line.strip().upper().partition(" ")
    return op, [a.strip() for a in rest.split(",")] if rest.strip() else []


def mode(line):
    """The key: Gaonkar's addressing mode of one instruction."""
    op, args = parse(line)
    if op in IMPLIED:
        return "implied"
    if op in INDIRECT or "M" in args:
        return "register_indirect"
    if op in DIRECT:
        return "direct"
    if op in IMMEDIATE:
        return "immediate"
    return "register"


def m_memory_direct(line):
    """M5: any instruction that reads or writes memory uses direct addressing."""
    return "direct" if mode(line) in ("direct", "register_indirect") else mode(line)


def m_names_register(line):
    """M6: an instruction that names a register (or a pair) uses register addressing."""
    return "register" if set(parse(line)[1]) & REGS else mode(line)


def m_sixteen_is_address(line):
    """M4: a 16-bit number written in the instruction is always an address, so the mode is direct."""
    return "direct" if any(len(a) == 5 and a.endswith("H") for a in parse(line)[1]) else mode(line)


def m_hl_pointer(line):
    """M7: an instruction that loads HL, the memory pointer, uses register indirect addressing."""
    op, args = parse(line)
    return "register_indirect" if op == "LXI" and args[0] == "H" else mode(line)


def m_number_is_data(line):
    """M8: any number written in the instruction is the data itself: immediate."""
    op, args = parse(line)
    return "immediate" if any(a[0].isdigit() for a in args) else mode(line)


def m_swap_direct_indirect(line):
    """M11: swaps the names: takes 'direct' for an address in a pair and 'indirect' for one in the instruction."""
    return {"direct": "register_indirect", "register_indirect": "direct"}.get(mode(line), mode(line))


def m_a_understood(line):
    """M12: an instruction whose register A is not written out uses implied addressing."""
    return "implied" if parse(line)[0] in A_UNDERSTOOD else mode(line)


def m_register_bytes(line):
    """M1: each register named takes a byte of its own, on top of the true size."""
    return size(line) + len(set(parse(line)[1]) & REGS) if parse(line)[1] else size(line)


def m_sixteen_one_byte(line):
    """M2: a 16-bit operand fits in one byte, so a 3-byte instruction is taken as 2."""
    return min(size(line), 2)


def m_one_byte(_line):
    """M9: every instruction takes one byte, one memory address."""
    return 1


def total(lines, sz=size):
    return Integer(sum(sz(x) for x in lines))


def start_of(lines, n, base, sz=size):
    """The address where the n-th instruction starts, the program stored from base."""
    return ans(base + sum(sz(x) for x in lines[: n - 1]), 4)


def stored(line, high_first=False, whole_reversed=False, one_location=False):
    """The bytes of a 3-byte immediate instruction in address order, as an option id."""
    op, args = parse(line)
    value = int(args[1][:-1], 16)
    lo, hi = value & 0xFF, value >> 8
    if one_location:
        bytes_ = [f"{OPCODE[op + ' ' + args[0]]:02x}", f"{value:04x}"]
    else:
        b = [OPCODE[op + " " + args[0]], *((hi, lo) if high_first else (lo, hi))]
        if whole_reversed:
            b = [OPCODE[op + " " + args[0]], hi, lo][::-1]
        bytes_ = [f"{x:02x}" for x in b]
    return Symbol("b" + "_".join(bytes_))


Q1 = ["LDA 0C040H", "ADC M", "CPI 0D4H", "ORI 9DH", "XTHL", "LHLD 2060H"]
Q5 = ["MVI C, 05H", "LXI H, 2600H", "MOV M, C", "HLT"]
LDAX, LXI, STA = "LDAX B", "LXI H, 2050H", "STA 2400H"

TABLE = {
    # The total size of six instructions (HSC 2024: identify the 1-, 2- and 3-byte instructions).
    "total": {"key": lambda v: total(Q1),
              "C01-M1": lambda v: total(Q1, m_register_bytes),
              "C01-M2": lambda v: total(Q1, m_sixteen_one_byte),
              "C01-M9": lambda v: total(Q1, m_one_byte)},
    # The addressing mode of LDAX B (HSC 2023).
    "ldax": {"key": lambda v: Symbol(mode(LDAX)),
             "C01-M5": lambda v: Symbol(m_memory_direct(LDAX)),
             "C01-M6": lambda v: Symbol(m_names_register(LDAX)),
             "C01-M12": lambda v: Symbol(m_a_understood(LDAX))},
    # The addressing mode of LXI H, 2050H.
    "lxi": {"key": lambda v: Symbol(mode(LXI)),
            "C01-M4": lambda v: Symbol(m_sixteen_is_address(LXI)),
            "C01-M6": lambda v: Symbol(m_names_register(LXI)),
            "C01-M7": lambda v: Symbol(m_hl_pointer(LXI))},
    # The bytes of LXI H, 2050H stored from 2000H.
    "bytes": {"key": lambda v: stored(LXI),
              "C01-M3": lambda v: stored(LXI, high_first=True),
              "C01-M10": lambda v: stored(LXI, whole_reversed=True),
              "C01-M2": lambda v: stored(LXI, one_location=True)},
    # Where the 4th instruction of a program stored from 2000H starts.
    "fourth": {"key": lambda v: start_of(Q5, 4, 0x2000),
               "C01-M1": lambda v: start_of(Q5, 4, 0x2000, m_register_bytes),
               "C01-M2": lambda v: start_of(Q5, 4, 0x2000, m_sixteen_one_byte),
               "C01-M9": lambda v: start_of(Q5, 4, 0x2000, m_one_byte)},
    # The addressing mode of STA 2400H.
    "sta": {"key": lambda v: Symbol(mode(STA)),
            "C01-M8": lambda v: Symbol(m_number_is_data(STA)),
            "C01-M11": lambda v: Symbol(m_swap_direct_indirect(STA)),
            "C01-M12": lambda v: Symbol(m_a_understood(STA))},
}
MODELS = mixed_models("C01", TABLE, 12)
