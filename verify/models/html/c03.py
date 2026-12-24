"""C03 Links, Images and Attributes: answer models from a table keyed by params["q"] (named answers).

Where a link goes is computed with urllib.parse.urljoin, the browser's own rule for resolving a URL against the page
that holds it; each misconception about paths is a different base or href handed to urljoin. A URL answer's id is
`uid(url)`: "u_" and the URL after "http://", every run of other characters made "_".
"""
import re
from urllib.parse import urljoin

from ._mix import mixed_models


def uid(url):
    return "u_" + re.sub(r"[^a-z0-9]+", "_", url.lower().removeprefix("http://")).strip("_")


def site_top(page):
    """The site's top folder: the scheme and server of the page, then "/"."""
    return urljoin(page, "/")


def key_url(page, href):
    return uid(urljoin(page, href))


def from_top(page, href):          # M1: a relative URL is read from the site's top folder
    return uid(urljoin(site_top(page), href))


def drop_up(page, href):           # M2: "../" is ignored (read as "this folder")
    return uid(urljoin(page, href.replace("../", "")))


def file_a_level(page, href):      # M11: the page itself counts as a level, so the first "../" only leaves the page
    return uid(urljoin(page + "/", href))


def guessed_full(page, href):      # M7: the browser sees "www." and takes the value as a full web address
    return uid(urljoin(page, "http://" + href + "/"))


# Q2: a page three folders deep, a link that climbs two of them.
P2, H2 = "http://example.com/xii/cs/notes/ch1.html", "../../exams/time.html"
# Q3: a web address written without http://.
P3, H3 = "http://example.com/xii/links.html", "www.example.org"

TABLE = {
    # Q1: the img attribute that gives the picture's file name.
    "img_file": {"key": "attr_src", "C03-M4": "attr_href", "C03-M5": "attr_alt", "C03-M9": "attr_background"},
    # Q2: where href="../../exams/time.html" on .../xii/cs/notes/ch1.html leads.
    "climb": {"key": key_url(P2, H2), "C03-M1": from_top(P2, H2), "C03-M2": drop_up(P2, H2),
              "C03-M11": file_a_level(P2, H2)},
    # Q3: where href="www.example.org" on .../xii/links.html leads.
    "no_http": {"key": key_url(P3, H3), "C03-M7": guessed_full(P3, H3), "C03-M1": from_top(P3, H3),
                "C03-M11": file_a_level(P3, H3)},
    # Q4: the correct pairing of an attribute with its job.
    "pairing": {"key": "border_zero_no_frame", "C03-M6": "alink_visited", "C03-M8": "blank_empty_window",
                "C03-M10": "align_left_text_left"},
    # Q5: the correct statement about <img src="logo.gif" alt="School logo" width="120" height="80" align="right">.
    "img_tag": {"key": "alt_if_not_loaded", "C03-M5": "alt_caption", "C03-M10": "picture_at_left",
                "C03-M13": "picture_inside_file"},
    # Q6: the one tag written wrongly (a mail link without mailto:). M4 flags the img with src, M12 flags name="top"
    # without a #, and M3 (a jump link must name a page first) flags href="#top" alone.
    "broken": {"key": "tag_mail_no_mailto", "C03-M4": "tag_img_src", "C03-M12": "tag_name_top",
               "C03-M3": "tag_href_hash_top"},
}
MODELS = mixed_models("C03", TABLE, 13)
