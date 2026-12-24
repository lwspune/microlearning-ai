"""C04 Windows, the GUI and Linux: answer models from a table keyed by params["q"].

Named answers for the fact items; the chmod digits, the directory pwd prints and the attribute byte are computed here.
params["q"]:
  "window": named. "windows_not": named. "linux": named.
  "octal": the chmod number for PERM (ls -l's nine permission characters), set by r = 4, w = 2, x = 1 per set.
  "pwd": what pwd prints after CMDS, run from START (a small simulator of mkdir, cd and pwd).
  "attr": inputs fg, bg (colour numbers 0-7, bits R G B), bright, blink (0 or 1); the answer is ans(byte), as "4FH".
M10 reads the three digits as others, group, owner; M11 weights r = 1, w = 2, x = 4; M12 weights w = 1, x = 2;
M13 takes a name without a leading / from the root; M14 thinks mkdir also moves into the new directory;
M15 thinks pwd prints only the current directory's own name; M16 swaps the foreground and background fields;
M17 reads the colour bits as B G R; M18 swaps the blink and intensity bits."""
import posixpath

from i8085 import ans
from sympy import Integer, Symbol

from ._mix import mixed_models

PERM = "rw-rw-r--"
START = "/home/asha"
CMDS = [("mkdir", "cs"), ("cd", "cs"), ("pwd", None)]


def octal(perm, weights=(4, 2, 1), reverse=False):
    sets = [perm[i:i + 3] for i in (0, 3, 6)]
    digits = [sum(w for ch, w in zip(s, weights) if ch != "-") for s in sets]
    if reverse:
        digits = digits[::-1]
    return Integer(int("".join(str(d) for d in digits)))


def pwd(from_root=False, mkdir_enters=False, name_only=False):
    cwd = START
    for cmd, arg in CMDS:
        target = None if arg is None else ("/" + arg if from_root else posixpath.join(cwd, arg))
        if cmd == "mkdir" and mkdir_enters:
            cwd = target
        elif cmd == "cd":
            cwd = posixpath.normpath(target)
        elif cmd == "pwd":
            out = posixpath.basename(cwd) if name_only else cwd
    return Symbol(("name_" if name_only else "path") + out.replace("/", "_"))


def attr(fg, bg, bright, blink, swap_fields=False, bgr=False, swap_bits=False):
    rev = lambda c: int(f"{c:03b}"[::-1], 2)
    fg, bg = (rev(fg), rev(bg)) if bgr else (fg, bg)
    fg, bg = (bg, fg) if swap_fields else (fg, bg)
    bright, blink = (blink, bright) if swap_bits else (bright, blink)
    return ans(blink << 7 | bg << 4 | bright << 3 | fg)


def _attr(**kw):
    return lambda v: attr(int(v["fg"]), int(v["bg"]), int(v["bright"]), int(v["blink"]), **kw)


TABLE = {
    # The correct statement about the parts of a window.
    "window": {"key": "minimize_taskbar", "C04-M1": "menu_bar_name", "C04-M2": "scroll_resizes",
               "C04-M3": "restore_fills"},
    # The statement that is NOT a feature of Windows.
    "windows_not": {"key": "open_source", "C04-M4": "gui_wimp", "C04-M5": "multitasking_windows",
                    "C04-M6": "plug_and_play"},
    # The correct statement about Linux.
    "linux": {"key": "multiuser", "C04-M7": "licence_secret", "C04-M8": "commands_only",
              "C04-M9": "kernel_reads_commands"},
    # The chmod number that gives PERM.
    "octal": {"key": lambda v: octal(PERM), "C04-M10": lambda v: octal(PERM, reverse=True),
              "C04-M11": lambda v: octal(PERM, weights=(1, 2, 4)), "C04-M12": lambda v: octal(PERM, weights=(4, 1, 2))},
    # What pwd prints after CMDS.
    "pwd": {"key": lambda v: pwd(), "C04-M13": lambda v: pwd(from_root=True),
            "C04-M14": lambda v: pwd(mkdir_enters=True), "C04-M15": lambda v: pwd(name_only=True)},
    # The attribute byte for a colour pair.
    "attr": {"key": _attr(), "C04-M16": _attr(swap_fields=True), "C04-M17": _attr(bgr=True),
             "C04-M18": _attr(swap_bits=True)},
}
MODELS = mixed_models("C04", TABLE, 18)
