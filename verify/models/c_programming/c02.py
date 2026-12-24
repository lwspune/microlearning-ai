"""C02 C++ Tokens, Data Types and Operators: answer models from a table keyed by params["q"].

Every computed answer evaluates the item's C++ in Python under C++ rules (cdiv truncates toward zero, cmod takes
the sign of the dividend, as standard C++ fixes since C++11), and each misconception re-runs it under its wrong rule.
An output is a named answer, out_<printed values>, with "-" as m and "." as p: "-4.83333 -5" is out_m4p83333_m5.
"negdiv": int p = -29, q = 6; cout << p / q << " " << p % q;  M1 keeps the fraction, M2 floors (Python's rule),
          M3 makes the remainder positive.
"prec": cout << 7 + 12 % 5 * 3 - 8 / 3;  M4 works left to right ignoring precedence, M5 puts * above %, M1 keeps
        the fraction of 8 / 3.
"sizeof": Turbo C++ sizes (char 1, int 2, double 8); M12 takes double as 4 bytes, M13 char as 2, M14 counts bits.
"incdec": int m = 5, n; n = ++m * 2; n = n - m--; n = n + m; cout << m << " " << n;  M6 runs postfix as prefix, M7 prefix as
          postfix, M8 drops a postfix change once its old value is used.
"average": int a = 4, b = 6, c = 7; which statement stores the true average 17/3 in float avg (each statement is
           evaluated below; the key is the only one that gives 17/3).
"ident": which name is a valid identifier, under the naming rules; each misconception relaxes one rule.
"""
import re

from sympy import Integer, Rational, Symbol

from ._mix import mixed_models


def cdiv(a, b):
    """C++ integer division: the quotient truncated toward zero."""
    q = abs(a) // abs(b)
    return q if (a >= 0) == (b >= 0) else -q


def cmod(a, b):
    """C++ %: a - (a / b) * b, so the remainder takes the dividend's sign."""
    return a - b * cdiv(a, b)


def shown(x):
    """What cout prints for a value with its default precision (6 significant digits, like %g)."""
    if isinstance(x, int):
        return str(x)
    return format(float(x), ".6g")


def out(*vals):
    return Symbol("out_" + "_".join(shown(v).replace("-", "m").replace(".", "p") for v in vals))


# negdiv: int p = -29, q = 6.
P, Q = -29, 6


def _negdiv_key(v):
    return out(cdiv(P, Q), cmod(P, Q))


def _negdiv_decimal(v):          # M1: int / int keeps the fraction
    return out(Rational(P, Q), cmod(P, Q))


def _negdiv_floor(v):            # M2: rounds the quotient down and makes the remainder 0..q-1
    return out(P // Q, P % Q)


def _negdiv_positive(v):         # M3: truncates the quotient but gives the remainder without its sign
    return out(cdiv(P, Q), abs(cmod(P, Q)))


# prec: 7 + 12 % 5 * 3 - 8 / 3.
def _prec_key(v):                # * / % first, left to right; then + -, left to right
    return out(7 + cmod(12, 5) * 3 - cdiv(8, 3))


def _prec_left(v):               # M4: strictly left to right
    return out(cdiv(cmod(7 + 12, 5) * 3 - 8, 3))


def _prec_times_first(v):        # M5: * before %, so 12 % (5 * 3)
    return out(7 + cmod(12, 5 * 3) - cdiv(8, 3))


def _prec_decimal(v):            # M1: 8 / 3 keeps its fraction
    return out(7 + cmod(12, 5) * 3 - Rational(8, 3))


# sizeof: char grade, int marks, double avg on Turbo C++.
TURBO = {"char": 1, "int": 2, "double": 8}


def _size(sizes, unit=1):
    return Integer(unit * (sizes["char"] + sizes["int"] + sizes["double"]))


# incdec: int m = 5, n; n = ++m * 2; n = n - m--;
def _incdec(prefix, postfix):
    """prefix/postfix: how the student runs ++m and m--: "pre" changes first, "post" uses the old value first,
    "lost" uses the old value and never changes the variable."""
    m = 5
    if prefix == "pre":
        m += 1
        n = m * 2
    else:
        n = m * 2
        m += 1
    if postfix == "post":
        n = n - m
        m -= 1
    elif postfix == "pre":
        m -= 1
        n = n - m
    else:
        n = n - m
    n = n + m
    return out(m, n)


# average: int a = 4, b = 6, c = 7; float avg = ...
A, B, C = 4, 6, 7
STATEMENTS = {
    "int_division": Integer(cdiv(A + B + C, 3)),           # (a + b + c) / 3
    "divide_by_3_0": Rational(A + B + C, 3),               # (a + b + c) / 3.0
    "no_brackets": A + B + Rational(C, 3),                 # a + b + c / 3.0
    "cast_after": Integer(cdiv(A + B + C, 3)),             # float((a + b + c) / 3)
}
TRUE_AVERAGE = Rational(A + B + C, 3)


def _average_key(v):
    right = [s for s, val in STATEMENTS.items() if val == TRUE_AVERAGE]
    if len(right) != 1:
        raise ValueError(f"expected one statement giving the true average, got {right}")
    return Symbol(right[0])


# ident: the naming rules (letters, digits, _; not starting with a digit; not a keyword).
KEYWORDS = {"class", "int", "float", "char", "double", "if", "else", "while", "for", "return", "void"}
NAMES = ["roll_no2", "2nd_roll", "roll-no", "class"]


def _valid(name, digit_start=False, hyphen=False, keyword=False):
    first = r"[A-Za-z_0-9]" if digit_start else r"[A-Za-z_]"
    rest = r"[A-Za-z_0-9-]*" if hyphen else r"[A-Za-z_0-9]*"
    if not re.fullmatch(first + rest, name):
        return False
    return keyword or name not in KEYWORDS


def _ident(**relaxed):
    """The name a student picks: valid under the rules they hold; for a misconception, the one name that only
    their relaxed rule lets through."""
    ok = [n for n in NAMES if _valid(n)]
    if relaxed:
        ok = [n for n in NAMES if _valid(n, **relaxed) and not _valid(n)]
    if len(ok) != 1:
        raise ValueError(f"expected one name, got {ok}")
    return Symbol("id_" + re.sub(r"\W", "_", ok[0]))


TABLE = {
    "negdiv": {"key": _negdiv_key, "C02-M1": _negdiv_decimal, "C02-M2": _negdiv_floor, "C02-M3": _negdiv_positive},
    "prec": {"key": _prec_key, "C02-M4": _prec_left, "C02-M5": _prec_times_first, "C02-M1": _prec_decimal},
    "sizeof": {"key": lambda v: _size(TURBO), "C02-M12": lambda v: _size({**TURBO, "double": 4}),
               "C02-M13": lambda v: _size({**TURBO, "char": 2}), "C02-M14": lambda v: _size(TURBO, 8)},
    "incdec": {"key": lambda v: _incdec("pre", "post"), "C02-M6": lambda v: _incdec("pre", "pre"),
               "C02-M7": lambda v: _incdec("post", "post"), "C02-M8": lambda v: _incdec("pre", "lost")},
    "average": {"key": _average_key, "C02-M9": "int_division", "C02-M10": "no_brackets", "C02-M11": "cast_after"},
    "ident": {"key": lambda v: _ident(), "C02-M15": lambda v: _ident(digit_start=True),
              "C02-M16": lambda v: _ident(hyphen=True), "C02-M17": lambda v: _ident(keyword=True)},
}
MODELS = mixed_models("C02", TABLE, 17)
