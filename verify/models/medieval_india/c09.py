"""C09 Travellers and Texts: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Who described the horse-post (uluq) and the foot-post (dawa).
    "postal": {"key": "ibn_battuta", "C09-M1": "al_biruni", "C09-M2": "bernier", "C09-M10": "marco_polo"},
    # Which statement about al-Biruni is correct.
    "biruni": {"key": "sanskrit_texts", "C09-M4": "kitab_persian", "C09-M1": "biruni_qazi", "C09-M6": "biruni_easy"},
    # Which statement about Francois Bernier is correct.
    "bernier": {"key": "emperor_owned_land", "C09-M5": "india_better_governed", "C09-M2": "bernier_akbar", "C09-M3": "bernier_portugal"},
    # Who wrote the Badshah Nama.
    "badshah": {"key": "lahori", "C09-M7": "abul_fazl", "C09-M8": "shah_jahan", "C09-M2": "badauni"},
    # Which pair of a traveller and his homeland is correctly matched.
    "homeland": {"key": "bernier_france", "C09-M3": "battuta_persia", "C09-M10": "polo_morocco", "C09-M1": "biruni_morocco"},
    # Which statement about Mughal-age texts is correct.
    "mughal_texts": {"key": "babur_turki", "C09-M8": "akbar_wrote_akbarnama", "C09-M9": "akbarnama_arabic", "C09-M7": "lahori_humayunnama"},
}
MODELS = mixed_models("C09", TABLE, 10)
