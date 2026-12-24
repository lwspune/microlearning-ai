"""C04 Interrupts: answer models from a table keyed by params["q"].

Vector addresses are 8 x the interrupt's number (TRAP counts as RST 4.5), computed here, never typed in; hex values are
option ids from i8085's ans ("x0018h" shows as 0018H). SIM bytes are built from their bits and RIM bytes decoded bit by
bit, both following Gaonkar's layouts.
"""
from fractions import Fraction

from sympy import Symbol

from i8085 import ans

from ._mix import mixed_models

PRIORITY = ["TRAP", "RST 7.5", "RST 6.5", "RST 5.5", "INTR"]          # highest first
NUMBER = {"TRAP": Fraction(9, 2), "RST 7.5": Fraction(15, 2), "RST 6.5": Fraction(13, 2), "RST 5.5": Fraction(11, 2)}
ID = {"TRAP": "trap", "RST 7.5": "r75", "RST 6.5": "r65", "RST 5.5": "r55", "INTR": "intr"}


def vector(n):
    """RST n restarts at 8 x n."""
    v = 8 * Fraction(n)
    assert v.denominator == 1
    return int(v)


def decimal_as_hex(n):
    """M8: works out 8 x n in decimal and writes the digits as hex (24 becomes 0024H)."""
    return int(str(vector(n)), 16)


# ---- priority: the order a set of interrupts arriving together is served in ----
def order(names, rank):
    return Symbol("_".join(ID[x] for x in sorted(names, key=rank)))


def true_rank(x):
    return PRIORITY.index(x)


def upside_down(x):          # M1: INTR highest, TRAP lowest
    return -PRIORITY.index(x)


def by_address(x):           # M2: the higher vector address wins; INTR has none, so it comes last
    return -vector(NUMBER[x]) if x in NUMBER else 0


def rst_low_first(x):        # M3: TRAP first, then the RST inputs with the lower number first, INTR last
    return {"TRAP": 0, "RST 5.5": 1, "RST 6.5": 2, "RST 7.5": 3, "INTR": 4}[x]


TOGETHER = ["TRAP", "RST 6.5", "RST 5.5"]

# ---- SIM: the byte to load into A ----
SIM_BITS = {"SOD": 7, "SDE": 6, "R7.5": 4, "MSE": 3, "M7.5": 2, "M6.5": 1, "M5.5": 0}   # Gaonkar; D5 unused
SIM_REVERSED = {**SIM_BITS, "M7.5": 0, "M5.5": 2}                                       # M5: M7.5 at D0


def sim_byte(masked, bits=SIM_BITS, mse=1):
    """masked: the RST inputs to mask (bit 1); the rest are unmasked (bit 0). No R7.5, no serial output."""
    b = mse << bits["MSE"]
    for m in ("7.5", "6.5", "5.5"):
        if m in masked:
            b |= 1 << bits["M" + m]
    return b


UNMASK_75 = {"masked": {"6.5", "5.5"}, "unmasked": {"7.5"}}

# ---- RIM: decoding the byte it loads into A ----
RIM_BITS = {"SID": 7, "I7.5": 6, "I6.5": 5, "I5.5": 4, "IE": 3, "M7.5": 2, "M6.5": 1, "M5.5": 0}
RIM_REVERSED = {**RIM_BITS, "I7.5": 4, "I5.5": 6, "M7.5": 0, "M5.5": 2}                  # M5: 5.5 where 7.5 goes
RIM_BYTE = 0x49


def rim(byte, bits=RIM_BITS, masked_when=1):
    """The option id: the pending inputs, the IE bit and the masked inputs (M4 reads a mask bit of 1 as unmasked)."""
    bit = {k: byte >> b & 1 for k, b in bits.items()}
    pend = [m for m in ("7.5", "6.5", "5.5") if bit["I" + m]]
    mask = [m for m in ("7.5", "6.5", "5.5") if bit["M" + m] == masked_when]
    return Symbol("p" + "_".join(m.replace(".", "") for m in pend) + f"_ie{bit['IE']}_m"
                  + "_".join(m.replace(".", "") for m in mask))


# ---- accepting RST 6.5 ----
def accept(start, ie_off, addr):
    return Symbol(f"{start}{'_di' if ie_off else ''}_push_{ans(addr, 4)}{'' if ie_off else '_ie_on'}")


R65 = NUMBER["RST 6.5"]

TABLE = {
    # What the 8085 does when RST 6.5 arrives mid-instruction (enabled, unmasked).
    "accept": {"key": lambda v: accept("finish", True, vector(R65)),
               "C04-M13": lambda v: accept("stop", True, vector(R65)),
               "C04-M14": lambda v: accept("finish", False, vector(R65)),
               "C04-M8": lambda v: accept("finish", True, decimal_as_hex(R65))},
    # True of TRAP but not of RST 7.5 (from the HSC "maskable vs non-maskable" question).
    "trap": {"key": "not_masked_by_di_sim", "C04-M11": "waits_for_ei", "C04-M2": "below_rst75",
             "C04-M10": "no_vector_supplied"},
    # INTR is accepted and the device supplies RST 3 during INTA: where the 8085 goes.
    "rst3": {"key": lambda v: ans(vector(3), 4),
             "C04-M8": lambda v: ans(decimal_as_hex(3), 4),
             "C04-M9": lambda v: ans(3, 4),
             "C04-M12": lambda v: ans(0, 4)},
    # TRAP, RST 6.5 and RST 5.5 arrive together: the order they are served in.
    "priority": {"key": lambda v: order(TOGETHER, true_rank),
                 "C04-M1": lambda v: order(TOGETHER, upside_down),
                 "C04-M2": lambda v: order(TOGETHER, by_address),
                 "C04-M3": lambda v: order(TOGETHER, rst_low_first)},
    # The byte for SIM that unmasks RST 7.5 only.
    "sim": {"key": lambda v: ans(sim_byte(UNMASK_75["masked"])),
            "C04-M4": lambda v: ans(sim_byte(UNMASK_75["unmasked"])),
            "C04-M5": lambda v: ans(sim_byte(UNMASK_75["masked"], SIM_REVERSED)),
            "C04-M6": lambda v: ans(sim_byte(UNMASK_75["masked"], mse=0))},
    # RIM leaves 49H in A: what it says.
    "rim": {"key": lambda v: rim(RIM_BYTE),
            "C04-M4": lambda v: rim(RIM_BYTE, masked_when=0),
            "C04-M5": lambda v: rim(RIM_BYTE, RIM_REVERSED),
            "C04-M7": lambda v: rim(int(f"{RIM_BYTE:X}"))},   # 49H read as forty-nine, which is 31H
}
MODELS = mixed_models("C04", TABLE, 14)
