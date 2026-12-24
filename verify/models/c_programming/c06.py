"""C06 Inheritance: answer models from a table keyed by params["q"].

Kinds of inheritance are classified from the class diagram's links (base, derived), each misconception a different
reading rule. What a base member becomes in a derived class is looked up from the visibility rules, each misconception
a different rule. Program outputs are re-computed by simulating the constructor and destructor calls.
Named answers: a kind (`multiple`), an access triple (`acc_none_prot_prot`), a statement (`a_inherited_hidden`),
an output (`out_ABCcba`, or a number for a digits-only output).
"""
from sympy import Integer, Symbol

from ._mix import mixed_models


# Kinds of inheritance, from the links (base, derived).
def _kinds(links):
    bases, derived = {}, {}
    for b, d in links:
        bases.setdefault(d, []).append(b)
        derived.setdefault(b, []).append(d)
    kinds = set()
    if len(links) == 1:
        kinds.add("single")
    if any(len(v) >= 2 for v in bases.values()):
        kinds.add("multiple")
    if any(len(v) >= 2 for v in derived.values()):
        kinds.add("hierarchical")
    if any(b in bases for b, _ in links):          # a base that is itself derived: a chain of two links or more
        kinds.add("multilevel")
    return kinds


def classify(links, rule="key"):
    if rule == "reversed":                          # M9: reads each link the wrong way round
        links = [(d, b) for b, d in links]
    classes = {c for link in links for c in link}
    if rule == "many_hybrid" and len(classes) > 2:  # M12: more than two classes means hybrid
        return Symbol("hybrid")
    if rule == "one_side_single":                   # M11: one class on either side means single
        if len({b for b, _ in links}) == 1 or len({d for _, d in links}) == 1:
            return Symbol("single")
    kinds = _kinds(links)
    kind = "hybrid" if len(kinds) > 1 else kinds.pop()
    if rule == "swap_multi":                        # M10: mixes up multiple and multilevel
        kind = {"multiple": "multilevel", "multilevel": "multiple"}.get(kind, kind)
    return Symbol(kind)


Q1_LINKS = [("B", "D"), ("C", "D")]                 # a derived class D with several base classes B and C
Q2_LINKS = [("A", "B"), ("A", "C")]                 # the diagram: A -> B and A -> C


# What a base member becomes in the derived class.
RANK = {"private": 0, "protected": 1, "public": 2}


def becomes(access, mode, rule="key"):
    if access == "private":
        if rule == "private_usable":                # M2: a private base member is usable in D, as D's private member
            return "private"
        if rule == "mode_for_all":                  # M3: every member takes the mode as its access
            return mode
        if rule == "mode_ignored":                  # M4: keeps its own access, private, in D
            return "private"
        return "none"                               # inherited, but not accessible in D
    if rule == "protected_hidden" and access == "protected":   # M5: protected acts as private in inheritance
        return "none"
    if rule == "mode_ignored":                      # M4: the mode changes nothing
        return access
    if rule == "mode_for_all":
        return mode
    return min(access, mode, key=RANK.get)          # the more restrictive of the two


def q3(rule):
    """class B { private: int a; protected: int b; public: int c; };  class D : protected B { ... };"""
    names = {"none": "none", "private": "priv", "protected": "prot", "public": "pub"}
    triple = [names[becomes(acc, "protected", rule)] for acc in ("private", "protected", "public")]
    return Symbol("acc_" + "_".join(triple))


def q4(rule):
    """B's private member a, in class D : public B: is it in D's objects, and who may use it by name?"""
    if rule == "not_inherited":                     # M1: private members are not inherited at all
        return Symbol("a_not_inherited")
    acc = becomes("private", "public", rule)
    if acc == "none":
        return Symbol("a_inherited_hidden")         # in every D object, but only B's own functions use it
    if acc == "private":
        return Symbol("a_derived_only")             # D's member functions may use it, main may not
    return Symbol("a_everyone")                     # D's member functions and main both may use it


# Constructor and destructor calls, simulated.
def build(cls, classes, rule, out):
    """Construct an object of cls: classes[name] = (bases in the order of the base list, bases in the initialiser list)."""
    bases, init = classes[cls]
    if rule == "derived_first":                     # M6: the derived constructor runs first, then its bases
        out.append(cls)
        for b in bases:
            build(b, classes, rule, out)
        return out
    if rule == "init_order":                        # M8: bases named in the initialiser list first, in its order
        order = list(init) + [b for b in bases if b not in init]
    elif rule == "only_called":                     # M13: a base constructor runs only if the derived one calls it
        order = list(init)
    else:                                           # the order of the base list, whatever the initialiser list says
        order = list(bases)
    for b in order:
        build(b, classes, rule, out)
    out.append(cls)
    return out


Q5 = {"A": ([], []), "B": (["A"], []), "C": (["B"], [])}   # class B : public A; class C : public B;  C obj;
Q6 = {"P": ([], []), "Q": ([], []), "R": (["Q", "P"], ["P"])}   # class R : public Q, public P { R() : P() ... };
Q6_PRINTS = {"P": "1", "Q": "2", "R": "3"}


def q5(rule):
    built = build("C", Q5, rule, [])
    destroyed = built if rule == "same_order" else built[::-1]   # M7: destructors in the constructors' order
    return Symbol("out_" + "".join(built) + "".join(c.lower() for c in destroyed))


def q6(rule):
    return Integer("".join(Q6_PRINTS[c] for c in build("R", Q6, rule, [])))


TABLE = {
    # HSC 2026 March: a derived class with several base classes.
    "kind_desc": {"key": lambda v: classify(Q1_LINKS),
                  "C06-M9": lambda v: classify(Q1_LINKS, "reversed"),
                  "C06-M10": lambda v: classify(Q1_LINKS, "swap_multi"),
                  "C06-M11": lambda v: classify(Q1_LINKS, "one_side_single")},
    # HSC 2026 March (iv): A -> B and A -> C.
    "kind_diagram": {"key": lambda v: classify(Q2_LINKS),
                     "C06-M9": lambda v: classify(Q2_LINKS, "reversed"),
                     "C06-M11": lambda v: classify(Q2_LINKS, "one_side_single"),
                     "C06-M12": lambda v: classify(Q2_LINKS, "many_hybrid")},
    # The access table, protected derivation.
    "table": {"key": lambda v: q3("key"),
              "C06-M2": lambda v: q3("private_usable"),
              "C06-M4": lambda v: q3("mode_ignored"),
              "C06-M5": lambda v: q3("protected_hidden")},
    # A private base member under public derivation.
    "private": {"key": lambda v: q4("key"),
                "C06-M1": lambda v: q4("not_inherited"),
                "C06-M2": lambda v: q4("private_usable"),
                "C06-M3": lambda v: q4("mode_for_all")},
    # Multilevel chain: constructors and destructors printing letters.
    "ctor_chain": {"key": lambda v: q5("key"),
                   "C06-M6": lambda v: q5("derived_first"),
                   "C06-M7": lambda v: q5("same_order"),
                   "C06-M13": lambda v: q5("only_called")},
    # Multiple inheritance: the order of the base list against the initialiser list.
    "ctor_multiple": {"key": lambda v: q6("key"),
                      "C06-M6": lambda v: q6("derived_first"),
                      "C06-M8": lambda v: q6("init_order"),
                      "C06-M13": lambda v: q6("only_called")},
}
MODELS = mixed_models("C06", TABLE, 13)


if __name__ == "__main__":
    for q, row in TABLE.items():
        print(q, {m: str(f(None)) for m, f in row.items()})
