"""C05 Constructors and Destructors: answer models from a table keyed by params["q"].

Program outputs and compile results are re-computed by simulating each C++ program in Python: which constructor a
declaration calls, when each object's scope ends and in what order its destructor runs, and how arguments bind to
parameters with default values. Each misconception is a different simulation rule.
Named answers: a printed string (`out_dpcc`), a compile result (`rejects_b3`, `runs_zero`) or a statement id.
"""
from sympy import Integer, Symbol

from ._mix import mixed_models


def _out(text):
    """A printed output as an option id: out_ + the text, lower case, spaces dropped."""
    return Symbol("out_" + text.replace(" ", "").lower())


# Q2: order of construction and destruction.
# class T { int n; public: T(int x) { n = x; cout << "C" << n << " "; } ~T() { cout << "D" << n << " "; } };
# int main() { T a(1), b(2); { T c(3); } T d(4); }
Q2_PROGRAM = [("new", 1), ("new", 2), ("open",), ("new", 3), ("close",), ("new", 4)]


def q2(order="reverse", block_scope=True, auto_destroy=True):
    out = []
    scopes = [[]]                                   # main's scope, then any inner block
    for step in Q2_PROGRAM:
        if step[0] == "new":
            out.append(f"C{step[1]}")
            scopes[-1].append(step[1])
        elif step[0] == "open" and block_scope:     # M5 ignores the inner block: c lives in main's scope
            scopes.append([])
        elif step[0] == "close" and block_scope:
            _destroy(scopes.pop(), out, order, auto_destroy)
    _destroy(scopes.pop(), out, order, auto_destroy)  # main ends
    return _out(" ".join(out))


def _destroy(objs, out, order, auto_destroy):
    if not auto_destroy:                            # M6: a destructor runs only when called
        return
    for n in (reversed(objs) if order == "reverse" else objs):   # M4: in the order of creation
        out.append(f"D{n}")


# Q3: which constructor each line calls.
# class A { public: A() { cout << "D"; } A(int) { cout << "P"; } A(const A &) { cout << "C"; } };
# int main() { A p, q(5); A r(q); A s = q; p = r; }
Q3_PROGRAM = [("decl", None), ("decl", "int"), ("decl", "obj"), ("init_eq", "obj"), ("assign", "obj")]
CTOR = {None: "D", "int": "P", "obj": "C"}


def q3(no_arg_no_ctor=False, init_is_assign=False, assign_copies=False):
    out = ""
    for kind, arg in Q3_PROGRAM:
        if kind == "decl" and arg is None and no_arg_no_ctor:   # M7: A p; calls no constructor
            continue
        if kind == "init_eq" and init_is_assign:                # M8: A s = q; taken as an assignment
            continue
        if kind == "assign":                                    # p = r; creates no object
            if assign_copies:                                   # M9: assignment calls the copy constructor
                out += CTOR[arg]
            continue
        out += CTOR[arg]
    return _out(out)


# Q5: which constructors exist. class B { int k; public: B(int x) { k = x; } };
# int main() { B b1(4); B b2(b1); B b3; }
Q5_DECLARED = {"int"}
Q5_LINES = [("b1", "int"), ("b2", "copy"), ("b3", "default")]


def q5(default_always=False, default_zeroes=False, copy_needs_own=False):
    have = set(Q5_DECLARED)
    if not Q5_DECLARED or default_always or default_zeroes:   # M13/M14: a default one is always supplied
        have.add("default")
    if "copy" not in Q5_DECLARED and not copy_needs_own:       # M15: no copy constructor unless declared
        have.add("copy")
    bad = [name for name, needs in Q5_LINES if needs not in have]
    if bad:
        return Symbol("rejects_" + "_".join(bad))
    return Symbol("runs_zero" if default_zeroes else "runs_garbage")


# Q6: default arguments. class R { int l, w; public: R(int a = 1, int b = 2) { l = a; w = b; }
# int area() { return l * w; } };  int main() { R p(3), q; cout << p.area() + q.area(); }
Q6_DEFAULTS = [1, 2]
Q6_OBJECTS = [[3], []]


def q6(bind="left", all_default_not_default=False):
    total = 0
    for args in Q6_OBJECTS:
        if not args and all_default_not_default:   # M18: R q; needs a constructor with no parameters
            return Symbol("error_no_default")
        vals = list(Q6_DEFAULTS)
        if bind == "left":                         # arguments fill parameters from the left
            vals[:len(args)] = args
        elif bind == "right":                      # M17: one argument fills the last parameter
            if args:
                vals[len(vals) - len(args):] = args
        # bind == "defaults": M16, the default values are used whatever is passed
        total += vals[0] * vals[1]
    return Integer(total)


TABLE = {
    # Which statement about constructors and destructors is true (HSC 2024: rules for a constructor).
    "rules": {"key": "ctor_name_args", "C05-M1": "ctor_void", "C05-M2": "ctor_called",
              "C05-M3": "dtor_overloaded"},
    # The output: construction in order, destruction in reverse at each block's end.
    "order": {"key": lambda v: q2(),
              "C05-M4": lambda v: q2(order="forward"),
              "C05-M5": lambda v: q2(block_scope=False),
              "C05-M6": lambda v: q2(auto_destroy=False)},
    # The output: which constructor each line calls.
    "which": {"key": lambda v: q3(),
              "C05-M7": lambda v: q3(no_arg_no_ctor=True),
              "C05-M8": lambda v: q3(init_is_assign=True),
              "C05-M9": lambda v: q3(assign_copies=True)},
    # Why the copy constructor takes a reference.
    "copyref": {"key": "ref_endless_copy", "C05-M10": "ref_speed_only", "C05-M11": "ref_change_original",
                "C05-M12": "ref_destroy_original"},
    # What happens when B declares only B(int).
    "supplied": {"key": lambda v: q5(),
                 "C05-M13": lambda v: q5(default_always=True),
                 "C05-M14": lambda v: q5(default_zeroes=True),
                 "C05-M15": lambda v: q5(copy_needs_own=True)},
    # The output with default arguments.
    "defaults": {"key": lambda v: q6(),
                 "C05-M16": lambda v: q6(bind="defaults"),
                 "C05-M17": lambda v: q6(bind="right"),
                 "C05-M18": lambda v: q6(all_default_not_default=True)},
}
MODELS = mixed_models("C05", TABLE, 18)
