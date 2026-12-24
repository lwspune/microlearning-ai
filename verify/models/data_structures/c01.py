"""C01 Data Structures, Arrays and Records: answer models from a table keyed by params["q"].

"group", "type", "ops", "records": named answers. "loc": inputs base, w, lb, k; LOC(LA[K]) = Base + w(K - LB),
M7 drops LB, M8 drops w, M9 counts K - LB + 1 cells before LA[K]. "insert": the array after INSERT(LA, N, K, ITEM),
simulated step by step: the key moves LA[N] down to LA[K] from the last, M12 moves them from the front (each copy
overwrites the next), M13 only writes ITEM over LA[K], M14 appends ITEM at the end.
"""
from sympy import Integer, Symbol

from ._mix import mixed_models

LA = [12, 18, 27, 35, 41]   # the "insert" item's array, LA[1] to LA[5]
ITEM, K = 22, 3


def _seq(a):
    return Symbol("seq_" + "_".join(str(x) for x in a))


def _insert_key(a, k, item):
    a = a + [None]
    j = len(a) - 1              # J := N (1-based); a[j - 1] is LA[J]
    while j >= k:
        a[j] = a[j - 1]         # LA[J + 1] := LA[J]
        j -= 1
    a[k - 1] = item
    return a


def _insert_front(a, k, item):
    a = a + [None]
    for j in range(k, len(a)):  # J from K up to N: LA[J + 1] := LA[J], copying forward
        a[j] = a[j - 1]
    a[k - 1] = item
    return a


def _overwrite(a, k, item):
    a = list(a)
    a[k - 1] = item
    return a


def _loc(v, extra):
    return Integer(v["base"]) + Integer(v["w"]) * (Integer(v["k"]) - Integer(v["lb"]) + extra)


TABLE = {
    # Data items that are divided into sub-items are called.
    "group": {"key": "group_item", "C01-M1": "elementary_item", "C01-M2": "field_unit", "C01-M3": "entity"},
    # Which pair of a data structure and its type is correct.
    "type": {"key": "queue_linear", "C01-M4": "linked_list_nonlinear", "C01-M5": "tree_linear",
             "C01-M6": "stack_nonlinear"},
    # The address of LA[K].
    "loc": {"key": lambda v: _loc(v, 0),
            "C01-M7": lambda v: Integer(v["base"]) + Integer(v["w"]) * Integer(v["k"]),
            "C01-M8": lambda v: Integer(v["base"]) + Integer(v["k"]) - Integer(v["lb"]),
            "C01-M9": lambda v: _loc(v, 1)},
    # Which statement about the operations is correct.
    "ops": {"key": "traversing_each_once", "C01-M10": "searching_each_once", "C01-M11": "merging_one_file_order",
            "C01-M13": "deleting_moves_none"},
    # LA after inserting ITEM = 22 at K = 3.
    "insert": {"key": lambda v: _seq(_insert_key(LA, K, ITEM)),
               "C01-M12": lambda v: _seq(_insert_front(LA, K, ITEM)),
               "C01-M13": lambda v: _seq(_overwrite(LA, K, ITEM)),
               "C01-M14": lambda v: _seq(LA + [ITEM])},
    # Which statement about records in memory is correct.
    "records": {"key": "same_subscript_same_record", "C01-M15": "one_array_per_record",
                "C01-M16": "fields_one_type", "C01-M2": "file_is_one_entity"},
}
MODELS = mixed_models("C01", TABLE, 16)
