"""C03 trade: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Trade between India and Sri Lanka alone is an example of
    "q1": {"key": "bilateral_trade_3", "C03-M2": "multilateral_trade_3", "C03-M3": "trade_like_goods", "C03-M1": "trade_which_one"},
    # Why do the Gulf countries import grain?
    "q2": {"key": "have_oil_but", "C03-M3": "grow_much_grain", "C03-M5": "have_grain_spare", "C03-M4": "will_not_buy"},
    # Country C grows tea but no coffee; country D grows coffee but no tea. What is likely?
    "q3": {"key": "trade_both_gain", "C03-M1": "trade_but_only", "C03-M3": "do_not_trade", "C03-M4": "each_grows_both"},
    # Growing tea in glasshouses in Britain would cost far more than buying it from Sri Lanka. What should
    "q4": {"key": "import_tea_3", "C03-M4": "grow_home_buying", "C03-M5": "export_tea_sri", "C03-M1": "stop_trading_sri"},
    # Iranian carpets and Chinese porcelain are bought all over the world. Which factor in trade is this?
    "q5": {"key": "culture_special_arts", "C03-M3": "sameness_every_country", "C03-M5": "import_iran_buys", "C03-M2": "bilateral_trade_only"},
    # What does a policy of free trade do?
    "q6": {"key": "lets_people_buy", "C03-M5": "lets_country_import", "C03-M4": "makes_country_produce", "C03-M2": "limits_trade_two"},
}
MODELS = mixed_models("C03", TABLE, 5)
