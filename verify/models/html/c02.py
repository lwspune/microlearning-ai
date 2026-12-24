"""C02 Lists and Tables: answer models from a table keyed by params["q"].

"olmark" and "nested" simulate list markers: an <ol>'s item n shows place start + n - 1 in its type (1, A, a, I, i).
M1 ignores type (plain numbers), M2 ignores start (counts from 1), M3 takes the first item as start + 1, M4 carries
the count on across separate <ol> lists, M5 gives inner items the outer list's marker.
"rowcells" and "below" build the table grid the way a browser does: each row's cells fill the columns not already
taken by a rowspan from above, left to right. M8 swaps colspan and rowspan, M9 ignores the place a rowspan takes in the
next row, M10 counts a colspan cell as one column.
"dl" and "facts": named answers.
"""
from sympy import Integer, Symbol

from ._mix import mixed_models

ROMAN = [(1000, "m"), (900, "cm"), (500, "d"), (400, "cd"), (100, "c"), (90, "xc"), (50, "l"), (40, "xl"),
         (10, "x"), (9, "ix"), (5, "v"), (4, "iv"), (1, "i")]


def roman(n):
    out = ""
    for value, sym in ROMAN:
        while n >= value:
            out += sym
            n -= value
    return out


def marker(n, typ):
    """The marker an ordered list shows at place n (n >= 1) for its type."""
    if typ == "1":
        return str(n)
    if typ in ("A", "a"):
        if n > 26:
            raise ValueError("past Z")
        ch = chr(ord("A") + n - 1)
        return ch if typ == "A" else ch.lower()
    if typ == "I":
        return roman(n).upper()
    if typ == "i":
        return roman(n)
    raise ValueError(typ)


def ol_marker(k, typ="1", start=1):
    """Item k (1-based) of <ol type=typ start=start>."""
    return marker(start + k - 1, typ)


def _m(s):
    return Symbol("m_" + s)


# "olmark": <ol type="i" start="3"> with 4 items; the last item's marker.
OL_TYPE, OL_START, OL_ITEMS = "i", 3, 4

# "nested": HSC 2024 71eed259, Arts and Science parts. ("ul", type, items) / ("ol", type, items); an item is
# (text, inner list or None).
NESTED = ("ul", "circle", [
    ("Arts", ("ol", "1", [("Hindi", None), ("Marathi", None)])),
    ("Science", ("ol", "A", [("Physics", None), ("Chemistry", None)])),
])
BULLET = {"disc": "disc_bullet", "circle": "circle_bullet", "square": "square_bullet"}


def nested_marker(target, ignore_type=False, carry_count=False, outer_marker=False):
    """The marker shown before the item `target`, under each way of reading the lists."""
    count = [0]  # carry_count: one running count across every <ol>

    def walk(lst, parent):
        kind, typ, items = lst
        n = 0
        for text, inner in items:
            n += 1
            if kind == "ol":
                count[0] += 1
            shown = parent if (outer_marker and parent is not None) else (kind, typ)
            if text == target:
                skind, styp = shown
                if skind == "ul":
                    return Symbol(BULLET[styp])
                place = count[0] if carry_count else n
                return _m(marker(place, "1" if ignore_type else styp))
            if inner is not None:
                found = walk(inner, shown if outer_marker else (kind, typ))
                if found is not None:
                    return found
        return None

    return walk(NESTED, None)


def grid(rows, swap=False, ignore_rowspan=False, colspan_one=False):
    """Place the cells: rows is a list of rows, each a list of (label, colspan, rowspan).
    Returns {label: (top row, left col, bottom row, right col)} (0-based, inclusive) and the taken set."""
    taken, where = {}, {}
    for r, row in enumerate(rows):
        c = 0
        for label, cs, rs in row:
            if swap:
                cs, rs = rs, cs
            if ignore_rowspan:
                rs = 1
            if colspan_one:
                cs = 1
            while (r, c) in taken:
                c += 1
            for dr in range(rs):
                for dc in range(cs):
                    taken[(r + dr, c + dc)] = label
            where[label] = (r, c, r + rs - 1, c + cs - 1)
            c += cs
    return where, taken


# "rowcells": HSC 2023 b97fdf6b, the first heading row; how many cells the second row must write.
RECORD_ROW1 = [("Years", 1, 2), ("Students", 3, 1)]


def row2_cells(**how):
    where, taken = grid([RECORD_ROW1], **how)
    width = max(c for (r, c) in taken if r == 0) + 1
    covered = sum(1 for (r, c) in taken if r == 1)
    return Integer(width - covered)


# "below": which cells sit directly below D.
TABLE_ABCD = [
    [("A", 1, 2), ("B", 1, 1), ("C", 1, 1)],
    [("D", 2, 1)],
    [("E", 1, 1), ("F", 1, 1), ("G", 1, 1)],
]
BELOW_NAMES = {("F", "G"): "f_and_g", ("E", "F"): "e_and_f", ("F",): "f_alone", (): "no_cell_below"}


def below_d(**how):
    where, taken = grid(TABLE_ABCD, **how)
    top, left, bottom, right = where["D"]
    under = []
    for c in range(left, right + 1):
        label = taken.get((bottom + 1, c))
        if label is not None and label not in under:
            under.append(label)
    return Symbol(BELOW_NAMES[tuple(under)])


TABLE = {
    # The marker on the last item of <ol type="i" start="3"> with four items.
    "olmark": {"key": lambda v: _m(ol_marker(OL_ITEMS, OL_TYPE, OL_START)),
               "C02-M1": lambda v: _m(ol_marker(OL_ITEMS, "1", OL_START)),
               "C02-M2": lambda v: _m(ol_marker(OL_ITEMS, OL_TYPE, 1)),
               "C02-M3": lambda v: _m(ol_marker(OL_ITEMS, OL_TYPE, OL_START + 1))},
    # The marker before Chemistry in the nested subject list.
    "nested": {"key": lambda v: nested_marker("Chemistry"),
               "C02-M1": lambda v: nested_marker("Chemistry", ignore_type=True),
               "C02-M4": lambda v: nested_marker("Chemistry", carry_count=True),
               "C02-M5": lambda v: nested_marker("Chemistry", outer_marker=True)},
    # How many cells the second heading row writes under <th rowspan="2">Years</th><th colspan="3">Students</th>.
    "rowcells": {"key": lambda v: row2_cells(),
                 "C02-M8": lambda v: row2_cells(swap=True),
                 "C02-M9": lambda v: row2_cells(ignore_rowspan=True),
                 "C02-M10": lambda v: row2_cells(colspan_one=True)},
    # The cells directly below D.
    "below": {"key": lambda v: below_d(),
              "C02-M8": lambda v: below_d(swap=True),
              "C02-M9": lambda v: below_d(ignore_rowspan=True),
              "C02-M10": lambda v: below_d(colspan_one=True)},
    # The tags for a definition list's term and its description.
    "dl": {"key": "dt_dd", "C02-M6": "dd_dt", "C02-M7": "li_li", "C02-M14": "td_dd"},
    # The correct statement about lists and tables.
    "facts": {"key": "caption_top", "C02-M11": "padding_between_cells", "C02-M12": "ol_bullets",
              "C02-M13": "start_letter"},
}
MODELS = mixed_models("C02", TABLE, 14)

if __name__ == "__main__":
    for q, row in TABLE.items():
        print(q, {k: (x(None) if callable(x) else x) for k, x in row.items()})
