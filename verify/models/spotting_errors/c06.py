"""C06 Sentence Improvement: answer models from a table keyed by params["q"] (named answers: the option chosen)."""
from ._mix import mixed_models

TABLE = {
    # **Hardly we have reached** the camp when it began to rain.
    "hardly": {"key": "hardly_had_we", "C06-M2": "hardly_have_we", "C06-M8": "hardly_we_had",
               "C06-M3": "no_improvement"},
    # I disliked him not so much for his meanness **but for** his dishonesty.
    "notsomuch": {"key": "as_for", "C06-M5": "but_also_for", "C06-M7": "as_much_for", "C06-M3": "no_improvement"},
    # The sentry asked the stranger **where was he going** at that hour.
    "where": {"key": "where_he_was", "C06-M9": "that_where", "C06-M4": "where_he_had_gone",
              "C06-M6": "no_improvement"},
    # After the drill, the cadets were told to **return back to** the barracks by six.
    "return": {"key": "return_to", "C06-M7": "go_back_again", "C06-M1": "revert_back", "C06-M3": "no_improvement"},
    # Do take an umbrella with you **lest you do not get wet**.
    "lest": {"key": "lest_should", "C06-M7": "lest_should_not", "C06-M4": "unless_get", "C06-M3": "no_improvement"},
    # At breakfast, Arjun **prefers tea to coffee**.
    "prefer": {"key": "no_improvement", "C06-M5": "than_coffee", "C06-M7": "more_than", "C06-M1": "preference_of"},
}
MODELS = mixed_models("C06", TABLE, 9)
