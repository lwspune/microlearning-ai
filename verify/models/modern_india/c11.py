"""C11 The Revolutionaries: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Who organised the secret society Abhinav Bharat in 1904 (V. D. Savarkar).
    "abhinav": {"key": "savarkar", "C11-M1": "shyamji_krishna_varma", "C11-M2": "barindra_ghosh",
                "C11-M3": "har_dayal"},
    # (1) Muzaffarpur bomb (1908) meant for Kingsford killed two Englishwomen; (2) Aurobindo acquitted in the
    # Alipore case; (3) Ghadar Party set up in 1913 by Indians in North America, headquarters San Francisco.
    "first_phase": {"key": "all_three", "C11-M4": "two_and_three", "C11-M5": "one_and_three",
                    "C11-M3": "one_and_two"},
    # Which statement about the HRA is correct (formed 1924; its men robbed the Kakori train, 1925).
    "hra": {"key": "hra_1924_kakori", "C11-M6": "hra_1928_kotla", "C11-M3": "hra_san_francisco",
            "C11-M1": "hra_india_house"},
    # Which statement about the Assembly bombs of 8 April 1929 is correct (protest against the two Bills).
    "assembly": {"key": "against_bills", "C11-M4": "killed_members", "C11-M7": "with_rajguru_hanged",
                 "C11-M9": "avenge_jallianwala"},
    # The case in which Bhagat Singh, Rajguru and Sukhdev were sentenced to death (Lahore conspiracy, Saunders).
    "hanged": {"key": "lahore_saunders", "C11-M7": "assembly_case", "C11-M6": "kakori_case",
               "C11-M2": "delhi_hardinge"},
    # Which statement about the Chittagong armoury raid (1930) is correct (women such as Pritilata fought).
    "chittagong": {"key": "schoolteacher_congress", "C11-M10": "women_kept_out", "C11-M8": "alfred_park",
                   "C11-M2": "hsra_unit"},
}
MODELS = mixed_models("C11", TABLE, 10)
