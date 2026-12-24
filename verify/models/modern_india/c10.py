"""C10 Partition of Bengal and the Extremists: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Viceroy under whom Bengal was partitioned in 1905 (Lord Curzon).
    "viceroy": {"key": "curzon", "C10-M3": "minto", "C10-M2": "hardinge", "C10-M4": "chelmsford"},
    # Which statement about Bipin Chandra Pal is correct (an Extremist, of Lal-Bal-Pal).
    "pal": {"key": "pal_extremist", "C10-M1": "pal_moderate", "C10-M7": "pal_secret_society",
            "C10-M4": "pal_gandhi_lieutenant"},
    # (1) Tilak and Besant set up two separate Home Rule Leagues in 1916; (2) at Lucknow, 1916, the Congress
    # accepted separate electorates for Muslims; (3) Moderates and Extremists came together again at Lucknow, 1916.
    "lucknow": {"key": "all_three", "C10-M6": "one_and_two", "C10-M8": "one_and_three", "C10-M9": "two_and_three"},
    # Which session-event pair is right (Calcutta, 1906: swaraj declared the goal).
    "sessions": {"key": "calcutta_swaraj", "C10-M5": "lucknow_league_founded", "C10-M8": "lucknow_rejects_separate",
                 "C10-M6": "surat_reunion"},
    # Which statement about the partition is correct (it came into effect on 16 October 1905, a day of mourning).
    "partition": {"key": "effect_16_october", "C10-M10": "openly_religious_aim", "C10-M2": "undone_1909",
                  "C10-M4": "gandhi_led_protest"},
    # What Tilak is rightly linked with (the Ganapati and Shivaji festivals).
    "tilak": {"key": "festivals", "C10-M1": "servants_of_india", "C10-M9": "one_joint_league",
              "C10-M7": "anushilan"},
}
MODELS = mixed_models("C10", TABLE, 10)
