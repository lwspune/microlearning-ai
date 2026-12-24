"""C15 Quit India and the INA: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about the Quit India resolution is correct (AICC, Bombay, 8 August 1942).
    "resolution": {"key": "aicc_bombay_1942", "C15-M1": "cripps_in_reply", "C15-M2": "lahore_purna_swaraj",
                   "C15-M3": "chosen_individuals"},
    # Which was a feature of the Quit India movement (parallel governments: Ballia, Tamluk, Satara).
    "movement": {"key": "parallel_governments", "C15-M4": "league_cpi_joined", "C15-M5": "gandhi_toured",
                 "C15-M6": "called_off_violence"},
    # Order: (1) Quit India resolution 1942; (2) Simla Conference 1945; (3) individual satyagraha 1940;
    # (4) Cripps Mission 1942 (March). Key 3, 4, 1, 2.
    "order": {"key": "order_3412", "C15-M1": "order_3142", "C15-M3": "order_4312", "C15-M7": "order_2341"},
    # Which statement about the Cripps Mission is correct (dominion status after the war; provinces could stay out).
    "cripps": {"key": "dominion_opt_out", "C15-M7": "indian_council", "C15-M3": "individual_after_cripps",
               "C15-M1": "reply_to_quit_india"},
    # Which statement about the Provisional Government of Free India is correct (Subhas Bose, Singapore, 1943).
    "provisional": {"key": "singapore_1943", "C15-M8": "berlin_1942", "C15-M9": "rash_behari_tokyo",
                    "C15-M10": "imphal_1944"},
    # Which statement about the INA is correct (three officers tried at the Red Fort, 1945).
    "ina": {"key": "red_fort_trial", "C15-M8": "commanded_from_berlin", "C15-M9": "mohan_singh_took_over",
            "C15-M10": "held_imphal_kohima"},
}
MODELS = mixed_models("C15", TABLE, 10)
