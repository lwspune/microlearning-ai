"""C01 Clues That Link Sentences: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Right after "Ravi joined the NDA at seventeen": only "There he trained..." points back to S1 (there = the NDA,
    # he = Ravi). "These years" needs the three years; "After passing out" needs the training; "Finally" comes last.
    "cadet": {"key": "there_he_trained", "C01-M2": "these_years", "C01-M5": "after_passing_out",
              "C01-M3": "finally_commissioned"},
    # Raigad example (X) and the claim on Maratha hill forts (Y): the claim comes first, "For example" follows it.
    "forts": {"key": "y_for_example", "C01-M4": "y_the_points_back", "C01-M7": "x_case_leads_up",
              "C01-M3": "x_connector_opens"},
    # "Every winter, the Border Roads Organisation also clears snow...": "also" adds to something already said.
    "bro": {"key": "also", "C01-M5": "every_winter", "C01-M4": "the", "C01-M8": "bro_name"},
    # Right after "Why do the Western Ghats get heavy rain from June to September?": the answer begins.
    "ghats": {"key": "winds_strike", "C01-M2": "they_cool", "C01-M3": "as_a_result", "C01-M1": "eastern_slopes"},
    # Flood (X) and "This was because of a cloudburst" (Y): "This" points back, "because" gives the cause after.
    "flood": {"key": "x_this_points_back", "C01-M5": "x_time_word_opens", "C01-M6": "y_this_introduces",
              "C01-M9": "y_cause_first"},
    # "On 26 January, they march past the President in New Delhi": "they" needs a plural noun named before.
    "parade": {"key": "they", "C01-M5": "on_26_january", "C01-M4": "the_president", "C01-M8": "new_delhi"},
}
MODELS = mixed_models("C01", TABLE, 9)
