"""C01 settlement types: answer models from a table keyed by params["q"], one named answer per option."""
from ._mix import mixed_models

TABLE = {
    # Houses stand close together in one group with farmland all round them. What type of settlement is th
    "q1": {"key": "compact_settlement_3", "C01-M1": "dispersed_settlement_3", "C01-M2": "isolated_settlement_only", "C01-M4": "no_type_depends"},
    # For a long time, fear of attack by outsiders led people to build
    "q2": {"key": "nucleated_settlements_3", "C01-M1": "dispersed_settlements_3", "C01-M3": "no_differently_only", "C01-M2": "settlements_single_house"},
    # On what basis are settlements divided into compact, semi-clustered, dispersed and isolated?
    "q3": {"key": "spacing_between_houses", "C01-M2": "number_people_them", "C01-M3": "rainfall_soil_place", "C01-M4": "height_land_above"},
    # In a dry region, where are you most likely to find the houses?
    "q4": {"key": "along_source_water", "C01-M4": "spread_evenly_over", "C01-M3": "wherever_army_once", "C01-M2": "hilltops_one_house"},
    # A hamlet has only eight houses, all standing close together. Which description is right?
    "q5": {"key": "small_compact_3", "C01-M2": "dispersed_has_few", "C01-M1": "dispersed_houses_close", "C01-M4": "isolated_all_water"},
    # Which place is the least likely to have a settlement?
    "q6": {"key": "steep_dry_hillside", "C01-M4": "level_river_bank", "C01-M3": "plain_no_fort", "C01-M1": "flat_field_crossroads"},
}
MODELS = mixed_models("C01", TABLE, 4)
