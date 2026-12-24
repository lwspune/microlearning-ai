"""C01 Structure of a Web Page and Basic Tags: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement describes HTML.
    "what_is": {"key": "markup_language", "C01-M1": "programming_language", "C01-M2": "compiled_first",
                "C01-M3": "capitals_only"},
    # A page with a title, a comment and an h1 Welcome: which words show in the page area.
    "page_words": {"key": "welcome_only", "C01-M4": "title_and_welcome", "C01-M5": "comment_and_welcome",
                   "C01-M6": "all_three_words"},
    # The largest heading tag and the largest font size (two scales running opposite ways).
    "sizes": {"key": "h1_size7", "C01-M7": "h6_size7", "C01-M8": "h1_size1", "C01-M9": "h6_size1"},
    # <p>Pune<br>Nashik</p><p>Nagpur</p>: where the blank lines fall.
    "br_p": {"key": "br_line_p_gap", "C01-M10": "gaps_everywhere", "C01-M11": "no_gaps", "C01-M12": "br_gap_p_line"},
    # <p>Ravi    Kale(Enter)Satara</p>: white space in the browser.
    "spaces": {"key": "one_line_single_spaces", "C01-M13": "as_typed", "C01-M14": "two_lines_single_spaces",
               "C01-M15": "kale_satara_joined"},
    # The body tag for a yellow page with blue text.
    "body_attrs": {"key": "bgcolor_text", "C01-M16": "background_text", "C01-M17": "bgcolor_color",
                   "C01-M18": "background_color"},
}
MODELS = mixed_models("C01", TABLE, 18)
