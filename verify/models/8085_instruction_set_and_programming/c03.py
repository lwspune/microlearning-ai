"""C03 Logical, Branch and Stack Instructions: answer models from a table keyed by params["q"].

Every value comes from i8085.run() (Gaonkar's flag rules). A misconception is run as the program the student
believes he wrote (CMP read as SUB, RAL read as RLC, JP read as JPE, ...) or with the stack rule he believes
(CPU.push / CPU.pop patched for the run). Named answers: `a4dh_z1_cy0` (A and the flags), `hl5678h_m12h` (HL and
the byte at 23FFH); a hex value is ans() from i8085 (`xc0h`, `x20feh`).
"""
from contextlib import contextmanager

from sympy import Symbol

import i8085
from i8085 import ans, run

from ._mix import mixed_models


def lines(*xs):
    return "\n".join(xs)


@contextmanager
def stack_rule(push=None, pop=None):
    """Run with a student's stack rule in place of the 8085's."""
    old = i8085.CPU.push, i8085.CPU.pop
    i8085.CPU.push, i8085.CPU.pop = push or old[0], pop or old[1]
    try:
        yield
    finally:
        i8085.CPU.push, i8085.CPU.pop = old


def push_low_first(cpu, v):
    """M9: the low byte goes in first, at SP - 1; the high byte at SP - 2 (and POP reads them back that way)."""
    cpu.sp = (cpu.sp - 1) & 0xFFFF
    cpu.mem[cpu.sp] = v & 0xFF
    cpu.sp = (cpu.sp - 1) & 0xFFFF
    cpu.mem[cpu.sp] = v >> 8 & 0xFF


def pop_high_first(cpu):
    hi = cpu.mem[cpu.sp]
    cpu.sp = (cpu.sp + 1) & 0xFFFF
    lo = cpu.mem[cpu.sp]
    cpu.sp = (cpu.sp + 1) & 0xFFFF
    return hi << 8 | lo


def push_up(cpu, v):
    """M10: the stack grows upwards: PUSH adds 2 to SP."""
    cpu.sp = (cpu.sp + 1) & 0xFFFF
    cpu.mem[cpu.sp] = v >> 8 & 0xFF
    cpu.sp = (cpu.sp + 1) & 0xFFFF
    cpu.mem[cpu.sp] = v & 0xFF


def pop_down(cpu):
    lo = cpu.mem[cpu.sp]
    cpu.sp = (cpu.sp - 1) & 0xFFFF
    hi = cpu.mem[cpu.sp]
    cpu.sp = (cpu.sp - 1) & 0xFFFF
    return hi << 8 | lo


def push_one(cpu, v):
    """M11: a pair takes one stack location, so PUSH moves SP by 1."""
    cpu.sp = (cpu.sp - 1) & 0xFFFF
    cpu.mem[cpu.sp] = v


def pop_one(cpu):
    v = cpu.mem[cpu.sp]
    cpu.sp = (cpu.sp + 1) & 0xFFFF
    return v


def pop_stay(cpu):
    """M12: POP copies the top of the stack but leaves SP where it was."""
    return cpu.mem[cpu.sp] | cpu.mem[(cpu.sp + 1) & 0xFFFF] << 8


def a_flags(cpu, flip_cy=False):
    cy = cpu.f["CY"] ^ int(flip_cy)
    return Symbol(f"a{cpu.r['A']:02x}h_z{cpu.f['Z']}_cy{cy}")


def a_cy(cpu, cy=None):
    return Symbol(f"a{cpu.r['A']:02x}h_cy{cpu.f['CY'] if cy is None else cy}")


def hl_m(cpu, at=0x23FF):
    return Symbol(f"hl{cpu.pair('H'):04x}h_m{cpu.mem[at]:02x}h")


# Q1 (HSC 2023, numbers changed): ORA B then CMA, A = 3CH and B = 0FH.
Q1 = lines("MVI A, 3CH", "MVI B, 0FH", "ORA B", "CMA", "HLT")
# Q2 (HSC 2024): A = FFH, C = 4DH; XRA A, ADD C, CPI 4DH.
Q2 = lines("MVI A, 0FFH", "MVI C, 4DH", "XRA A", "ADD C", "CPI 4DH", "HLT")
# Q3: A = 14H; STC, RAL, RAL.
Q3 = lines("MVI A, 14H", "STC", "RAL", "RAL", "HLT")
# Q4: SP after two pushes and a pop.
Q4 = lines("LXI SP, 2100H", "PUSH B", "PUSH PSW", "POP H", "HLT")
# Q5: PUSH B, then XTHL.
Q5 = lines("LXI SP, 2400H", "LXI H, 1234H", "LXI B, 5678H", "LXI D, 9ABCH", "PUSH B", "XTHL", "HLT")
# M14: XTHL with H paired to the byte at SP and L to SP + 1 (swap H and L either side of a true XTHL).
XTHL_SWAPPED = lines("MOV A, H", "MOV H, L", "MOV L, A", "XTHL", "MOV A, H", "MOV H, L", "MOV L, A")
# Q6 (HSC 2024 list of conditional jumps): which value reaches C.
Q6 = lines("MVI A, 52H", "CPI 3FH", "JC LESS", "JP PLUS", "MVI C, 01H", "HLT",
           "LESS: MVI C, 00H", "HLT", "PLUS: MOV C, A", "HLT")


def q1_twos(v):
    """M4: CMA read as negation: complement, then add 1."""
    return ans(run(Q1.replace("CMA", "CMA\nINR A")).r["A"])


def q3_cy_kept(v):
    """M8: the bits of A rotate through as RAL says, but CY stays 1 (as STC left it) throughout."""
    return a_cy(run(Q3.replace("RAL\nRAL", "RAL\nSTC\nRAL")), cy=1)


def q4_sp(push=None, pop=None):
    with stack_rule(push, pop):
        return ans(run(Q4).sp, 4)


def q5(push=None, pop=None, program=Q5):
    with stack_rule(push, pop):
        return hl_m(run(program))


TABLE = {
    # A after ORA B, CMA (A = 3CH, B = 0FH).
    "orcma": {"key": lambda v: ans(run(Q1).r["A"]),
              "C03-M3": lambda v: ans(run(Q1.replace("ORA B", "XRA B")).r["A"]),
              "C03-M4": q1_twos,
              "C03-M5": lambda v: ans(run(Q1.replace("CMA", "CMC")).r["A"])},
    # A, Z and CY after XRA A, ADD C, CPI 4DH (A = FFH, C = 4DH).
    "cpi": {"key": lambda v: a_flags(run(Q2)),
            "C03-M1": lambda v: a_flags(run(Q2.replace("CPI 4DH", "SUI 4DH"))),
            "C03-M2": lambda v: a_flags(run(Q2), flip_cy=True),
            "C03-M3": lambda v: a_flags(run(Q2.replace("XRA A", "ORA A")))},
    # A and CY after STC, RAL (A = 14H).
    "ral": {"key": lambda v: a_cy(run(Q3)),
            "C03-M6": lambda v: a_cy(run(Q3.replace("RAL", "RLC"))),
            "C03-M7": lambda v: a_cy(run(Q3.replace("RAL", "RAR"))),
            "C03-M8": q3_cy_kept},
    # SP after LXI SP, 2100H; PUSH B; PUSH PSW; POP H.
    "sp": {"key": lambda v: q4_sp(),
           "C03-M10": lambda v: q4_sp(push_up, pop_down),
           "C03-M11": lambda v: q4_sp(push_one, pop_one),
           "C03-M12": lambda v: q4_sp(pop=pop_stay)},
    # HL and the byte at 23FFH after PUSH B, XTHL.
    "xthl": {"key": lambda v: q5(),
             "C03-M9": lambda v: q5(push_low_first, pop_high_first),
             "C03-M13": lambda v: q5(program=Q5.replace("XTHL", "XCHG")),
             "C03-M14": lambda v: q5(program=Q5.replace("XTHL", XTHL_SWAPPED))},
    # The value that reaches C (A = 52H, CPI 3FH, JC, JP).
    "jump": {"key": lambda v: ans(run(Q6).r["C"]),
             "C03-M1": lambda v: ans(run(Q6.replace("CPI 3FH", "SUI 3FH")).r["C"]),
             "C03-M2": lambda v: ans(run(Q6.replace("JC LESS", "JNC LESS")).r["C"]),
             "C03-M15": lambda v: ans(run(Q6.replace("JP PLUS", "JPE PLUS")).r["C"])},
}
MODELS = mixed_models("C03", TABLE, 15)

# The hook and the worked example, run the same way (their values in the text come from these).
HOOK_SUB = lines("MVI A, 25H", "MVI B, 25H", "SUB B", "HLT")
HOOK_CMP = lines("MVI A, 25H", "MVI B, 25H", "CMP B", "HLT")
WORKED = lines("MVI A, 7BH", "ANI 0FH", "CPI 0AH", "JC DIGIT", "MVI C, 00H", "HLT", "DIGIT: MOV C, A", "HLT")
# Slide and figure values (9AH with 36H, the masks, CMA of 5DH, PUSH D from 2600H), run the same way.
SLIDES = {p: lines("MVI A, 9AH", p) for p in ("ANI 36H", "ORI 36H", "XRI 36H", "ANI 0FH", "ANI 0F0H", "ORI 01H", "XRI 80H")}
SLIDES["CMA"] = lines("MVI A, 5DH", "CMA")
SLIDES["PUSH D"] = lines("LXI SP, 2600H", "LXI D, 4C19H", "PUSH D")
