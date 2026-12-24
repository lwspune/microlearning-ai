"""C08 Religious Reform and Revival: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Dayananda: (1) opposed idol worship; (2) held the Vedas infallible; (3) founded the Ramakrishna Mission.
    "dayananda": {"key": "one_and_two", "C08-M4": "two_and_three", "C08-M5": "one_and_three", "C08-M1": "all_three"},
    # Which statement about Swami Vivekananda is correct (spoke at Chicago, 1893).
    "vivekananda": {"key": "chicago_1893", "C08-M1": "founded_arya_samaj", "C08-M2": "joined_guru_mission",
                    "C08-M7": "no_social_work"},
    # Which body is correctly matched with its founder (Arya Samaj: Dayananda Saraswati).
    "founders": {"key": "arya_dayananda", "C08-M2": "mission_ramakrishna", "C08-M3": "ts_besant",
                 "C08-M6": "deoband_sayyid"},
    # Which statement about Annie Besant and the Theosophical Society is correct (president from 1907).
    "besant": {"key": "led_from_1907", "C08-M3": "founded_in_india", "C08-M8": "scorned_hindu_thought",
               "C08-M9": "led_from_belur"},
    # Sayyid Ahmad Khan: (1) founded the MAO College, 1875; (2) founded the Darul Uloom, Deoband; (3) other faiths gave.
    "sayyid": {"key": "one_and_three", "C08-M8": "one_and_two", "C08-M10": "two_and_three", "C08-M6": "all_three"},
    # Which body is correctly matched with its place (Singh Sabha: Amritsar).
    "places": {"key": "singh_sabha_amritsar", "C08-M9": "mission_adyar", "C08-M6": "darul_uloom_aligarh",
               "C08-M3": "ts_madras"},
}
MODELS = mixed_models("C08", TABLE, 10)
