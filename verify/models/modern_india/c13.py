"""C13 Non-Cooperation and Khilafat: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the Khilafat movement is correct (its leaders defended the Ottoman Sultan as Khalifa).
    "khilafat": {"key": "defend_khalifa", "C13-M1": "congress_kept_away", "C13-M2": "jinnah_led",
                 "C13-M9": "british_restored"},
    # (1) Calcutta special session adopted non-cooperation, September 1920; Nagpur confirmed it, December 1920;
    # (2) Gandhi joined it with the Khilafat cause; (3) Gandhi was arrested in March 1922, after calling it off.
    "statements": {"key": "all_three", "C13-M8": "one_and_two", "C13-M4": "two_and_three",
                   "C13-M1": "one_and_three"},
    # Order: (a) Chauri Chaura, Feb 1922; (b) Gandhi sentenced, March 1922; (c) Nagpur session, Dec 1920;
    # (d) Swaraj Party formed, 1923. Key c, a, b, d.
    "order": {"key": "c_a_b_d", "C13-M8": "c_b_a_d", "C13-M5": "c_d_a_b", "C13-M3": "a_c_b_d"},
    # Founded the Swaraj Party with C. R. Das in 1923 (Motilal Nehru).
    "founder": {"key": "motilal_nehru", "C13-M6": "jawaharlal_nehru", "C13-M5": "vallabhbhai_patel",
                "C13-M2": "jinnah"},
    # Part of the Non-Cooperation programme of 1920 (surrender of titles; boycott of schools and courts).
    "programme": {"key": "titles_boycott", "C13-M7": "salt_law", "C13-M5": "contest_councils",
                  "C13-M10": "petitions"},
    # How the movement ended in February 1922 (Gandhi called it off after Chauri Chaura).
    "end": {"key": "called_off_chauri_chaura", "C13-M3": "soldiers_fired", "C13-M8": "arrested_first",
            "C13-M9": "caliphate_gone"},
}
MODELS = mixed_models("C13", TABLE, 10)
