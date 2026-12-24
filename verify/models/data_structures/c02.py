"""C02 Searching and Sorting: answer models from a table keyed by params["q"].

Binary search follows Lipschutz's BINARY(DATA, LB, UB, ITEM, LOC) with locations from 1; bubble sort follows
BUBBLE(DATA, N). Each misconception is the same algorithm with its one wrong rule, so every MID list, array after a
pass and comparison count is computed here, never written by hand.
"""
from math import ceil

from sympy import Integer, Symbol, Tuple

from ._mix import mixed_models


def _ints(t):
    return [int(x) for x in t]


def binary_mids(data, item, rnd="int", step="minus", flip=False):
    """The MID values binary search takes, in order, and LOC (None if not found).
    rnd="up" rounds (BEG + END)/2 up; step="keep" sets END := MID / BEG := MID; flip=True moves to the wrong half."""
    data = [None] + list(data)  # locations 1..n
    beg, end = 1, len(data) - 1
    mid_of = (lambda b, e: ceil((b + e) / 2)) if rnd == "up" else (lambda b, e: (b + e) // 2)
    mids = []
    while beg <= end:
        mid = mid_of(beg, end)
        mids.append(mid)
        if data[mid] == item:
            return mids, mid
        left = item < data[mid]
        if flip:
            left = not left
        d = 0 if step == "keep" else 1
        if left:
            if end == mid - d:
                break  # END := MID changes nothing: the loop would never end
            end = mid - d
        else:
            if beg == mid + d:
                break
            beg = mid + d
    return mids, None


def binary_worst(n):
    """The most comparisons binary search makes on n sorted elements, over every ITEM present or absent."""
    data = list(range(2, 2 * n + 1, 2))
    return max(len(binary_mids(data, item)[0]) for item in range(1, 2 * n + 2))


def linear_count(data, item):
    """Comparisons linear search makes, comparing ITEM with each element in turn from the first."""
    for k, x in enumerate(data, 1):
        if x == item:
            return k
    return len(data)


def bubble_pass(a, n_unsorted, one_swap=False):
    """One pass of BUBBLE over the first n_unsorted elements; returns its comparisons."""
    comps = 0
    for ptr in range(n_unsorted - 1):
        comps += 1
        if a[ptr] > a[ptr + 1]:
            a[ptr], a[ptr + 1] = a[ptr + 1], a[ptr]
            if one_swap:
                break
    return comps


def bubble_after(data, k, one_swap=False):
    a = list(data)
    for p in range(1, k + 1):
        bubble_pass(a, len(a) - p + 1, one_swap)
    return a


def selection_after(data, k):
    a = list(data)
    for p in range(k):
        j = min(range(p, len(a)), key=lambda i: a[i])
        a[p], a[j] = a[j], a[p]
    return a


def bubble_total(n):
    """Comparisons bubble sort makes on n elements, counted by running it on a reversed array."""
    a = list(range(n, 0, -1))
    return sum(bubble_pass(a, n - p + 1) for p in range(1, n))


def T(xs):
    return Tuple(*[Integer(x) for x in xs])


def _n(v):
    return int(v["n"])


TABLE = {
    # Worst-case comparisons of linear search and of binary search on n sorted elements, as (linear, binary).
    "worst": {
        "key": lambda v: T([max(linear_count(range(_n(v)), i) for i in range(_n(v) + 1)), binary_worst(_n(v))]),
        "C02-M5": lambda v: T([_n(v), _n(v) // 2]),
        "C02-M6": lambda v: T([_n(v), _n(v)]),
        "C02-M13": lambda v: T([binary_worst(_n(v)), _n(v)]),
    },
    # The MID values, in order, of binary search for ITEM in DATA.
    "mids": {
        "key": lambda v: T(binary_mids(_ints(v["data"]), int(v["item"]))[0]),
        "C02-M2": lambda v: T(binary_mids(_ints(v["data"]), int(v["item"]), rnd="up")[0]),
        "C02-M3": lambda v: T(binary_mids(_ints(v["data"]), int(v["item"]), step="keep")[0]),
        "C02-M4": lambda v: T(binary_mids(_ints(v["data"]), int(v["item"]), flip=True)[0]),
    },
    # What binary search does on an unsorted array: run it, and name the outcome.
    "unsorted": {"key": lambda v: Symbol("not_found" if binary_mids(_ints(v["data"]), int(v["item"]))[1] is None
                                         else "found"), "C02-M1": "found_at_3", "C02-M12": "sorts_first", "C02-M6": "checks_all_seven"},
    # The array after pass k of bubble sort.
    "after_pass": {
        "key": lambda v: T(bubble_after(_ints(v["data"]), int(v["k"]))),
        "C02-M9": lambda v: T(selection_after(_ints(v["data"]), int(v["k"]))),
        "C02-M10": lambda v: T(bubble_after(_ints(v["data"]), int(v["k"]), one_swap=True)),
        "C02-M11": lambda v: T(sorted(_ints(v["data"]))),
    },
    # Comparisons bubble sort makes in all on n elements.
    "total": {
        "key": lambda v: Integer(bubble_total(_n(v))),
        "C02-M7": lambda v: Integer((_n(v) - 1) * (_n(v) - 1)),
        "C02-M8": lambda v: Integer(sum(_n(v) - k + 1 for k in range(1, _n(v)))),
        "C02-M11": lambda v: Integer(_n(v) - 1),
    },
    # The correct comparison of linear and binary search.
    "compare": {"key": "linear_any_binary_sorted", "C02-M1": "both_any", "C02-M12": "both_sorted",
                "C02-M13": "binary_any_linear_sorted"},
}
MODELS = mixed_models("C02", TABLE, 13)
