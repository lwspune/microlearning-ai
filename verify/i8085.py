"""A small 8085 simulator for the Computer Science models (wave 5): runs an assembly listing and reports
registers, flags and memory, so an item's answer about a program is computed, not recalled.

Flags follow Gaonkar's instruction tables: ANA/ANI set AC and reset CY; ORA/XRA reset both; INR/DCR leave CY;
INX/DCX/DAD touch no flag but DAD's CY. A program is assembled from address 0000H; HLT, or running off its
end, stops it. `hx(n)` writes a value the way the books and papers do: "3CH", "05H", "2050H".
"""
import re
from collections import defaultdict

from sympy import Symbol

REGS = "BCDEHLMA"  # the 3-bit register codes' order; M is memory at HL
PAIRS = {"B": ("B", "C"), "D": ("D", "E"), "H": ("H", "L")}
CONDS = {"NZ": lambda f: not f["Z"], "Z": lambda f: f["Z"], "NC": lambda f: not f["CY"], "C": lambda f: f["CY"],
         "PO": lambda f: not f["P"], "PE": lambda f: f["P"], "P": lambda f: not f["S"], "M": lambda f: f["S"]}
TWO = {"MVI", "ADI", "ACI", "SUI", "SBI", "ANI", "ORI", "XRI", "CPI", "IN", "OUT"}
THREE = {"LXI", "LDA", "STA", "LHLD", "SHLD", "JMP", "CALL"} | {"J" + c for c in CONDS} | {"C" + c for c in CONDS}
ONE = {"MOV", "ADD", "ADC", "SUB", "SBB", "INR", "DCR", "INX", "DCX", "DAD", "DAA", "ANA", "ORA", "XRA", "CMP",
       "CMA", "CMC", "STC", "RLC", "RRC", "RAL", "RAR", "LDAX", "STAX", "XCHG", "PUSH", "POP", "RET", "HLT", "NOP",
       "EI", "DI", "SIM", "RIM", "PCHL", "SPHL", "XTHL"} | {"R" + c for c in CONDS}


def hx(n, width=2):
    return f"{n:0{width}X}H"


def ans(n, width=2):
    """The option id for a value shown as hx(n): 3CH is `x3ch` (give the option text="3CH")."""
    return Symbol("x" + hx(n, width).lower())


def size(line):
    """Bytes the instruction takes: 1, 2 or 3."""
    op = line.split(";")[0].strip().upper().split()[0]
    if op in THREE:
        return 3
    if op in TWO:
        return 2
    if op in ONE:
        return 1
    raise ValueError(f"unknown 8085 instruction: {op}")


def _num(tok, labels):
    tok = tok.strip().upper()
    if re.fullmatch(r"[0-9][0-9A-F]*H", tok):
        return int(tok[:-1], 16)
    if re.fullmatch(r"[0-9]+", tok):
        return int(tok)
    if tok in labels:
        return labels[tok]
    raise ValueError(f"not a number or label: {tok}")


def _parity(v):
    return int(bin(v).count("1") % 2 == 0)


class CPU:
    def __init__(self):
        self.r = {k: 0 for k in "ABCDEHL"}
        self.f = {"S": 0, "Z": 0, "AC": 0, "P": 0, "CY": 0}
        self.sp = 0xFFFF
        self.pc = 0
        self.mem = defaultdict(int)
        self.ports = defaultdict(int)  # IN reads these
        self.out = {}  # OUT writes these
        self.ie = 0

    def pair(self, p):
        if p == "SP":
            return self.sp
        hi, lo = PAIRS[p]
        return self.r[hi] << 8 | self.r[lo]

    def set_pair(self, p, v):
        v &= 0xFFFF
        if p == "SP":
            self.sp = v
        else:
            hi, lo = PAIRS[p]
            self.r[hi], self.r[lo] = v >> 8, v & 0xFF

    def get(self, reg):
        return self.mem[self.pair("H")] if reg == "M" else self.r[reg]

    def put(self, reg, v):
        if reg == "M":
            self.mem[self.pair("H")] = v & 0xFF
        else:
            self.r[reg] = v & 0xFF

    def szp(self, v):
        self.f["S"], self.f["Z"], self.f["P"] = v >> 7 & 1, int(v == 0), _parity(v)

    def add(self, b, carry=0, store=True):
        a = self.r["A"]
        total = a + b + carry
        self.f["AC"] = int((a & 0xF) + (b & 0xF) + carry > 0xF)
        self.f["CY"] = int(total > 0xFF)
        self.szp(total & 0xFF)
        if store:
            self.r["A"] = total & 0xFF

    def sub(self, b, borrow=0, store=True):
        a = self.r["A"]
        diff = a - b - borrow
        self.add((~b) & 0xFF, 1 - borrow, store=False)  # AC as the hardware's two's-complement add sets it
        self.f["CY"] = int(diff < 0)
        self.szp(diff & 0xFF)
        if store:
            self.r["A"] = diff & 0xFF

    def push(self, v):
        self.sp = (self.sp - 1) & 0xFFFF
        self.mem[self.sp] = v >> 8 & 0xFF
        self.sp = (self.sp - 1) & 0xFFFF
        self.mem[self.sp] = v & 0xFF

    def pop(self):
        lo = self.mem[self.sp]
        self.sp = (self.sp + 1) & 0xFFFF
        hi = self.mem[self.sp]
        self.sp = (self.sp + 1) & 0xFFFF
        return hi << 8 | lo

    def psw(self):
        f = self.f
        return f["S"] << 7 | f["Z"] << 6 | f["AC"] << 4 | f["P"] << 2 | 1 << 1 | f["CY"]


def assemble(program):
    """[(address, mnemonic, operands)] and {label: address}, from address 0000H."""
    code, labels, addr = [], {}, 0
    for raw in program.splitlines():
        line = raw.split(";")[0].strip().upper()
        while (m := re.match(r"([A-Z_][A-Z0-9_]*)\s*:\s*(.*)", line)):
            labels[m.group(1)] = addr
            line = m.group(2).strip()
        if not line:
            continue
        op, _, rest = line.partition(" ")
        args = [a.strip() for a in rest.split(",")] if rest.strip() else []
        code.append((addr, op, args))
        addr += size(op)
    return code, labels


def run(program, mem=None, regs=None, max_steps=100_000):
    code, labels = assemble(program)
    at = {a: i for i, (a, _, _) in enumerate(code)}
    cpu = CPU()
    cpu.mem.update(mem or {})
    for k, v in (regs or {}).items():
        cpu.r[k] = v
    i, steps = 0, 0
    while i < len(code):
        steps += 1
        if steps > max_steps:
            raise RuntimeError("program did not halt")
        addr, op, a = code[i]
        nxt = addr + size(op)
        jump = None
        n = lambda k: _num(a[k], labels)  # noqa: E731
        if op == "HLT":
            break
        elif op == "MOV":
            cpu.put(a[0], cpu.get(a[1]))
        elif op == "MVI":
            cpu.put(a[0], n(1))
        elif op == "LXI":
            cpu.set_pair(a[0], n(1))
        elif op == "LDA":
            cpu.r["A"] = cpu.mem[n(0)]
        elif op == "STA":
            cpu.mem[n(0)] = cpu.r["A"]
        elif op == "LHLD":
            cpu.r["L"], cpu.r["H"] = cpu.mem[n(0)], cpu.mem[n(0) + 1]
        elif op == "SHLD":
            cpu.mem[n(0)], cpu.mem[n(0) + 1] = cpu.r["L"], cpu.r["H"]
        elif op == "LDAX":
            cpu.r["A"] = cpu.mem[cpu.pair(a[0])]
        elif op == "STAX":
            cpu.mem[cpu.pair(a[0])] = cpu.r["A"]
        elif op == "XCHG":
            d, h = cpu.pair("D"), cpu.pair("H")
            cpu.set_pair("D", h)
            cpu.set_pair("H", d)
        elif op in ("ADD", "ADC", "ADI", "ACI"):
            b = cpu.get(a[0]) if op in ("ADD", "ADC") else n(0)
            cpu.add(b, cpu.f["CY"] if op in ("ADC", "ACI") else 0)
        elif op in ("SUB", "SBB", "SUI", "SBI"):
            b = cpu.get(a[0]) if op in ("SUB", "SBB") else n(0)
            cpu.sub(b, cpu.f["CY"] if op in ("SBB", "SBI") else 0)
        elif op in ("CMP", "CPI"):
            cpu.sub(cpu.get(a[0]) if op == "CMP" else n(0), store=False)
        elif op in ("INR", "DCR"):
            v = cpu.get(a[0])
            w = (v + (1 if op == "INR" else -1)) & 0xFF
            cpu.f["AC"] = int((v & 0xF) == 0xF) if op == "INR" else int((v & 0xF) != 0)
            cpu.szp(w)
            cpu.put(a[0], w)
        elif op in ("INX", "DCX"):
            cpu.set_pair(a[0], cpu.pair(a[0]) + (1 if op == "INX" else -1))
        elif op == "DAD":
            total = cpu.pair("H") + cpu.pair(a[0])
            cpu.f["CY"] = int(total > 0xFFFF)
            cpu.set_pair("H", total)
        elif op == "DAA":
            v, add, cy = cpu.r["A"], 0, cpu.f["CY"]
            if (v & 0xF) > 9 or cpu.f["AC"]:
                add |= 0x06
            if v > 0x99 or cy:
                add |= 0x60
                cy = 1
            cpu.add(add)
            cpu.f["CY"] = cy
        elif op in ("ANA", "ANI", "ORA", "ORI", "XRA", "XRI"):
            b = cpu.get(a[0]) if op in ("ANA", "ORA", "XRA") else n(0)
            kind = op[:2]
            v = cpu.r["A"] & b if kind == "AN" else cpu.r["A"] | b if kind == "OR" else cpu.r["A"] ^ b
            cpu.r["A"] = v
            cpu.szp(v)
            cpu.f["CY"], cpu.f["AC"] = 0, int(kind == "AN")
        elif op == "CMA":
            cpu.r["A"] ^= 0xFF
        elif op == "CMC":
            cpu.f["CY"] ^= 1
        elif op == "STC":
            cpu.f["CY"] = 1
        elif op in ("RLC", "RRC", "RAL", "RAR"):
            v, cy = cpu.r["A"], cpu.f["CY"]
            if op == "RLC":
                cy = v >> 7
                v = (v << 1 | cy) & 0xFF
            elif op == "RRC":
                cy = v & 1
                v = v >> 1 | cy << 7
            elif op == "RAL":
                cy, v = v >> 7, (v << 1 | cy) & 0xFF
            else:
                cy, v = v & 1, v >> 1 | cy << 7
            cpu.r["A"], cpu.f["CY"] = v, cy
        elif op == "JMP" or (op[0] == "J" and op[1:] in CONDS):
            if op == "JMP" or CONDS[op[1:]](cpu.f):
                jump = n(0)
        elif op == "CALL" or (op[0] == "C" and op[1:] in CONDS):
            if op == "CALL" or CONDS[op[1:]](cpu.f):
                cpu.push(nxt)
                jump = n(0)
        elif op == "RET" or (op[0] == "R" and op[1:] in CONDS):
            if op == "RET" or CONDS[op[1:]](cpu.f):
                jump = cpu.pop()
        elif op == "PUSH":
            cpu.push(cpu.r["A"] << 8 | cpu.psw() if a[0] == "PSW" else cpu.pair(a[0]))
        elif op == "POP":
            v = cpu.pop()
            if a[0] == "PSW":
                cpu.r["A"], lo = v >> 8, v & 0xFF
                cpu.f.update(S=lo >> 7 & 1, Z=lo >> 6 & 1, AC=lo >> 4 & 1, P=lo >> 2 & 1, CY=lo & 1)
            else:
                cpu.set_pair(a[0], v)
        elif op == "PCHL":
            jump = cpu.pair("H")
        elif op == "SPHL":
            cpu.sp = cpu.pair("H")
        elif op == "XTHL":
            top = cpu.pop()
            cpu.push(cpu.pair("H"))
            cpu.set_pair("H", top)
        elif op == "IN":
            cpu.r["A"] = cpu.ports[n(0)]
        elif op == "OUT":
            cpu.out[n(0)] = cpu.r["A"]
        elif op in ("EI", "DI"):
            cpu.ie = int(op == "EI")
        elif op in ("NOP", "SIM", "RIM"):
            pass
        else:
            raise ValueError(f"unknown 8085 instruction: {op}")
        if jump is None:
            i += 1
        elif jump in at:
            i = at[jump]
        else:
            raise ValueError(f"jump to {hx(jump, 4)}, which is not an instruction of the program")
        cpu.pc = code[i][0] if i < len(code) else nxt
    return cpu
