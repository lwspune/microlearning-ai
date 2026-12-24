"""C03 Classes and Objects: answer models from a table keyed by params["q"].

Program outputs are re-computed by simulating each C++ program in Python (`Obj` copies on pass by value, a static member
is one shared cell); each misconception is a different simulation rule. Copy counts are counted from the class's members.
Named answers: the lines rejected (`rejects_len`), a definition header (`hdr_scope`), a copy count
(`copies_3_1`), a statement about friends (`friend_nonmember_private`), a compile error (`error_private_other`).
"""
import copy

from sympy import Integer, Symbol

from ._mix import mixed_models


# Q1: the access errors. Each line that uses a member, in program order:
# (line id, member, its section ("default" = before any label), where it is used ("member" function or "main")).
Q1_LINES = [
    ("inset_len", "len", "default", "member"),   # len = a;  inside set()
    ("wid", "wid", "public", "main"),            # b.wid = 4;
    ("set", "set", "public", "main"),            # b.set(5);
    ("len", "len", "default", "main"),           # b.len = 6;
]
DATA = {"wid", "len"}


def q1(default="private", data_always_private=False, hidden_from_members=False):
    """The set of lines the compiler rejects, under one set of access rules, as an option id."""
    bad = []
    for line, member, section, where in Q1_LINES:
        sec = default if section == "default" else section
        if data_always_private and member in DATA:   # M2: a data member is private whatever its label
            sec = "private"
        if sec == "private" and (where == "main" or hidden_from_members):   # M3: hidden from members too
            bad.append(line)
    return Symbol("rejects_" + ("_".join(bad) or "none"))


# Q2 and Q6: simulate the programs.
class Item:
    """class item { static int count; public: void add() { count++; } int get() { return count; } };"""

    def __init__(self, shared, per_object):
        self.shared, self.per_object = shared, per_object
        self.own = {"count": per_object}

    def add(self):
        if self.per_object is not None:
            self.own["count"] += 1
        else:
            self.shared["count"] += 1

    def get(self):
        return self.own["count"] if self.per_object is not None else self.shared["count"]


def q2(rule):
    """item a, b, c; a.add(); b.add(); c.add(); a.add(); cout << b.get();  with  int item::count;"""
    if rule == "garbage":                 # M5: count was given no value, so it holds garbage
        return Symbol("unpredictable")
    shared = {"count": 0}                 # a static member is zero-initialised by its definition
    per_object = 0 if rule == "per_object" else None   # M4: each object has its own count, starting at 0
    a, b, c = (Item(shared, per_object) for _ in range(3))
    objs = (a, b, c)
    for obj in (a, b, c, a):
        obj.add()
    if rule == "counts_objects":          # M6: a static member counts the objects created
        return Integer(len(objs))
    return Integer(b.get())


class Acct:
    """class acct { int bal; public: void put(int); void add(acct a) { bal += a.bal; } int get(); };"""

    store = None  # set when all objects share one bal (M11)

    def __init__(self):
        self.bal = 0

    def _get(self):
        return Acct.store["bal"] if Acct.store is not None else self.bal

    def _set(self, value):
        if Acct.store is not None:
            Acct.store["bal"] = value
        else:
            self.bal = value

    def put(self, x):
        self._set(x)

    def add(self, other, swap=False):
        if swap:                          # M16: the argument changes, not the object before the dot
            other._set(other._get() + self._get())
        else:
            self._set(self._get() + other._get())

    def get(self):
        return self._get()


def q6(rule):
    """acct s[3]; for i in 0..2: s[i].put(2*i + 1); s[0].add(s[2]); cout << s[0].get() + s[2].get();"""
    if rule == "no_other_private":        # M17: add may not read a.bal, another object's private data
        return Symbol("error_private_other")
    Acct.store = {"bal": 0} if rule == "shared_data" else None   # M11: all objects share one bal
    try:
        s = [Acct() for _ in range(3)]
        for i in range(3):
            s[i].put(2 * i + 1)
        if rule == "swap":
            s[0].add(s[2], swap=True)
        else:
            arg = copy.copy(s[2])         # pass by value: add gets a copy of s[2]
            s[0].add(arg)
        return Integer(s[0].get() + s[2].get())
    finally:
        Acct.store = None


# Q4: copies in memory. class book { int price, pages; public: void getdata(); void show(); };  book b1, b2, b3, b4;
def q4(rule, objects=4):
    data = objects                        # each object has its own price
    funcs = 1                             # one copy of show() shared by all
    if rule == "funcs_per_object":        # M10: each object gets its own copy of every member function
        funcs = objects
    if rule == "shared_data":             # M11: all objects share one copy of the data members
        data = 1
    if rule == "class_takes_memory":      # M12: the class declaration itself reserves a set of data members
        data = objects + 1
    return Symbol(f"copies_{data}_{funcs}")


TABLE = {
    # Which lines the compiler rejects (HSC 2023: the general form of a class; private is the default).
    "access": {"key": lambda v: q1(),
               "C03-M1": lambda v: q1(default="public"),
               "C03-M2": lambda v: q1(data_always_private=True),
               "C03-M3": lambda v: q1(hidden_from_members=True)},
    # The output of the static-member program.
    "static": {"key": lambda v: q2("key"),
               "C03-M4": lambda v: q2("per_object"),
               "C03-M5": lambda v: q2("garbage"),
               "C03-M6": lambda v: q2("counts_objects")},
    # The header that defines display() of class student outside the class (HSC 2026: scope resolution operator).
    "outside": {"key": "hdr_scope", "C03-M7": "hdr_plain", "C03-M8": "hdr_reversed", "C03-M9": "hdr_dot"},
    # Copies of price and of show() for four objects (HSC 2023: class vs object).
    "memory": {"key": lambda v: q4("key"),
               "C03-M10": lambda v: q4("funcs_per_object"),
               "C03-M11": lambda v: q4("shared_data"),
               "C03-M12": lambda v: q4("class_takes_memory")},
    # Which statement about a friend function is true.
    "friend": {"key": "friend_nonmember_private", "C03-M13": "friend_member_private",
               "C03-M14": "friend_nonmember_public", "C03-M15": "friend_public_section"},
    # The output of the array-of-objects program with an object argument.
    "array": {"key": lambda v: q6("key"),
              "C03-M16": lambda v: q6("swap"),
              "C03-M11": lambda v: q6("shared_data"),
              "C03-M17": lambda v: q6("no_other_private")},
}
MODELS = mixed_models("C03", TABLE, 17)
