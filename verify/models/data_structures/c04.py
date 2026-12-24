"""C04 Binary Trees: answer models from a table keyed by params["q"].

A small binary tree class (Lipschutz's linked representation: INFO, LEFT, RIGHT) and its traversals, preorder
(NLR), inorder (LNR) and postorder (LRN). Every traversal order, every prefix or postfix form and every fact about a
drawn tree is computed here; each misconception is the same traversal or parse with its one wrong rule.
"""
from sympy import Symbol, Tuple

from ._mix import mixed_models


class Node:
    def __init__(self, info, left=None, right=None):
        self.info, self.left, self.right = info, left, right


def T(info, left=None, right=None):
    """T("A", T("B"), None) is a node A whose left child is B and which has no right child."""
    return Node(info, left, right)


def preorder(n):
    return [] if n is None else [n.info] + preorder(n.left) + preorder(n.right)


def inorder(n):
    return [] if n is None else inorder(n.left) + [n.info] + inorder(n.right)


def postorder(n):
    return [] if n is None else postorder(n.left) + postorder(n.right) + [n.info]


ORDERS = {"pre": preorder, "in": inorder, "post": postorder}


def mirror(n):
    """The tree with every left and right swapped: a traversal of it visits the right subtree before the left."""
    return None if n is None else Node(n.info, mirror(n.right), mirror(n.left))


def lone_left(n):
    """The tree with every only child made a left child (left and right not told apart)."""
    if n is None:
        return None
    kids = [k for k in (n.left, n.right) if k is not None]
    if len(kids) == 1:
        return Node(n.info, lone_left(kids[0]), None)
    return Node(n.info, lone_left(n.left), lone_left(n.right))


def level_order(n):
    """Top to bottom, left to right: the nodes as they are drawn."""
    out, queue = [], [n] if n else []
    while queue:
        x = queue.pop(0)
        out.append(x.info)
        queue += [k for k in (x.left, x.right) if k is not None]
    return out


def root_only(order, n):
    """The order applied at the root alone, each subtree then read top to bottom as drawn."""
    left, right = level_order(n.left), level_order(n.right)
    return {"pre": [n.info] + left + right, "in": left + [n.info] + right, "post": left + right + [n.info]}[order]


def from_arrays(info, left, right, root):
    """Lipschutz's linked representation: locations from 1, 0 for NULL."""
    def build(k):
        return None if k == 0 else Node(info[k - 1], build(left[k - 1]), build(right[k - 1]))
    return build(root)


# Expressions: tokens, with ^ (power, right to left) above x and / above + and -.
PREC = {"+": 1, "−": 1, "×": 2, "/": 2, "^": 3}


def parse(tokens, flat=False):
    """The expression tree of a token list. flat=True gives every operator the same precedence, left to right."""
    pos = 0

    def atom():
        nonlocal pos
        tok = tokens[pos]
        pos += 1
        if tok == "(":
            node = expr(0)
            pos += 1  # ")"
            return node
        return Node(tok)

    def expr(min_prec):
        nonlocal pos
        lhs = atom()
        while pos < len(tokens) and tokens[pos] in PREC:
            op = tokens[pos]
            p = 1 if flat else PREC[op]
            if p < min_prec:
                break
            pos += 1
            nxt = p if (op == "^" and not flat) else p + 1
            lhs = Node(op, lhs, expr(nxt))
        return lhs

    return expr(0)


NAMES = {"+": "add", "−": "sub", "×": "mul", "/": "div", "^": "pow"}


def form_id(tokens):
    """An option id for a prefix, postfix or infix form: f_div_add_A_B ..."""
    return "f_" + "_".join(NAMES.get(t, t) for t in tokens)


def form_text(tokens):
    return " ".join(tokens)


def order_value(seq):
    return Tuple(*[Symbol(s) for s in seq])


def leaves(n):
    if n is None:
        return []
    if n.left is None and n.right is None:
        return [n.info]
    return leaves(n.left) + leaves(n.right)


def levels(n, d=0, out=None):
    out = {} if out is None else out
    if n is not None:
        out[n.info] = d
        levels(n.left, d + 1, out)
        levels(n.right, d + 1, out)
    return out


def parents(n, out=None):
    out = {} if out is None else out
    if n is not None:
        for k in (n.left, n.right):
            if k is not None:
                out[k.info] = n.info
        parents(n.left, out)
        parents(n.right, out)
    return out


def children(n, name):
    if n is None:
        return None
    if n.info == name:
        return [k.info for k in (n.left, n.right) if k is not None]
    return children(n.left, name) or children(n.right, name)


# The trees the items use.
Q1_TREE = T("P", T("D", T("B"), T("G", T("F"), T("H"))), T("T", None, T("W")))
Q2_ARRAYS = dict(info=["T", "D", "K", "W", "G", "R", "H"], left=[6, 0, 5, 0, 0, 0, 2], right=[4, 0, 1, 0, 7, 0, 0],
                 root=3)
Q2_TREE = from_arrays(**Q2_ARRAYS)
Q3_TREE = T("R", T("A", T("C", T("G")), T("D")), T("B", None, T("F", T("H"), T("J"))))
Q4_EXPR = ["(", "A", "+", "B", ")", "/", "(", "C", "−", "D", ")", "^", "2"]
Q5_EXPR = ["(", "2", "×", "A", "+", "B", ")", "/", "(", "5", "×", "F", "−", "D", ")", "^", "3"]


def _q3_facts():
    """Q3's four statements, each checked on the tree: the key's is true and the three wrong ones false."""
    lv, par, lf = levels(Q3_TREE), parents(Q3_TREE), leaves(Q3_TREE)
    bottom = [x for x, d in lv.items() if d == max(lv.values())]
    assert "D" in lf and "G" in lf and lv["D"] != lv["G"]           # key: D and G are leaves, on different levels
    assert sorted(lf) != sorted(bottom) and sorted(bottom) == ["G", "H", "J"]   # M6 would take G, H, J alone
    assert "B" not in lf and len(children(Q3_TREE, "B")) == 1        # M7 would call B a leaf
    assert lv["D"] == lv["F"] == 2 and par["D"] != par["F"]           # M8 would call D and F siblings
    return True


assert _q3_facts()


def _order(kind, tree):
    return lambda v: order_value(ORDERS[kind](tree))


def _form(kind, tokens, flat=False):
    return lambda v: Symbol(form_id(ORDERS[kind](parse(tokens, flat))))


TABLE = {
    # The postorder traversal of the tree drawn in the stem.
    "post_drawn": {"key": _order("post", Q1_TREE), "C04-M1": _order("pre", Q1_TREE),
                   "C04-M2": _order("post", mirror(Q1_TREE)),
                   "C04-M3": lambda v: order_value(root_only("post", Q1_TREE))},
    # The inorder traversal of the tree stored in INFO, LEFT, RIGHT with ROOT.
    "in_arrays": {"key": _order("in", Q2_TREE), "C04-M4": _order("in", lone_left(Q2_TREE)),
                  "C04-M5": lambda v: order_value(Q2_ARRAYS["info"]),
                  "C04-M2": _order("in", mirror(Q2_TREE))},
    # The correct statement about the tree drawn in the stem (checked in _q3_facts).
    "terms": {"key": "d_g_leaves", "C04-M6": "bottom_level_leaves", "C04-M7": "b_leaf", "C04-M8": "d_f_siblings"},
    # The postfix form of (A + B) / (C - D)^2.
    "postfix": {"key": _form("post", Q4_EXPR), "C04-M1": _form("pre", Q4_EXPR),
                "C04-M2": lambda v: Symbol(form_id(postorder(mirror(parse(Q4_EXPR))))),
                "C04-M9": _form("post", Q4_EXPR, flat=True)},
    # The prefix form of (2A + B) / (5F - D)^3.
    "prefix": {"key": _form("pre", Q5_EXPR), "C04-M1": _form("post", Q5_EXPR),
               "C04-M9": _form("pre", Q5_EXPR, flat=True), "C04-M10": _form("in", Q5_EXPR)},
    # Which statement holds for every binary tree.
    "definition": {"key": "at_most_two_left_right", "C04-M11": "exactly_two_children",
                   "C04-M12": "levels_full_complete", "C04-M4": "lone_child_no_side"},
}
MODELS = mixed_models("C04", TABLE, 12)
