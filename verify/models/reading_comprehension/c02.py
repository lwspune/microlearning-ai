"""C02 Inference, Main Idea and Tone: answer models from a table keyed by params["q"] (named answers).

M1 an inference that goes too far (a cause, result or forecast the lines do not make certain), M2 too strong (some to
all, can to only or never), M3 a fact true in the world but not drawn from the passage, M4 a stated line taken as the
implied point, M5 a main idea or title too narrow (one detail or example), M6 too broad (wider than the passage),
M7 tone judged by the topic, not the author's words, M8 irony taken at face value, M9 a view the passage reports
taken as the author's, M10 a passage called objective because it reports events, missing its judging words.
"""
from ._mix import mixed_models

TABLE = {
    # Ragi: rice and sugarcane need far more water, and it comes mostly from wells -> more drawn from wells.
    "ragi_infer": {"key": "more_well_water", "C02-M1": "wells_will_refill", "C02-M2": "never_borrow",
                   "C02-M3": "ragi_calcium"},
    # Ragi: "no longer borrow money to dig new wells" implies some used to borrow; implied, not stated.
    "ragi_implied": {"key": "used_to_borrow", "C02-M4": "few_rains_keeps", "C02-M1": "rice_price_fell",
                     "C02-M2": "all_earn_less"},
    # Sacred groves: title that covers the whole passage.
    "grove_title": {"key": "faith_protects_forests", "C02-M5": "springs_of_ghats", "C02-M6": "village_religion",
                    "C02-M9": "customs_waste_land"},
    # Sacred groves: the author ("Yet ...") would agree that clearing a grove can cost a village its spring.
    "grove_agree": {"key": "clearing_costs_spring", "C02-M9": "better_as_roads", "C02-M2": "only_religious_rule",
                    "C02-M1": "springs_water_district"},
    # Town planners: mock praise of bad public works -> sarcastic.
    "town_tone": {"key": "sarcastic", "C02-M8": "appreciative", "C02-M7": "pessimistic", "C02-M10": "objective"},
    # Town planners: the main point is that the public works are planned and carried out badly.
    "town_main": {"key": "works_done_badly", "C02-M1": "replace_planners", "C02-M5": "footpaths_parking",
                  "C02-M6": "towns_outgrow_plans"},
}
MODELS = mixed_models("C02", TABLE, 10)
