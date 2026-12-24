"""C07 Polymorphism and Operator Overloading: answer models from a table keyed by params["q"].

Named answers come straight from the table. The two program items are traced in Python, each misconception
re-running the program under its wrong rule:
"incr":    class counter { int n; ... }; operator++() adds 1 to n and returns *this; operator++(int) saves a copy,
           adds 1 to n and returns the copy.  counter c, d; c.set(5); d = c++; cout << d.get() << " ";
           d = ++c; cout << d.get() << " " << c.get();
           M11 sends c++ to operator++() too, M12 swaps the two forms, M13 drops the change made by c++.
"virtual": class base { void who() prints B; virtual void say() prints b; };
           class kid : public base { void who() prints K; void say() prints k; };
           kid k; base *p = &k; p->who(); p->say(); k.who();
           M2 lets the object decide every call, M3 lets the pointer's type decide every call, M4 swaps the
           two rules (virtual by the pointer's type, plain by the object).
An output is a named answer out_<printed text>, with a space as _: "5 7 7" is out_5_7_7.
"""
from sympy import Symbol

from ._mix import mixed_models


def out(text):
    return Symbol("out_" + text.replace(" ", "_"))


# incr: the counter program.
class Counter:
    def __init__(self, n=None):
        self.n = n

    def copy(self):
        return Counter(self.n)

    def prefix(self):           # counter operator++() { n = n + 1; return *this; }
        self.n += 1
        return self.copy()

    def postfix(self):          # counter operator++(int) { counter old = *this; n = n + 1; return old; }
        old = self.copy()
        self.n += 1
        return old

    def postfix_lost(self):     # M13: the old value is used and the change never happens
        return self.copy()


def incr(rule="key"):
    """rule picks the function each call runs: c++ first, then ++c."""
    calls = {
        "key": ("postfix", "prefix"),
        "no_dummy": ("prefix", "prefix"),        # M11: c++ has no int written, so it calls operator++()
        "swapped": ("prefix", "postfix"),        # M12: takes operator++(int) for the prefix form
        "lost": ("postfix_lost", "prefix"),      # M13: d = c++ copies c and the increment is lost
    }[rule]
    c = Counter(5)
    printed = []
    d = getattr(c, calls[0])()                   # d = c++;
    printed.append(d.n)                          # cout << d.get() << " ";
    d = getattr(c, calls[1])()                   # d = ++c;
    printed += [d.n, c.n]                        # cout << d.get() << " " << c.get();
    return out(" ".join(str(x) for x in printed))


# virtual: the base / kid program.
CLASSES = {
    "base": {"who": ("B", False), "say": ("b", True)},    # function: (what it prints, declared virtual)
    "kid": {"who": ("K", False), "say": ("k", False)},    # kid's say stays virtual: base declared it so
}
CALLS = [                                                 # (static type of the expression, function)
    ("base", "who"),                                      # p->who();  p is a base *
    ("base", "say"),                                      # p->say();
    ("kid", "who"),                                       # k.who();   through the object itself
]
OBJECT = "kid"                                            # what p points to, and what k is


def virtual(rule="key"):
    printed = ""
    for static, fn in CALLS:
        is_virtual = CLASSES["base"][fn][1]               # virtual in the base means virtual in kid too
        if rule == "object":                              # M2: the object's class always decides
            cls = OBJECT
        elif rule == "pointer":                           # M3: the pointer's type always decides
            cls = static
        elif rule == "swapped":                           # M4: virtual by the pointer, plain by the object
            cls = static if is_virtual else OBJECT
        else:                                             # late binding only for a virtual function
            cls = OBJECT if is_virtual else static
        printed += CLASSES[cls][fn][0]
    return out(printed)


TABLE = {
    # PYQ: ________ is a mechanism to achieve run time polymorphism.
    "runtime": {"key": "virtual_function", "C07-M1": "operator_overloading", "C07-M17": "function_overloading",
                "C07-M2": "redefine_no_virtual"},
    # Which statement about operator overloading is true?
    "rules": {"key": "precedence_kept", "C07-M5": "new_power_symbol", "C07-M6": "int_plus_redefined",
              "C07-M7": "member_two_args"},
    # Which of these operators cannot be overloaded?
    "cannot": {"key": "op_conditional", "C07-M8": "op_subscript", "C07-M9": "op_shift_left",
               "C07-M10": "op_increment"},
    # The counter program's output.
    "incr": {"key": lambda v: incr(), "C07-M11": lambda v: incr("no_dummy"), "C07-M12": lambda v: incr("swapped"),
             "C07-M13": lambda v: incr("lost")},
    # The base / kid program's output.
    "virtual": {"key": lambda v: virtual(), "C07-M2": lambda v: virtual("object"),
                "C07-M3": lambda v: virtual("pointer"), "C07-M4": lambda v: virtual("swapped")},
    # Which line of main is rejected, with shape abstract and circle defining area()?
    "abstract": {"key": "error_shape_object", "C07-M14": "error_shape_pointer", "C07-M15": "error_circle_object",
                 "C07-M16": "compiles_all"},
}
MODELS = mixed_models("C07", TABLE, 17)
