"""C07 Social Reform in the Nineteenth Century: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about Rammohun Roy is correct (he founded the Brahmo Sabha, 1828).
    "rammohun": {"key": "founded_brahmo_sabha", "C07-M1": "led_debendranath_body",
                 "C07-M2": "widow_law_1856", "C07-M9": "sanskrit_over_science"},
    # Which statement about the Brahmo Samaj is correct (Debendranath Tagore led it later).
    "brahmo": {"key": "debendranath_led", "C07-M1": "keshub_founded", "C07-M3": "rejected_upanishads",
               "C07-M6": "shuddhi"},
    # Which statement about Vidyasagar's campaign and the 1856 Act is correct (he quoted ancient texts).
    "widow": {"key": "quoted_texts", "C07-M3": "set_texts_aside", "C07-M4": "soon_common",
              "C07-M2": "act_banned_sati"},
    # Who founded the Satyashodhak Samaj (1873).
    "satyashodhak": {"key": "phule", "C07-M5": "ranade", "C07-M6": "dayananda", "C07-M7": "narayana_guru"},
    # Which statement about the Prarthana Samaj is correct (Bombay, 1867; caste rules, child marriage).
    "prarthana": {"key": "bombay_1867_reform", "C07-M1": "ranade_founded", "C07-M5": "phule_pune_1873",
                  "C07-M6": "bombay_1875_vedas"},
    # Which statement about education policy is correct (Wood's Despatch led to the 1857 universities).
    "education": {"key": "wood_universities", "C07-M8": "macaulay_graded", "C07-M9": "macaulay_sanskrit",
                  "C07-M10": "wood_higher_only"},
}
MODELS = mixed_models("C07", TABLE, 10)
