"""C04 Buddhism and Jainism: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the Buddha's life is correct.
    "life": {"key": "sarnath_sermon", "C04-M1": "lumbini_enlightened", "C04-M5": "penance_enlightened",
             "C04-M8": "magadha_king_son"},
    # (1) Mahapajapati Gotami the first nun; (2) the sangha's rules in the Vinaya Pitaka; (3) monks performed sacrifices.
    "sangha": {"key": "one_two", "C04-M3": "all_three", "C04-M10": "two_three", "C04-M6": "one_three"},
    # Which statement about the Tipitaka is correct.
    "tipitaka": {"key": "sutta_teachings", "C04-M6": "jatakas_basket", "C04-M2": "jain_canon",
                 "C04-M4": "sanskrit_text"},
    # What a Bodhisattva is in Mahayana Buddhism.
    "bodhisattva": {"key": "delays_nirvana", "C04-M7": "own_nirvana_alone", "C04-M2": "ford_maker",
                    "C04-M5": "starves_body"},
    # Which statement about Jainism is correct.
    "jainism": {"key": "mahavira_24th", "C04-M9": "mahavira_first", "C04-M2": "tipitaka_jain",
                "C04-M3": "accepts_vedas"},
    # (1) both rejected the Vedas' authority; (2) both of Magadha's royal family; (3) both taught in Prakrit.
    "shared": {"key": "one_three", "C04-M8": "all_three", "C04-M3": "two_three", "C04-M4": "one_two"},
}
MODELS = mixed_models("C04", TABLE, 10)
