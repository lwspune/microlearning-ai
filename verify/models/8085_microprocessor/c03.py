"""C03 Machine Cycles and Timing: answer models from a table keyed by params["q"].

An instruction's machine cycles come from Gaonkar's instruction table (CYCLES); its byte count comes from
i8085's size(). T-states: an opcode fetch takes 4 (for the instructions here), every other machine cycle 3.
Times are in microseconds: T-states / f, with f in MHz. Named answers: "of_mr_mr_mr" lists the machine cycles
(OF opcode fetch, MR memory read, MW memory write).
"""
from sympy import Rational, Symbol

from i8085 import size

from ._mix import mixed_models

T = {"OF": 4, "MR": 3, "MW": 3, "IOR": 3, "IOW": 3}

# Gaonkar, Appendix (instruction set): the machine cycles of each instruction, in order.
CYCLES = {
    "MOV": ["OF"],                       # MOV r1, r2
    "MVI": ["OF", "MR"],                 # MVI r, data
    "MVI M": ["OF", "MR", "MW"],         # MVI M, data
    "LXI": ["OF", "MR", "MR"],
    "LDA": ["OF", "MR", "MR", "MR"],
    "STA": ["OF", "MR", "MR", "MW"],
}


def kind(line):
    op = line.split()[0].upper()
    return "MVI M" if op == "MVI" and line.split()[1].upper().startswith("M") else op


def cycles(line):
    c = CYCLES[kind(line)]
    assert c.count("OF") + c.count("MR") >= size(line)  # every byte of the instruction is read in its own cycle
    return c


def by_bytes(line):
    """M4: one machine cycle per byte, the opcode fetch and a memory read for each further byte."""
    return ["OF"] + ["MR"] * (size(line) - 1)


def no_fetch(line):
    """M6: the opcode fetch left out."""
    return [c for c in cycles(line) if c != "OF"]


def wrong_direction(line):
    """M8: the data cycle named the wrong way round (a read for a write, a write for a read)."""
    c = cycles(line)
    return c[:-1] + [{"MR": "MW", "MW": "MR"}[c[-1]]]


def tstates(cs):
    return sum(T[c] for c in cs)


def four_each(cs):
    """M5: every machine cycle given 4 T-states, like the opcode fetch."""
    return 4 * len(cs)


def name(cs):
    return Symbol("_".join(c.lower() for c in cs))


def program_time(lines, f_mhz, count):
    """Time in microseconds: the count (T-states, or what a misconception counts instead) times T = 1/f."""
    return sum(count(line) for line in lines) / Rational(f_mhz)


MVI_M = "MVI M, 2AH"
LDA = "LDA 2400H"
LXI = "LXI H, 2500H"
CRYSTAL = 4                       # MHz, at X1 and X2 (Q5)
PROGRAM = ["MVI A, 3FH", "MOV C, A", "STA 3000H"]
CLOCK = 5                         # MHz (Q6)

TABLE = {
    # The time to fetch and execute one complete instruction (HSC 2026 March: define instruction cycle).
    "term": {"key": "instruction_cycle", "C03-M2": "machine_cycle", "C03-M3": "opcode_fetch_cycle",
             "C03-M1": "t_state"},
    # T-states of MVI M, 2AH.
    "mvim": {"key": lambda v: tstates(cycles(MVI_M)),
             "C03-M4": lambda v: tstates(by_bytes(MVI_M)),
             "C03-M5": lambda v: four_each(cycles(MVI_M)),
             "C03-M6": lambda v: tstates(no_fetch(MVI_M))},
    # The machine cycles of LDA 2400H, in order.
    "lda": {"key": lambda v: name(cycles(LDA)),
            "C03-M8": lambda v: name(wrong_direction(LDA)),
            "C03-M4": lambda v: name(by_bytes(LDA)),
            "C03-M6": lambda v: name(no_fetch(LDA))},
    # What AD7-AD0 carry in T2 and T3 of an opcode fetch.
    "ad_bus": {"key": "opcode_in", "C03-M8": "opcode_out", "C03-M9": "address_low_held",
               "C03-M3": "opcode_and_operands"},
    # LXI H, 2500H with a 4 MHz crystal: microseconds.
    "lxi_time": {"key": lambda v: program_time([LXI], Rational(CRYSTAL, 2), lambda s: tstates(cycles(s))),
                 "C03-M7": lambda v: program_time([LXI], CRYSTAL, lambda s: tstates(cycles(s))),
                 "C03-M1": lambda v: program_time([LXI], Rational(CRYSTAL, 2), lambda s: len(cycles(s))),
                 "C03-M5": lambda v: program_time([LXI], Rational(CRYSTAL, 2), lambda s: four_each(cycles(s)))},
    # MVI A, 3FH; MOV C, A; STA 3000H at a 5 MHz clock: microseconds.
    "program": {"key": lambda v: program_time(PROGRAM, CLOCK, lambda s: tstates(cycles(s))),
                "C03-M4": lambda v: program_time(PROGRAM, CLOCK, lambda s: tstates(by_bytes(s))),
                "C03-M5": lambda v: program_time(PROGRAM, CLOCK, lambda s: four_each(cycles(s))),
                "C03-M1": lambda v: program_time(PROGRAM, CLOCK, lambda s: len(cycles(s)))},
}
MODELS = mixed_models("C03", TABLE, 9)
