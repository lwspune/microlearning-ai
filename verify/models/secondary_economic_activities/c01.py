"""C01 raw material to product: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Which of these is a secondary activity?
    "q1": {"key": "making_paper_wood", "C01-M1": "cutting_trees_wood", "C01-M2": "carrying_wood_lorry", "C01-M4": "none_only_machines"},
    # Secondary activities are said to add value. What does this mean?
    "q2": {"key": "changed_product_more", "C01-M3": "product_costs_same", "C01-M2": "seller_raises_price", "C01-M1": "nature_gives_better"},
    # Workers are building a bridge. What kind of activity is it?
    "q3": {"key": "secondary_construction_makes", "C01-M4": "not_secondary_outside", "C01-M2": "tertiary_people_will", "C01-M1": "primary_stands_ground"},
    # A factory buys milk and sells cheese. What is its raw material, and where did it come from?
    "q4": {"key": "milk_primary_activity", "C01-M1": "milk_secondary_activity", "C01-M3": "cheese_worth_same", "C01-M2": "cheese_tertiary_activity"},
    # Which list is in the order primary, secondary, tertiary?
    "q5": {"key": "mining_iron_ore", "C01-M1": "making_steel_mining", "C01-M2": "mining_iron_ore_selling", "C01-M4": "selling_steel_making"},
    # Fruit rots in days, but jam keeps for months. Which benefit of secondary activity does this show?
    "q6": {"key": "product_becomes_more", "C01-M3": "product_keeps_worth", "C01-M2": "product_reaches_shop", "C01-M1": "product_taken_nature"},
}
MODELS = mixed_models("C01", TABLE, 4)
