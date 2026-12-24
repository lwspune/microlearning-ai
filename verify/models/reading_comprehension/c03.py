"""C03 Words in Context: answer models from a table keyed by params["q"] (named answers).

M1 the word's commonest meaning (or the noun's sense for another part of speech), M2 an option that reads well on
the passage's topic but changes what the sentence says, M3 the meaning of a look-alike word, M4 another real sense
of the word that the sentence does not allow, M5 a fixed phrase read word by word, M6 the meaning of the noun the
word describes instead of the word itself.
"""
from ._mix import mixed_models

TABLE = {
    # Cholera: 'These steps helped to arrest the spread of the disease' -> halt (not the police sense).
    "arrest": {"key": "halt", "C03-M1": "seize", "C03-M2": "track", "C03-M4": "attract"},
    # Cholera: 'asked the villagers to observe a few simple rules' -> follow (not watch).
    "observe": {"key": "follow", "C03-M1": "watch", "C03-M2": "discuss", "C03-M4": "remark"},
    # Fort: 'the old fort commands the whole valley' -> has a wide view over (not gives orders; not commends).
    "commands": {"key": "wide_view_over", "C03-M1": "gives_orders_to", "C03-M2": "closes_off",
                 "C03-M3": "speaks_well_of"},
    # Fort: 'the cliffs below them are sheer' -> almost vertical (not utter; not high; not rocky).
    "sheer": {"key": "almost_vertical", "C03-M1": "complete_utter", "C03-M4": "thin_fine",
              "C03-M6": "bare_rock"},
    # Haze: 'It is made of minute particles of dust and smoke' -> very small (not lasting a moment).
    "minute": {"key": "very_small", "C03-M1": "lasting_a_moment", "C03-M2": "floating",
               "C03-M4": "carefully_detailed"},
    # Haze: 'In her maiden speech in the Lok Sabha' -> her first in the House.
    "maiden": {"key": "first_in_house", "C03-M5": "as_young_woman", "C03-M4": "before_marriage",
               "C03-M2": "made_her_famous"},
}
MODELS = mixed_models("C03", TABLE, 6)
