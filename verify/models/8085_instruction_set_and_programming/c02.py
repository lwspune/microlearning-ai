"""C02 Data Transfer and Arithmetic Instructions: answer models from a table keyed by params["q"].

Every key runs the item's code through i8085.run() (Gaonkar's flag rules). Each misconception is a different rule,
coded in Python on the same inputs (or run() on the instruction the student confuses it with). Named answers: a hex
value is `x47h` (ans from i8085); an instruction is `dcr_a`; a set of flags is `s_z_ac_p`; a value with CY is
`xebh_cy1`.
"""
import re

from sympy import Symbol

from i8085 import ans, run

from ._mix import mixed_models

FLAGS = ("S", "Z", "AC", "P", "CY")


def asm(code):
    """The listing as the books print it (FFFFH), with a leading 0 the assembler needs (0FFFFH)."""
    return re.sub(r"\b([A-F][0-9A-F]*H)\b", r"0\1", code)


def go(code, mem=None, regs=None):
    return run(asm(code), mem=mem, regs=regs)


# Q1 (HSC 2026 March): A = 89H, D = 58H; ADD D, then DAA.
Q1 = "ADD D\nDAA"
Q1_REGS = {"A": 0x89, "D": 0x58}


def q1_sum():
    """A and the flags after ADD D alone, the input DAA works on."""
    c = go("ADD D", regs=Q1_REGS)
    return c.r["A"], c.f


def daa_ignoring_ac():
    """M6: adds 06H only when the lower digit is over 9, never for AC."""
    v, f = q1_sum()
    v += 0x06 if (v & 0xF) > 9 else 0
    v += 0x60 if (v > 0x99 or f["CY"]) else 0
    return ans(v & 0xFF)


def daa_lower_only():
    """M7: DAA adjusts only the lower digit (06H), never the upper one."""
    v, f = q1_sum()
    v += 0x06 if ((v & 0xF) > 9 or f["AC"]) else 0
    return ans(v & 0xFF)


def daa_hex_to_decimal():
    """M8: DAA turns the binary value in A into its decimal value, written as BCD (E1H = 225, so 25H, CY = 1)."""
    v, _ = q1_sum()
    d = v % 100
    return ans((d // 10) << 4 | d % 10)


# Q2: A = 01H, BC = 0001H, HL = FFFFH, every flag 0; each instruction run alone. Which leaves Z = 1?
Q2_REGS = {"A": 0x01, "B": 0x00, "C": 0x01, "H": 0xFF, "L": 0xFF}
Q2_OPTIONS = {"dcr_a": "DCR A", "mvi_a_00h": "MVI A, 00H", "dcx_b": "DCX B", "dad_b": "DAD B"}


def q2_pick(z_after):
    """The one option a rule says leaves Z = 1; z_after(instruction, cpu after it) gives Z under that rule."""
    hits = [k for k, line in Q2_OPTIONS.items() if z_after(line, go(line, regs=Q2_REGS))]
    if len(hits) != 1:
        raise ValueError(f"rule picks {hits}")
    return Symbol(hits[0])


def z_true(line, c):
    return c.f["Z"]


def z_transfer_sets_flags(line, c):
    """M1: a data transfer that loads 00H sets Z, as an arithmetic result of 00H would."""
    return line.startswith("MVI") and c.r["A"] == 0


def z_pair_like_inr(line, c):
    """M3: DCX sets Z when the pair reaches 0000H, as DCR does for a register."""
    return line.startswith("DCX") and c.pair("B") == 0


def z_dad_like_add(line, c):
    """M9: DAD sets every flag as ADD does, so Z = 1 when HL becomes 0000H."""
    return line.startswith("DAD") and c.pair("H") == 0


# Q3: 2050H holds 3AH, 2051H holds 7CH, DE holds 4000H; LHLD 2050H, then XCHG. What does DE hold?
Q3 = "LHLD 2050H\nXCHG"
Q3_MEM = {0x2050: 0x3A, 0x2051: 0x7C}
Q3_REGS = {"D": 0x40, "E": 0x00}


def q3_key():
    return ans(go(Q3, mem=Q3_MEM, regs=Q3_REGS).pair("D"), 4)


def q3_high_first():
    """M4: LHLD loads H from the address given and L from the next one."""
    return ans(Q3_MEM[0x2050] << 8 | Q3_MEM[0x2051], 4)


def q3_like_lxi():
    """M10: LHLD puts the address itself into HL, as LXI H, 2050H would (then XCHG moves it to DE)."""
    return ans(go("LXI H, 2050H\nXCHG", regs=Q3_REGS).pair("D"), 4)


def q3_xchg_one_way():
    """M11: XCHG copies DE into HL, like a MOV, so DE keeps its old value."""
    return ans(Q3_REGS["D"] << 8 | Q3_REGS["E"], 4)


# Q4: A = 35H, B = 4AH; SUB B. What are A and CY?
Q4_REGS = {"A": 0x35, "B": 0x4A}


def with_cy(v, cy):
    return Symbol(f"x{v:02x}h_cy{int(cy)}")


def q4_key():
    c = go("SUB B", regs=Q4_REGS)
    return with_cy(c.r["A"], c.f["CY"])


def q4_no_borrow_flag():
    """M5: CY is a carry out of an addition, so a subtraction leaves it 0."""
    return with_cy(go("SUB B", regs=Q4_REGS).r["A"], 0)


def q4_larger_minus_smaller():
    """M12: the 8085 takes the larger minus the smaller, so A is positive, and CY records the swap."""
    a, b = Q4_REGS["A"], Q4_REGS["B"]
    return with_cy(abs(a - b), a < b)


def q4_b_minus_a():
    """M13: SUB B subtracts A from B, as 'subtract from B' reads, and puts the result in A."""
    a, b = Q4_REGS["A"], Q4_REGS["B"]
    return with_cy((b - a) & 0xFF, b < a)


# Q5 (HSC 2026 March): which flags can INR M change? Found by running it on every value of the byte, with CY 0 and 1.
HL_2000 = {"H": 0x20, "L": 0x00}


def changed(instr, regs_of, mem_of=lambda b: None):
    """The flags that instr changes in any run: the byte from 00H to FFH, with CY first 0 and then set by STC."""
    seen = set()
    for b in range(256):
        for pre in ("", "STC\n"):
            before = go(pre, regs=regs_of(b)).f if pre else dict.fromkeys(FLAGS, 0)
            after = go(pre + instr, mem=mem_of(b), regs=regs_of(b)).f
            seen |= {k for k in FLAGS if before[k] != after[k]}
    return seen


FLAG_SETS = {frozenset(FLAGS): "all_five", frozenset({"S", "Z", "AC", "P"}): "s_z_ac_p",
             frozenset(): "no_flag", frozenset({"Z"}): "only_z"}


def flag_set(seen):
    return Symbol(FLAG_SETS[frozenset(seen)])


def q5_key():
    return flag_set(changed("INR M", lambda b: HL_2000, lambda b: {0x2000: b}))


def q5_like_add():
    """M2: INR is an ADD of 1, so it changes CY as well (as ADI 01H does)."""
    return flag_set(changed("ADI 01H", lambda b: {"A": b}))


def q5_like_inx():
    """M14: INR, like INX, changes no flag."""
    return flag_set(changed("INX H", lambda b: {"H": b, "L": b}))


def q5_only_z():
    """M15: a counter instruction changes only Z, the flag a loop tests."""
    return flag_set({"Z"})


# Q6: HL = 9A40H, BC = 7BC5H; DAD B. What does HL hold?
Q6_REGS = {"H": 0x9A, "L": 0x40, "B": 0x7B, "C": 0xC5}


def q6_key():
    return ans(go("DAD B", regs=Q6_REGS).pair("H"), 4)


def q6_bytes_apart():
    """M16: DAD adds H to B and L to C as two separate bytes, losing the carry between them."""
    r = Q6_REGS
    return ans(((r["H"] + r["B"]) & 0xFF) << 8 | (r["L"] + r["C"]) & 0xFF, 4)


def q6_sum_in_bc():
    """M17: DAD B leaves the sum in BC, the pair it names, so HL is unchanged."""
    return ans(go("NOP", regs=Q6_REGS).pair("H"), 4)


def q6_doubles():
    """M18: 'double add' doubles HL, as DAD H does."""
    return ans(go("DAD H", regs=Q6_REGS).pair("H"), 4)


TABLE = {
    "daa": {"key": lambda v: ans(go(Q1, regs=Q1_REGS).r["A"]),
            "C02-M6": lambda v: daa_ignoring_ac(),
            "C02-M7": lambda v: daa_lower_only(),
            "C02-M8": lambda v: daa_hex_to_decimal()},
    "zero": {"key": lambda v: q2_pick(z_true),
             "C02-M1": lambda v: q2_pick(z_transfer_sets_flags),
             "C02-M3": lambda v: q2_pick(z_pair_like_inr),
             "C02-M9": lambda v: q2_pick(z_dad_like_add)},
    "lhld": {"key": lambda v: q3_key(),
             "C02-M4": lambda v: q3_high_first(),
             "C02-M10": lambda v: q3_like_lxi(),
             "C02-M11": lambda v: q3_xchg_one_way()},
    "sub": {"key": lambda v: q4_key(),
            "C02-M5": lambda v: q4_no_borrow_flag(),
            "C02-M12": lambda v: q4_larger_minus_smaller(),
            "C02-M13": lambda v: q4_b_minus_a()},
    "inr": {"key": lambda v: q5_key(),
            "C02-M2": lambda v: q5_like_add(),
            "C02-M14": lambda v: q5_like_inx(),
            "C02-M15": lambda v: q5_only_z()},
    "dad": {"key": lambda v: q6_key(),
            "C02-M16": lambda v: q6_bytes_apart(),
            "C02-M17": lambda v: q6_sum_in_bc(),
            "C02-M18": lambda v: q6_doubles()},
}
MODELS = mixed_models("C02", TABLE, 18)
