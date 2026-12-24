"""C10 Direct and Indirect Speech: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Ayushi said to the group, "We have had enough of suffering today. It is time to march forward."
    "statement": {"key": "they_had_had_that_day", "C10-M1": "have_had_is", "C10-M3": "had_had_today",
                  "C10-M4": "we_today"},
    # "Where were you last week?" Alok asked Sheela.
    "where": {"key": "asked_where_she_had_been", "C10-M5": "where_had_she_been", "C10-M3": "last_week_kept",
              "C10-M4": "you_last_week"},
    # Meera said to me, "Can you lend me your bicycle tomorrow?"
    "yes_no": {"key": "if_i_could_lend_her", "C10-M6": "that_i_could", "C10-M3": "if_i_could_tomorrow",
               "C10-M4": "if_you_could_lend_me"},
    # The pilot said to the passengers, "Please do not leave your seats."
    "request": {"key": "requested_not_to_leave", "C10-M8": "that_please_do_not", "C10-M7": "said_the_passengers",
                "C10-M4": "not_to_leave_your"},
    # Asha said, "What a beautiful sunset this is!"
    "exclaim": {"key": "exclaimed_very_beautiful_was", "C10-M9": "that_what_a", "C10-M1": "it_is_very",
                "C10-M7": "asked_whether"},
    # Rohan says, "I am preparing for the NDA exam."
    "says": {"key": "says_he_is", "C10-M2": "says_he_was", "C10-M4": "says_i_am", "C10-M7": "told_that"},
}
MODELS = mixed_models("C10", TABLE, 9)
