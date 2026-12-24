"""C02 Memory Management: answer models from a table keyed by params["q"].

Named answers for the fact items; the fit items and the address item are computed here from the item's inputs.
params["q"]:
  "internal": named. "best": inputs p1..p5 (free partitions in memory order, KB), s (the process, KB).
  "first2": inputs p1..p5, a, b (fixed partitions, one process each; a arrives, then b; the answer is b's partition).
  "address": inputs f (the frame the page table gives), pg (the page number), d (displacement), kb (page size in KB).
  "partitions": named. "virtual": named.
M2 swaps first and best fit; M4 drops the "large enough" test (best fit becomes the closest size); M5 lets a fixed
partition's leftover take another process; M6 uses worst fit's rule; M7 uses the page number as the frame number;
M9 takes 1 KB as 1000 bytes; M14 stops at the frame's start and drops the displacement. (M8 and M10 retired.)"""
from sympy import Integer

from ._mix import mixed_models


def _parts(v):
    return [int(v[f"p{i}"]) for i in range(1, 6)]


def _pick(holes, size, rule, must_fit=True):
    """The (index, size) a rule picks from the free holes, given as (index, size) in memory order."""
    c = [h for h in holes if h[1] >= size] if must_fit else list(holes)
    if not c:
        raise ValueError("no hole is large enough")
    if rule == "first":
        return c[0]
    if rule == "best":
        return min(c, key=lambda h: h[1])
    if rule == "worst":
        return max(c, key=lambda h: h[1])
    if rule == "closest":
        return min(c, key=lambda h: abs(h[1] - size))
    raise ValueError(rule)


def single(rule, must_fit=True):
    def f(v):
        parts = _parts(v)
        i, _ = _pick(list(enumerate(parts)), int(v["s"]), rule, must_fit)
        return Integer(parts[i])
    return f


def second(rule, reuse=False):
    """The partition the second process gets. Fixed partitions hold one process each; with reuse, the leftover of a
    used partition is (wrongly) offered to the next process."""
    def f(v):
        parts = _parts(v)
        free = [[i, s] for i, s in enumerate(parts)]
        got = None
        for size in (int(v["a"]), int(v["b"])):
            h = _pick(free, size, rule)
            got = parts[h[0]]
            if reuse:
                h[1] -= size
            else:
                free.remove(h)
        return Integer(got)
    return f


TABLE = {
    # Wastage of memory space within a partition is called...
    "internal": {"key": "internal_fragmentation", "C02-M1": "external_fragmentation", "C02-M3": "compaction",
                 "C02-M12": "segmentation"},
    # Best fit: the partition a process of s KB gets.
    "best": {"key": single("best"), "C02-M2": single("first"), "C02-M6": single("worst"),
             "C02-M4": single("closest", must_fit=False)},
    # First fit, two processes in turn, fixed partitions: the partition the second process gets.
    "first2": {"key": second("first"), "C02-M2": second("best"), "C02-M6": second("worst"),
               "C02-M5": second("first", reuse=True)},
    # Physical address = frame number x page size + displacement.
    "address": {"key": lambda v: v["f"] * v["kb"] * 1024 + v["d"],
                "C02-M7": lambda v: v["pg"] * v["kb"] * 1024 + v["d"],
                "C02-M14": lambda v: v["f"] * v["kb"] * 1024,
                "C02-M9": lambda v: v["f"] * v["kb"] * 1000 + v["d"]},
    # The correct statement about fixed and variable partitioning.
    "partitions": {"key": "variable_leaves_holes", "C02-M1": "variable_wastes_inside", "C02-M5": "fixed_leftover_shared",
                   "C02-M3": "compaction_fixes_fixed"},
    # The correct statement about paging, segmentation and virtual memory.
    "virtual": {"key": "runs_with_some_pages", "C02-M11": "page_fault_ends_program", "C02-M12": "segments_one_size",
                "C02-M13": "pages_adjacent_frames"},
}
MODELS = mixed_models("C02", TABLE, 14)
