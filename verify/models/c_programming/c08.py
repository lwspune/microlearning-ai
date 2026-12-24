"""C08 Files and Streams: answer models from a table keyed by params["q"].

File contents, read-loop counts and file-pointer positions are re-computed by simulating each program in Python: a
file is a string, an opened stream is a position in it, and each misconception is a different simulation rule (what
ios::out or ios::app does to the old text, when eof() turns true, what getline reads, how seekg counts).
Named answers: a file's final contents (`file_ef`), a printed output (`out_me7`), a loop that never stops
(`never_ends`), a compile error (`no_compile`), or a statement or declaration id.
"""
from sympy import Integer, Symbol

from ._mix import mixed_models


# Q2: a sequence of opens and writes on log.txt, each closed before the next.
# ofstream f("log.txt"); f << "AB"; f.close(); f.open("log.txt", ios::app); f << "CD"; f.close();
# f.open("log.txt"); f << "E"; f.close(); f.open("log.txt", ios::app); f << "F"; f.close();
Q2_OPS = [("out", "AB"), ("app", "CD"), ("out", "E"), ("app", "F")]


def q2(out_rule="erase", app_rule="end"):
    """The file's final contents as an option id, under one rule for ios::out and one for ios::app."""
    data = ""
    for mode, text in Q2_OPS:
        rule = out_rule if mode == "out" else app_rule
        if rule == "erase":          # ios::out (the ofstream default) erases the file first; M6 says app does too
            data = text
        elif rule == "end":          # ios::app adds at the end; M4 says out does too
            data = data + text
        elif rule == "overwrite":    # M5: out writes over the old text from the start, keeping the rest
            data = text + data[len(text):]
    return Symbol("file_" + data.lower())


# Q4 and Q5: a text file read by a loop. A stream is a position in the file's text plus its eof flag.
class Stream:
    def __init__(self, text, eof_on_last=False, fail_sets_eof=True):
        self.s, self.pos, self.eof = text, 0, False
        self.eof_on_last, self.fail_sets_eof = eof_on_last, fail_sets_eof

    def read_int(self):
        """fin >> x: skip white space, read digits; a read that finds no digits fails."""
        while self.pos < len(self.s) and self.s[self.pos].isspace():
            self.pos += 1
        if self.pos == len(self.s):                # nothing left: the read fails at the end of the file
            if self.fail_sets_eof:
                self.eof = True
            return False
        while self.pos < len(self.s) and self.s[self.pos].isdigit():
            self.pos += 1
        if self.pos == len(self.s):                # the last digit was the file's last byte
            self.eof = True
        if self.eof_on_last and not self.s[self.pos:].strip():   # M10: eof() turns true with the last value
            self.eof = True
        return True

    def getline(self):
        """getline(fin, s): read up to and including the next newline; it fails only if nothing is left."""
        if self.pos == len(self.s):
            self.eof = True
            return None
        end = self.s.find("\n", self.pos)
        if end == -1:
            line, self.pos, self.eof = self.s[self.pos:], len(self.s), True
        else:
            line, self.pos = self.s[self.pos:end], end + 1
        return line


Q4_FILE = "5 8 13\n"


def q4(rule="key"):
    """int x, n = 0; while (!fin.eof()) { fin >> x; n++; } cout << n;"""
    if rule == "cin_only":                         # M12: >> works only with cin, so the program does not compile
        return Symbol("no_compile")
    fin = Stream(Q4_FILE, eof_on_last=(rule == "eof_on_last"), fail_sets_eof=(rule != "fail_no_eof"))
    n = 0
    while not fin.eof:
        fin.read_int()
        n += 1
        if n > 100:                                # M11: a failed read leaves eof() false, so the loop never stops
            return Symbol("never_ends")
    return Integer(n)


Q5_FILE = "red green blue\n\nsky blue\n"


def q5(rule="key"):
    """string s; int n = 0; while (getline(fin, s)) n++; cout << n;"""
    if rule == "words":                            # M14: getline reads one word at a time, like >>
        return Integer(len(Q5_FILE.split()))
    fin = Stream(Q5_FILE)
    n = 0
    while True:
        line = fin.getline()
        if line is None:
            break
        if rule == "skip_empty" and line == "":    # M13: getline skips an empty line
            continue
        n += 1
    if rule == "extra_pass":                       # M15: the loop makes one more pass at the end, like an eof() loop
        n += 1
    return Integer(n)


# Q6: ifstream fin("w.txt", ios::binary); char a, b;
# fin.seekg(2); fin.get(a); fin.seekg(3, ios::cur); fin.get(b); cout << a << b << fin.tellg();
Q6_FILE = "COMPUTER"


def q6(rule="key"):
    base = 1 if rule == "from_one" else 0          # M16: byte positions are numbered from 1
    pos = 2                                        # seekg(2)
    a = Q6_FILE[pos - base]
    if rule != "get_stays":                        # M17: get() leaves the pointer on the byte it read
        pos += 1
    pos = 3 + base if rule == "from_beg" else pos + 3   # seekg(3, ios::cur); M18 counts from the beginning
    b = Q6_FILE[pos - base]
    if rule != "get_stays":
        pos += 1
    return Symbol(f"out_{a}{b}{pos}".lower())


TABLE = {
    # Which statement about the file stream classes is right (HSC 2024 March: the jobs of ifstream, ofstream, filebuf).
    "classes": {"key": "ifstream_reads_istream", "C08-M1": "ofstream_reads_ostream",
                "C08-M2": "filebuf_reads_istream", "C08-M3": "ifstream_reads_ostream"},
    # The contents of log.txt after opens in ios::out and ios::app.
    "modes": {"key": lambda v: q2(),
              "C08-M4": lambda v: q2(out_rule="end"),
              "C08-M5": lambda v: q2(out_rule="overwrite"),
              "C08-M6": lambda v: q2(app_rule="erase")},
    # The declaration that lets one object read and write an existing file (HSC 2023 March: the job of fstream).
    "both_ways": {"key": "decl_fstream_or", "C08-M7": "decl_fstream_and",
                  "C08-M8": "decl_iostream", "C08-M9": "decl_ofstream_in"},
    # The count printed by a while (!fin.eof()) loop.
    "eof_loop": {"key": lambda v: q4(),
                 "C08-M10": lambda v: q4("eof_on_last"),
                 "C08-M11": lambda v: q4("fail_no_eof"),
                 "C08-M12": lambda v: q4("cin_only")},
    # The count printed by a while (getline(fin, s)) loop.
    "getline_loop": {"key": lambda v: q5(),
                     "C08-M13": lambda v: q5("skip_empty"),
                     "C08-M14": lambda v: q5("words"),
                     "C08-M15": lambda v: q5("extra_pass")},
    # The output of seekg, get and tellg on an 8-byte file.
    "seek": {"key": lambda v: q6(),
             "C08-M16": lambda v: q6("from_one"),
             "C08-M17": lambda v: q6("get_stays"),
             "C08-M18": lambda v: q6("from_beg")},
}
MODELS = mixed_models("C08", TABLE, 18)
