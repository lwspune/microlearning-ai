"""C03 Linked Lists: answer models from a table keyed by params["q"].

Lists follow Lipschutz's parallel arrays INFO and LINK with NULL = 0, so every computed answer comes from running
the list operations on the item's arrays, never from a value written by hand.
"third": INFO of the 3rd node of the Q2 list, by traversal from START; M2 reads INFO[3] by subscript, M3 starts the
traversal at location 1, M4 follows LINK three times.
"avail": AVAIL after INSFIRST takes a node (NEW := AVAIL, AVAIL := LINK[AVAIL], LINK[NEW] := START, START := NEW);
M1 sets LINK[NEW] := START before reading LINK[AVAIL], M9 never moves AVAIL, M10 takes AVAIL + 1.
"delete": what a traversal prints after deleting LOC = 3 (LOCP = 5); the key sets LINK[LOCP] := LINK[LOC], M11 sets
LINK[LOC] := NULL, M12 deletes the first node (START := LINK[START]), M13 changes LINK[LOC] := LINK[LINK[LOC]].
"compare", "insert_after", "start_null": named answers.
"""
from sympy import Integer, Symbol

from ._mix import mixed_models

NULL = 0


def traverse(start, info, link):
    """INFO of each node in list order: PTR := START, then PTR := LINK[PTR] until PTR = NULL."""
    out, ptr = [], start
    while ptr != NULL:
        out.append(info[ptr])
        ptr = link[ptr]
        if len(out) > len(info):
            raise ValueError("the links form a loop")
    return out


def _seq(a):
    return Symbol("seq_" + "_".join(str(x) for x in a))


# Q2: START = 4; the list is 12 (at 4), 50 (at 3), 27 (at 1), 38 (at 5), 45 (at 2).
Q2_START = 4
Q2_INFO = {1: 27, 2: 45, 3: 50, 4: 12, 5: 38}
Q2_LINK = {1: 5, 2: 0, 3: 1, 4: 3, 5: 2}


def _third(v):
    return Integer(traverse(Q2_START, Q2_INFO, Q2_LINK)[2])


def _by_subscript(v):
    return Integer(Q2_INFO[3])


def _from_one(v):
    return Integer(traverse(1, Q2_INFO, Q2_LINK)[2])


def _one_link_more(v):
    return Integer(traverse(Q2_START, Q2_INFO, Q2_LINK)[3])


# Q3: START = 3, AVAIL = 6, LINK[6] = 2, LINK[2] = 0 (LINK[3] = 0: a one-node list).
Q3_START, Q3_AVAIL = 3, 6
Q3_LINK = {2: 0, 3: 0, 6: 2}


def _insfirst(order):
    link, start, avail = dict(Q3_LINK), Q3_START, Q3_AVAIL
    new = avail
    if order == "key":
        avail = link[avail]
        link[new] = start
    elif order == "link_first":        # LINK[NEW] := START overwrites LINK[AVAIL] before AVAIL reads it
        link[new] = start
        avail = link[avail]
    elif order == "no_avail":          # the node is used but AVAIL is never moved
        link[new] = start
    elif order == "plus_one":          # takes the free nodes to be consecutive
        avail = avail + 1
        link[new] = start
    start = new
    return Integer(avail)


# Q5: START = 2; the list is 15 (at 2), 42 (at 5), 31 (at 3), 58 (at 1), 24 (at 4). Delete LOC = 3, LOCP = 5.
Q5_START, Q5_LOC, Q5_LOCP = 2, 3, 5
Q5_INFO = {1: 58, 2: 15, 3: 31, 4: 24, 5: 42}
Q5_LINK = {1: 4, 2: 5, 3: 1, 4: 0, 5: 3}


def _delete(rule):
    link, start = dict(Q5_LINK), Q5_START
    if rule == "key":
        link[Q5_LOCP] = link[Q5_LOC]
    elif rule == "loc_null":
        link[Q5_LOC] = NULL
    elif rule == "first":
        start = link[start]
    elif rule == "own_link":
        link[Q5_LOC] = link[link[Q5_LOC]]
    return _seq(traverse(start, Q5_INFO, link))


TABLE = {
    # Which statement about arrays and linked lists is correct.
    "compare": {"key": "insert_moves_none", "C03-M14": "direct_by_position", "C03-M15": "consecutive_nodes",
                "C03-M16": "size_fixed"},
    # The INFO of the 3rd node of the Q2 list.
    "third": {"key": _third, "C03-M2": _by_subscript, "C03-M3": _from_one, "C03-M4": _one_link_more},
    # AVAIL after a node is inserted at the beginning.
    "avail": {"key": lambda v: _insfirst("key"), "C03-M1": lambda v: _insfirst("link_first"),
              "C03-M9": lambda v: _insfirst("no_avail"), "C03-M10": lambda v: _insfirst("plus_one")},
    # The steps, in order, that insert NEW after LOC.
    "insert_after": {"key": "new_link_first", "C03-M1": "loc_link_first", "C03-M8": "start_steps",
                     "C03-M7": "new_link_null"},
    # What a traversal prints after the deletion.
    "delete": {"key": lambda v: _delete("key"), "C03-M11": lambda v: _delete("loc_null"),
               "C03-M12": lambda v: _delete("first"), "C03-M13": lambda v: _delete("own_link")},
    # Which statement about START and NULL is correct.
    "start_null": {"key": "start_null_empty", "C03-M5": "start_is_node", "C03-M6": "null_link_no_data",
                   "C03-M2": "last_at_highest"},
}
MODELS = mixed_models("C03", TABLE, 16)
