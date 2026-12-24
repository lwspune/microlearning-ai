"""Spec for the 8085 simulator the Computer Science models share (wave 5).

Expected values are the ones Gaonkar's instruction tables give.
Run: python -m unittest discover -s verify -p "test_*.py"
"""
import unittest

from sympy import Symbol

from i8085 import CPU, ans, hx, run, size


class Literals(unittest.TestCase):
    def test_reads_hex_with_h_and_decimal_without(self):
        cpu = run("MVI A, 3CH\nMVI B, 10\nHLT")
        self.assertEqual((cpu.r["A"], cpu.r["B"]), (0x3C, 10))

    def test_hx_writes_book_style_hex(self):
        self.assertEqual([hx(0x3C), hx(5), hx(0x2050, 4)], ["3CH", "05H", "2050H"])

    def test_ans_names_a_value_as_its_option_id(self):
        self.assertEqual([ans(0x3C), ans(0x2050, 4)], [Symbol("x3ch"), Symbol("x2050h")])


class DataTransfer(unittest.TestCase):
    def test_mov_mvi_and_memory_through_hl(self):
        cpu = run("LXI H, 2050H\nMVI M, 7FH\nMOV A, M\nMOV B, A\nHLT")
        self.assertEqual((cpu.mem[0x2050], cpu.r["A"], cpu.r["B"]), (0x7F, 0x7F, 0x7F))

    def test_lda_sta_lhld_shld(self):
        cpu = run("LDA 2000H\nSTA 2001H\nLHLD 2002H\nSHLD 2004H\nHLT", mem={0x2000: 0x12, 0x2002: 0x34, 0x2003: 0x56})
        self.assertEqual((cpu.mem[0x2001], cpu.r["L"], cpu.r["H"], cpu.mem[0x2004], cpu.mem[0x2005]), (0x12, 0x34, 0x56, 0x34, 0x56))

    def test_ldax_stax_and_xchg(self):
        cpu = run("LXI B, 2000H\nLDAX B\nLXI D, 2001H\nSTAX D\nLXI H, 1234H\nXCHG\nHLT", mem={0x2000: 0x99})
        self.assertEqual((cpu.mem[0x2001], cpu.pair("D"), cpu.pair("H")), (0x99, 0x1234, 0x2001))


class Arithmetic(unittest.TestCase):
    def test_add_sets_carry_zero_parity_and_auxiliary_carry(self):
        cpu = run("MVI A, 0FFH\nMVI B, 01H\nADD B\nHLT")
        self.assertEqual((cpu.r["A"], cpu.f["CY"], cpu.f["Z"], cpu.f["P"], cpu.f["AC"], cpu.f["S"]), (0, 1, 1, 1, 1, 0))

    def test_sign_and_odd_parity(self):
        cpu = run("MVI A, 70H\nADI 10H\nHLT")  # 80H: one 1-bit
        self.assertEqual((cpu.r["A"], cpu.f["S"], cpu.f["P"], cpu.f["CY"]), (0x80, 1, 0, 0))

    def test_sub_borrow_sets_carry(self):
        cpu = run("MVI A, 05H\nSUI 07H\nHLT")
        self.assertEqual((cpu.r["A"], cpu.f["CY"], cpu.f["S"]), (0xFE, 1, 1))

    def test_adc_and_sbb_use_the_carry(self):
        cpu = run("STC\nMVI A, 01H\nACI 01H\nSTC\nSBI 01H\nHLT")
        self.assertEqual(cpu.r["A"], 1)

    def test_inr_dcr_leave_carry_alone(self):
        cpu = run("STC\nMVI B, 0FFH\nINR B\nHLT")
        self.assertEqual((cpu.r["B"], cpu.f["Z"], cpu.f["CY"]), (0, 1, 1))

    def test_inx_dcx_set_no_flags(self):
        cpu = run("LXI H, 0FFFFH\nINX H\nLXI B, 0000H\nDCX B\nHLT")
        self.assertEqual((cpu.pair("H"), cpu.pair("B"), cpu.f["Z"]), (0, 0xFFFF, 0))

    def test_dad_adds_a_pair_to_hl_and_sets_only_carry(self):
        cpu = run("LXI H, 0F000H\nLXI D, 2000H\nDAD D\nHLT")
        self.assertEqual((cpu.pair("H"), cpu.f["CY"]), (0x1000, 1))

    def test_daa_adjusts_bcd(self):
        cpu = run("MVI A, 38H\nADI 45H\nDAA\nHLT")  # 38 + 45 = 83 in BCD
        self.assertEqual((cpu.r["A"], cpu.f["CY"]), (0x83, 0))
        cpu = run("MVI A, 99H\nADI 01H\nDAA\nHLT")
        self.assertEqual((cpu.r["A"], cpu.f["CY"]), (0x00, 1))


class Logic(unittest.TestCase):
    def test_ana_sets_ac_and_clears_carry(self):
        cpu = run("STC\nMVI A, 0F0H\nANI 3CH\nHLT")
        self.assertEqual((cpu.r["A"], cpu.f["CY"], cpu.f["AC"]), (0x30, 0, 1))

    def test_ora_xra_clear_carry_and_ac(self):
        cpu = run("STC\nMVI A, 0AH\nORI 50H\nXRI 0FH\nHLT")
        self.assertEqual((cpu.r["A"], cpu.f["CY"], cpu.f["AC"]), (0x55, 0, 0))

    def test_xra_a_clears_a(self):
        cpu = run("MVI A, 5AH\nXRA A\nHLT")
        self.assertEqual((cpu.r["A"], cpu.f["Z"], cpu.f["P"]), (0, 1, 1))

    def test_cmp_sets_flags_without_changing_a(self):
        less = run("MVI A, 05H\nCPI 09H\nHLT")
        same = run("MVI A, 09H\nMVI B, 09H\nCMP B\nHLT")
        self.assertEqual((less.r["A"], less.f["CY"], less.f["Z"]), (5, 1, 0))
        self.assertEqual((same.f["CY"], same.f["Z"]), (0, 1))

    def test_cma_stc_cmc(self):
        cpu = run("MVI A, 0FH\nCMA\nSTC\nCMC\nHLT")
        self.assertEqual((cpu.r["A"], cpu.f["CY"]), (0xF0, 0))

    def test_rotates(self):
        self.assertEqual(run("MVI A, 81H\nRLC\nHLT").r["A"], 0x03)
        self.assertEqual(run("MVI A, 81H\nRRC\nHLT").r["A"], 0xC0)
        cpu = run("STC\nCMC\nMVI A, 81H\nRAL\nHLT")  # CY 0 goes in, bit 7 goes out to CY
        self.assertEqual((cpu.r["A"], cpu.f["CY"]), (0x02, 1))
        cpu = run("STC\nMVI A, 80H\nRAR\nHLT")
        self.assertEqual((cpu.r["A"], cpu.f["CY"]), (0xC0, 0))


class Branches(unittest.TestCase):
    def test_counted_loop_adds_a_block(self):
        prog = """
              LXI H, 2050H
              MVI C, 04H
              XRA A
        LOOP: ADD M
              INX H
              DCR C
              JNZ LOOP
              STA 2060H
              HLT
        """
        cpu = run(prog, mem={0x2050: 1, 0x2051: 2, 0x2052: 3, 0x2053: 4})
        self.assertEqual(cpu.mem[0x2060], 10)

    def test_multiply_by_repeated_addition_with_dad(self):
        prog = """
              LHLD 2050H
              XCHG
              LDA 2052H
              LXI H, 0000H
              MOV C, A
        NEXT: DAD D
              DCR C
              JNZ NEXT
              SHLD 2053H
              HLT
        """
        cpu = run(prog, mem={0x2050: 0x0C, 0x2051: 0x00, 0x2052: 0x05})
        self.assertEqual((cpu.mem[0x2053], cpu.mem[0x2054]), (0x3C, 0x00))

    def test_conditional_jumps_on_carry_sign_parity(self):
        prog = "MVI A, 05H\nCPI 09H\nJC LESS\nMVI B, 00H\nHLT\nLESS: MVI B, 01H\nHLT"
        self.assertEqual(run(prog).r["B"], 1)
        self.assertEqual(run("MVI A, 80H\nORA A\nJM NEG\nMVI B, 0\nHLT\nNEG: MVI B, 1\nHLT").r["B"], 1)
        self.assertEqual(run("MVI A, 03H\nORA A\nJPE EVEN\nMVI B, 0\nHLT\nEVEN: MVI B, 1\nHLT").r["B"], 1)

    def test_call_ret_push_pop(self):
        prog = """
              LXI SP, 3000H
              MVI B, 11H
              MVI C, 22H
              PUSH B
              CALL SUB
              POP D
              HLT
        SUB:  MVI B, 00H
              RET
        """
        cpu = run(prog)
        self.assertEqual((cpu.pair("D"), cpu.r["B"], cpu.sp), (0x1122, 0, 0x3000))

    def test_push_psw_saves_a_and_flags(self):
        cpu = run("LXI SP, 3000H\nMVI A, 0FFH\nADI 01H\nPUSH PSW\nPOP B\nHLT")
        self.assertEqual(cpu.r["B"], 0)
        self.assertEqual(cpu.r["C"] & 0b11010101, 0b01010101)  # S Z - AC - P - CY: Z, AC, P, CY set

    def test_refuses_a_runaway_loop(self):
        with self.assertRaises(RuntimeError):
            run("LOOP: JMP LOOP", max_steps=100)

    def test_refuses_an_unknown_instruction(self):
        with self.assertRaises(ValueError):
            run("MOVE A, B\nHLT")


class Sizes(unittest.TestCase):
    def test_instruction_bytes(self):
        self.assertEqual([size(i) for i in ["MOV A, B", "MVI A, 05H", "LDA 2050H", "LXI H, 2050H", "ADD M", "ADI 05H", "JNZ LOOP", "CALL 2000H", "RLC", "IN 01H"]],
                         [1, 2, 3, 3, 1, 2, 3, 3, 1, 2])


class Program(unittest.TestCase):
    def test_cpu_starts_cleared(self):
        cpu = CPU()
        self.assertEqual((cpu.r["A"], cpu.f["CY"], cpu.sp), (0, 0, 0xFFFF))


if __name__ == "__main__":
    unittest.main()
