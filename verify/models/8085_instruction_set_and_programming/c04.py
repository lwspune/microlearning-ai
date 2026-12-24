"""C04 Writing Assembly Programs: answer models from a table keyed by params["q"].

Every value comes from i8085.run(). A misconception is run as the program the student believes he is reading:
the hex count read as decimal (M1), JZ and JNZ read the wrong way round (M2), the count taken one short (M3), JC and
JNC read the wrong way round (M4), CMP's carry read backwards (M5, the same swap after a CMP), the buggy program read
as the correct one (M6), CMP read as SUB (M7), the count taken one more (M8), SHLD's bytes read the wrong way round
(M9). A hex value is ans() from i8085
(`xf2h`, `xc1ffh` shown as C1FFH).
`check_text()` runs the hook's, the slides' and the worked example's programs and asserts the values the text states.
"""
import re

from i8085 import ans, run

from ._mix import mixed_models


def lines(*xs):
    return "\n".join(xs)


def swap(prog, a, b):
    """Swap two mnemonics everywhere (JZ <-> JNZ, JC <-> JNC)."""
    out = []
    for ln in prog.splitlines():
        m = re.match(r"(\s*(?:[A-Z_]+:\s*)?)([A-Z]+)(.*)", ln)
        if m and m.group(2) in (a, b):
            ln = m.group(1) + (b if m.group(2) == a else a) + m.group(3)
        out.append(ln)
    return "\n".join(out)


def counter(prog, f):
    """Change the count loaded by MVI C, nnH to f(the count)."""
    def sub(m):
        return f"MVI C, 0{f(m.group(1)):02X}H"
    return re.sub(r"MVI C, 0?([0-9A-F]+)H", sub, prog)


def as_decimal(digits):
    """M1: a count such as 10H read as the decimal number 10."""
    if not digits.isdigit():
        raise ValueError("the count has a hex letter")
    return int(digits, 10)


def one_more(digits):
    """M8: the loop is taken to run once more after C reaches 00H, so C + 1 passes."""
    return int(digits, 16) + 1


def one_short(digits):
    """M3: the pass that brings C to zero is taken not to run, so C - 1 passes."""
    return int(digits, 16) - 1


def b(cpu):
    return ans(cpu.r["B"])


def hl(cpu):
    return ans(cpu.pair("H"), 4)


# Q1: sum of a series with the carry counted in B.
Q1 = lines("LXI H, 2800H", "MVI C, 04H", "MVI A, 00H", "MOV B, A", "LOOP: ADD M", "JNC SKIP", "INR B",
           "SKIP: INX H", "DCR C", "JNZ LOOP", "HLT")
M1MEM = {0x2800: 0x9A, 0x2801: 0xF0, 0x2802: 0xE5, 0x2803: 0xD7}

# Q2: move a block in reverse order (HSC 2023 March ecb540a9).
Q2 = lines("LXI H, 0C20FH", "LXI D, 0C300H", "MVI C, 10H", "LOOP: MOV A, M", "STAX D", "DCX H", "INX D", "DCR C",
           "JNZ LOOP", "HLT")

# Q3: a student's largest-number program with the DCR C before the loop left out (HSC 2023 March 855c4f85).
Q3_FIXED = lines("LXI H, 23FFH", "MOV C, M", "INX H", "MOV A, M", "DCR C", "LOOP: INX H", "CMP M", "JNC SKIP",
                 "MOV A, M", "SKIP: DCR C", "JNZ LOOP", "HLT")
Q3 = Q3_FIXED.replace("MOV A, M\nDCR C\n", "MOV A, M\n", 1)
M3MEM = {0x23FF: 0x05, 0x2400: 0x3A, 0x2401: 0x8C, 0x2402: 0x17, 0x2403: 0xC5, 0x2404: 0x64, 0x2405: 0xF2}

# Q4: count the 1s of a byte with RAL (after HSC 2023 March c8736773, which counts the 0s).
Q4 = lines("LDA 2600H", "MVI C, 08H", "MVI B, 00H", "LOOP: RAL", "JNC SKIP", "INR B", "SKIP: DCR C", "JNZ LOOP",
           "MOV A, B", "STA 2601H", "HLT")
M4MEM = {0x2600: 0xB7}

# Q5: first occurrence of A2H in D600H to D60FH, its address left in HL (HSC 2024 March 765781ed).
Q5 = lines("LXI H, 0D600H", "MVI C, 10H", "MVI A, 0A2H", "LOOP: CMP M", "JZ FOUND", "INX H", "DCR C", "JNZ LOOP",
           "LXI H, 0000H", "FOUND: HLT")
# The stem gives D600H to D602H and says only D60CH and D60EH hold A2H; the other bytes are any other values.
M5MEM = dict(zip(range(0xD600, 0xD610), [0x15, 0x4B, 0x42, 0x3C, 0x7F, 0x2A, 0x91, 0x08, 0xC4, 0x5D, 0x66, 0xE3,
                                         0xA2, 0x19, 0xA2, 0x70]))

# Q6: multiply by repeated addition with DAD D (HSC 2024 March e132ffd6).
Q6 = lines("LXI H, 0C600H", "MOV E, M", "MVI D, 00H", "INX H", "MOV C, M", "LXI H, 0000H", "LOOP: DAD D",
           "DCR C", "JNZ LOOP", "SHLD 0C602H", "HLT")
M6MEM = {0xC600: 0x2A, 0xC601: 0x10}


def product_h_low(cpu):
    """M9: SHLD is taken to store H at the lower address, so the product is read (C602H)(C603H)."""
    return ans(cpu.mem[0xC602] << 8 | cpu.mem[0xC603], 4)


def product(cpu):
    return ans(cpu.mem[0xC603] << 8 | cpu.mem[0xC602], 4)


def q6_count(f):
    mem = dict(M6MEM)
    mem[0xC601] = f(f"{M6MEM[0xC601]:X}")
    return product(run(Q6, mem=mem))


def m5_hl(prog):
    return hl(run(prog, mem=M5MEM))


TABLE = {
    "series": {"key": lambda v: b(run(Q1, mem=M1MEM)),
               "C04-M2": lambda v: b(run(swap(Q1, "JZ", "JNZ"), mem=M1MEM)),
               "C04-M3": lambda v: b(run(counter(Q1, one_short), mem=M1MEM)),
               "C04-M4": lambda v: b(run(swap(Q1, "JC", "JNC"), mem=M1MEM))},
    "reverse": {"key": lambda v: hl(run(Q2)),
                "C04-M1": lambda v: hl(run(counter(Q2, as_decimal))),
                "C04-M8": lambda v: hl(run(counter(Q2, one_more))),
                "C04-M3": lambda v: hl(run(counter(Q2, one_short)))},
    "largest": {"key": lambda v: ans(run(Q3, mem=M3MEM).r["A"]),
                "C04-M2": lambda v: ans(run(swap(Q3, "JZ", "JNZ"), mem=M3MEM).r["A"]),
                "C04-M5": lambda v: ans(run(swap(Q3, "JC", "JNC"), mem=M3MEM).r["A"]),
                "C04-M6": lambda v: ans(run(Q3_FIXED, mem=M3MEM).r["A"])},
    "ones": {"key": lambda v: ans(run(Q4, mem=M4MEM).mem[0x2601]),
             "C04-M2": lambda v: ans(run(swap(Q4, "JZ", "JNZ"), mem=M4MEM).mem[0x2601]),
             "C04-M3": lambda v: ans(run(counter(Q4, one_short), mem=M4MEM).mem[0x2601]),
             "C04-M4": lambda v: ans(run(swap(Q4, "JC", "JNC"), mem=M4MEM).mem[0x2601])},
    "search": {"key": lambda v: m5_hl(Q5),
               "C04-M1": lambda v: m5_hl(counter(Q5, as_decimal)),
               "C04-M2": lambda v: m5_hl(swap(Q5, "JZ", "JNZ")),
               "C04-M7": lambda v: m5_hl(Q5.replace("CMP M", "SUB M"))},
    "multiply": {"key": lambda v: product(run(Q6, mem=M6MEM)),
                 "C04-M1": lambda v: q6_count(as_decimal),
                 "C04-M3": lambda v: q6_count(one_short),
                 "C04-M9": lambda v: product_h_low(run(Q6, mem=M6MEM))},
}
MODELS = mixed_models("C04", TABLE, 9)


# The programs the text shows outside the items: each value the text states is asserted here.
HOOK = lines("LXI H, 3000H", "MVI C, 0C8H", "LOOP: MVI M, 00H", "INX H", "DCR C", "JNZ LOOP", "HLT")
WORKED = lines("LXI H, 41FFH", "MOV C, M", "MVI B, 00H", "LOOP: INX H", "MOV A, M", "CPI 7EH", "JNZ SKIP", "INR B",
               "SKIP: DCR C", "JNZ LOOP", "INX H", "MOV M, B", "HLT")
WMEM = {0x41FF: 0x07, 0x4200: 0x3C, 0x4201: 0x7E, 0x4202: 0x7E, 0x4203: 0x29, 0x4204: 0x7E, 0x4205: 0x61,
        0x4206: 0x7E}


def check_text():
    # Hook: 200 (C8H) bytes from 3000H cleared, HL ends at 30C8H, the byte after is untouched.
    mem = {0x3000 + i: 0x55 for i in range(0xC9)}
    cpu = run(HOOK, mem=mem)
    assert all(cpu.mem[0x3000 + i] == 0 for i in range(0xC8)) and cpu.mem[0x30C8] == 0x55
    assert cpu.pair("H") == 0x30C8 and cpu.r["C"] == 0 and 0xC8 == 200
    # Slide "Counting the passes": a count of 10H moves HL from 2050H to 2060H; a count of 00H gives 256 passes.
    cpu = run(lines("LXI H, 2050H", "MVI C, 10H", "LOOP: INX H", "DCR C", "JNZ LOOP", "HLT"))
    assert cpu.pair("H") == 0x2060
    cpu = run(lines("LXI H, 2050H", "MVI C, 00H", "LOOP: INX H", "DCR C", "JNZ LOOP", "HLT"))
    assert cpu.pair("H") == 0x2050 + 256
    # Slide "Bits and complements": 5CH -> 1's complement A3H, 2's complement A4H.
    assert run(lines("MVI A, 5CH", "CMA", "HLT")).r["A"] == 0xA3
    assert run(lines("MVI A, 5CH", "CMA", "INR A", "HLT")).r["A"] == 0xA4
    # Worked example: count of 7EH in 4200H to 4206H is 04H, stored at 4207H; 7 passes.
    cpu = run(WORKED, mem=WMEM)
    assert cpu.mem[0x4207] == 0x04 and cpu.pair("H") == 0x4207 and cpu.r["C"] == 0
    # Q3's fixed program compares only the block: HL stops at 2404H.
    assert run(Q3_FIXED, mem=M3MEM).pair("H") == 0x2404
    # Q5: the correct search checks D600H to D60CH, 13 locations.
    assert run(Q5, mem=M5MEM).r["C"] == 0x10 - 12
    return True


check_text()
