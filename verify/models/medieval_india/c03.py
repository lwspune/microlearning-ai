"""C03 The Delhi Sultanate: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Order: (1) Firuz Shah's canals (2) Raziyya rules (3) Muhammad Tughluq's token coins (4) Alauddin's price control.
    "order_rulers": {"key": "order_2431", "C03-M1": "order_2314", "C03-M3": "order_2341", "C03-M6": "order_2413"},
    # Which statement about Alauddin Khalji is correct.
    "alauddin": {"key": "cash_and_prices", "C03-M3": "token_coins", "C03-M4": "iqtas_no_prices", "C03-M5": "fair_price_peasants"},
    # Who moved Delhi's people to Daulatabad and issued token coins.
    "daulatabad": {"key": "muhammad_tughluq", "C03-M3": "alauddin_khalji", "C03-M6": "firuz_shah", "C03-M8": "sikandar_lodi"},
    # Which statement about the iqta is correct.
    "iqta": {"key": "revenue_as_pay", "C03-M4": "alauddin_army_iqtas", "C03-M7": "owned_outright", "C03-M9": "mansab_rank"},
    # Order: (1) Timur sacks Delhi (2) Bahlul Lodi takes the throne (3) Alauddin beats back Mongol raids (4) Khizr Khan
    # founds the Sayyid dynasty.
    "order_events": {"key": "order_3142", "C03-M1": "order_1324", "C03-M2": "order_3124", "C03-M10": "order_3421"},
    # Which pair is correctly matched.
    "pairs": {"key": "firuz_canals", "C03-M2": "khizr_panipat", "C03-M3": "alauddin_tokens", "C03-M8": "sikandar_daulatabad"},
}
MODELS = mixed_models("C03", TABLE, 10)
