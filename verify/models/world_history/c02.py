"""C02 The American and French Revolutions: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which pair of a person and a work or idea is correctly matched.
    "thinkers": {"key": "rousseau_social_contract", "C02-M1": "montesquieu_general_will",
                 "C02-M2": "locke_divine_right", "C02-M3": "washington_drafted"},
    # Which statement about the American War of Independence is correct.
    "american": {"key": "boycott_stamp_act", "C02-M3": "washington_wrote_declaration",
                 "C02-M4": "first_congress_declaration", "C02-M5": "france_sided_britain"},
    # Which statement about France in 1789 is correct.
    "france_1789": {"key": "third_estate_national_assembly", "C02-M6": "privileged_paid_taxes",
                    "C02-M7": "bastille_made_republic", "C02-M5": "france_stayed_out"},
    # Which statement about the Jacobins is correct.
    "jacobins": {"key": "robespierre_guillotined_1794", "C02-M8": "sans_culottes_rivals",
                 "C02-M7": "jacobins_ruled_from_1789", "C02-M9": "jacobins_gave_women_vote"},
    # Which statement about rights in the French Revolution is correct.
    "rights": {"key": "gouges_equal_rights", "C02-M9": "constitution_1791_women_vote",
               "C02-M2": "declaration_divine_right", "C02-M10": "code_restored_privileges"},
    # Which statement about Napoleon Bonaparte is correct.
    "napoleon": {"key": "waterloo_1815", "C02-M10": "code_restored_privileges",
                 "C02-M7": "napoleon_power_1789", "C02-M8": "napoleon_led_jacobins"},
}
MODELS = mixed_models("C02", TABLE, 10)
