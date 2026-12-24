"""C09 Active and Passive Voice: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The reporter was interviewing the social workers. (past continuous, plural new subject)
    "reporter": {"key": "were_being_interviewed", "C09-M3": "was_being_interviewed", "C09-M2": "were_interviewed",
                 "C09-M4": "reporter_interviewed"},
    # The Principal has granted him a scholarship. (present perfect, two objects, pronoun case)
    "scholarship": {"key": "he_has_been_granted", "C09-M3": "him_has_been_granted", "C09-M2": "has_granted_to_him",
                    "C09-M1": "was_granted_to_him"},
    # Who gave you permission to enter? (a who question)
    "permission": {"key": "by_whom_were_you", "C09-M3": "by_whom_was_you", "C09-M5": "by_whom_you_were",
                   "C09-M1": "by_whom_are_you"},
    # Sing the national anthem. (a command)
    "anthem": {"key": "let_be_sung", "C09-M8": "let_be_sang", "C09-M6": "anthem_is_sung", "C09-M2": "let_sang"},
    # Which sentence uses the passive correctly? (prepositional, intransitive, stative verbs)
    "nopassive": {"key": "laughed_at", "C09-M7": "objected_by", "C09-M9": "was_happened", "C09-M10": "is_resembled"},
    # The king whom the people loved built the castle five centuries ago. (two clauses)
    "castle": {"key": "was_built_who_was_loved", "C09-M4": "who_loved_people", "C09-M2": "castle_built",
               "C09-M1": "has_been_built"},
}
MODELS = mixed_models("C09", TABLE, 10)
