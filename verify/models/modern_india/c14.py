"""C14 Purna Swaraj and Civil Disobedience: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Order: (1) Dandi march (Mar 1930), (2) Poona Pact (Sep 1932), (3) Communal Award (Aug 1932),
    # (4) Gandhi-Irwin Pact (Mar 1931). Key 1, 4, 3, 2.
    "order": {"key": "order_1432", "C14-M10": "order_1423", "C14-M8": "order_1324", "C14-M3": "order_3142"},
    # (1) Patel led Bardoli 1928 against a revenue rise; (2) Nehru Report asked for dominion status;
    # (3) the Simon Commission had no Indian member, so the Congress boycotted it. All three true.
    "three": {"key": "one_and_three", "C14-M4": "two_and_three", "C14-M1": "all_three", "C14-M3": "one_and_two"},
    # Lahore, December 1929: Jawaharlal Nehru presided; purna swaraj adopted as the goal.
    "lahore": {"key": "nehru_purna_swaraj", "C14-M5": "patel_fundamental_rights", "C14-M1": "motilal_dominion",
               "C14-M6": "lajpat_non_cooperation"},
    # Salt satyagraha 1930: Khan Abdul Ghaffar Khan's Khudai Khidmatgars joined it in the North-West Frontier.
    "salt": {"key": "khudai_khidmatgars", "C14-M7": "naidu_vedaranyam", "C14-M4": "gandhi_dharasana",
             "C14-M2": "tax_on_makers_only"},
    # Gandhi-Irwin Pact, 5 March 1931: Gandhi to attend the Second RTC; non-violent prisoners freed.
    "pact": {"key": "second_rtc_prisoners", "C14-M8": "dominion_promised", "C14-M9": "all_three_rtcs",
             "C14-M5": "karachi_rejected"},
    # After the Second RTC: civil disobedience relaunched in 1932, withdrawn in 1934.
    "after": {"key": "relaunched_withdrawn_1934", "C14-M8": "never_resumed", "C14-M10": "fast_against_poona",
              "C14-M9": "congress_at_third_rtc"},
}
MODELS = mixed_models("C14", TABLE, 10)
