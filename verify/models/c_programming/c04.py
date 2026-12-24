"""C04 Functions, Pointers and References: answer models from a table keyed by params["q"].

Each program in an item is simulated here in Python: memory is a dict of cells, a variable or a formal argument is a
name bound to a cell, a pointer holds a cell's address, and each misconception is a different rule in the simulation.
Named answers: a program's output is `out_5_6_6` (its printed values joined by _); `no_compile_*` when the student
expects a compile error; the pointer declarations are named for what they write.
"""
from sympy import Integer, Symbol

from ._mix import mixed_models


def out(values):
    """cout's default output of each value: a double with no fraction prints without one (5.0 prints 5)."""
    shown = [str(int(v)) if float(v).is_integer() else str(v) for v in values]
    return Symbol("out_" + "_".join(shown))


# Q1: void f(int a, int &b, int *c) { a = a + 1; b = b + 1; *c = *c + 1; }, called as f(x, y, &z) with x = y = z = 5.
def call_three(value_alias=False, ref_copy=False, ptr_copy=False):
    mem = {}

    def new_cell(v):
        mem[len(mem)] = v
        return len(mem) - 1

    main = {"x": new_cell(5), "y": new_cell(5), "z": new_cell(5)}
    # call by value: a gets a cell of its own holding a copy (M1: it shares x's cell)
    a = main["x"] if value_alias else new_cell(mem[main["x"]])
    # call by reference: b is another name for y's cell (M2: a copy)
    b = new_cell(mem[main["y"]]) if ref_copy else main["y"]
    # call by address: c holds z's address, so *c is z's cell (M6, with M2's copy of y: every parameter a copy)
    c = new_cell(mem[main["z"]]) if ptr_copy else main["z"]
    mem[a] += 1
    mem[b] += 1
    mem[c] += 1
    return out([mem[main["x"]], mem[main["y"]], mem[main["z"]]])


# Q3: int a[6] stored from address 2000, an int takes 4 bytes; int *p = a; p = p + 3; the address p holds.
BASE, INT_SIZE, A3 = 2000, 4, [5, 10, 15, 20, 25, 30]


def step_address(k, byte_step=False, one_based=False, value=False):
    index = k - 1 if one_based else k          # M5: a + k is the k-th element, counted from 1
    if value:                                   # M4: p and *p mixed up, so p "holds" the element
        return Integer(A3[index])
    return Integer(BASE + index * (1 if byte_step else INT_SIZE))   # M3: one byte a step


# Q4: int a[5] = {10, 20, 30, 40, 50}; int *p = a + 1; cout << *(p + 2) << " " << *p + 2;
A4 = [10, 20, 30, 40, 50]


def array_print(one_based=False, star_late=False, moves=False):
    p = 1 - 1 if one_based else 1               # M5: a + 1 is the first element, a[0]
    first = A4[p + 2]
    if moves:                                   # M8: p + 2 moves p itself
        p += 2
    second = A4[p + 2] if star_late else A4[p] + 2   # M7: *p + 2 read as *(p + 2)
    return out([first, second])


# Q5: void f(int n) { cout << n + 1 << " "; }  void f(double d) { cout << d * 2 << " "; }  then f(2.5); f(7);
VERSIONS = [("int", lambda n: int(n) + 1), ("double", lambda d: float(d) * 2)]   # in declaration order
CALLS = [(2.5, "double"), (7, "int")]


def overload(rule="exact"):
    if rule == "count":                         # M13: versions with the same number of parameters clash
        return Symbol("no_compile_overload")
    shown = []
    for arg, kind in CALLS:
        if rule == "first":                     # M11: the first version declared takes every one-argument call
            body = VERSIONS[0][1]
        elif rule == "widest":                  # M12: the double version takes every number
            body = dict(VERSIONS)["double"]
        else:                                   # the key: the version whose parameter type matches exactly
            body = dict(VERSIONS)[kind]
        shown.append(body(arg))
    return out(shown)


# Q6: int vol(int l, int b = 2, int h = 3) { return l * b * h; }; cout << vol(5) << " " << vol(5, 4);
PARAMS, DEFAULTS = ["l", "b", "h"], {"b": 2, "h": 3}
VOL_CALLS = [(5,), (5, 4)]


def vol(args, rule="left"):
    if rule == "all_needed" and len(args) < len(PARAMS):    # M16: every parameter needs an argument
        raise RuntimeError
    bound = dict(DEFAULTS)
    if rule == "left":                          # the key: arguments fill the parameters from the left
        bound.update(zip(PARAMS, args))
    elif rule == "right":                       # M14: the first argument is l; the rest replace the last defaults
        bound["l"] = args[0]
        bound.update(zip(PARAMS[len(PARAMS) - len(args) + 1:], args[1:]))
    elif rule == "defaults_win":                # M15: a default beats a passed value
        bound.update((k, v) for k, v in zip(PARAMS, args) if k not in DEFAULTS)
    return bound["l"] * bound["b"] * bound["h"]


def vol_print(rule="left"):
    try:
        return out([vol(a, rule) for a in VOL_CALLS])
    except RuntimeError:
        return Symbol("no_compile_args")


TABLE = {
    # Q1 (HSC 2026): x, y, z after f(x, y, &z), passed by value, by reference and by address.
    "three_ways": {"key": lambda v: call_three(),
                   "C04-M1": lambda v: call_three(value_alias=True),
                   "C04-M2": lambda v: call_three(ref_copy=True),
                   "C04-M6": lambda v: call_three(ref_copy=True, ptr_copy=True)},
    # Q2 (HSC 2024): declare p as a pointer to float and point it at float x.
    "declare": {"key": "float_ptr_addr", "C04-M10": "int_ptr_addr", "C04-M4": "float_ptr_star",
                "C04-M9": "float_ref"},
    # Q3: the address in p after p = p + 3.
    "address": {"key": lambda v: step_address(3),
                "C04-M3": lambda v: step_address(3, byte_step=True),
                "C04-M5": lambda v: step_address(3, one_based=True),
                "C04-M4": lambda v: step_address(3, value=True)},
    # Q4: the output of *(p + 2) and *p + 2 with p = a + 1.
    "array": {"key": lambda v: array_print(),
              "C04-M7": lambda v: array_print(star_late=True),
              "C04-M5": lambda v: array_print(one_based=True),
              "C04-M8": lambda v: array_print(moves=True)},
    # Q5: the output of f(2.5); f(7); with f(int) and f(double).
    "overload": {"key": lambda v: overload(),
                 "C04-M11": lambda v: overload("first"),
                 "C04-M12": lambda v: overload("widest"),
                 "C04-M13": lambda v: overload("count")},
    # Q6: the output of vol(5) and vol(5, 4) with defaults b = 2, h = 3.
    "defaults": {"key": lambda v: vol_print(),
                 "C04-M14": lambda v: vol_print("right"),
                 "C04-M15": lambda v: vol_print("defaults_win"),
                 "C04-M16": lambda v: vol_print("all_needed")},
}
MODELS = mixed_models("C04", TABLE, 16)
