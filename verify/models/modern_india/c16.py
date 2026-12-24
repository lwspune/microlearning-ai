"""C16 Independence and Partition: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # (1) a Union of British India and the states, for foreign affairs, defence, communications: true;
    # (2) three sections, Bengal and Assam as Section C: true; (3) the League rejected it at once: false
    # (it accepted on 6 June 1946 and withdrew in July 1946). Key 1 and 2.
    "statements": {"key": "one_and_two", "C16-M6": "all_three", "C16-M1": "two_and_three",
                   "C16-M3": "one_and_three"},
    # Referendums under the 3 June Plan: the NWFP and Sylhet district (July 1947).
    "referendum": {"key": "nwfp_sylhet", "C16-M9": "punjab_bengal", "C16-M2": "hyderabad_travancore",
                   "C16-M1": "bengal_assam"},
    # Order: (a) Attlee's statement, 20 Feb 1947; (b) Constituent Assembly first met, 9 Dec 1946;
    # (c) Direct Action Day, 16 Aug 1946; (d) the 3 June Plan, 1947. Key c, b, a, d.
    "order": {"key": "c_b_a_d", "C16-M7": "c_b_d_a", "C16-M4": "c_a_d_b", "C16-M10": "b_a_d_c"},
    # The Constituent Assembly: elected by the provincial assemblies (July 1946).
    "assembly": {"key": "provincial_assemblies", "C16-M4": "adult_franchise", "C16-M5": "sinha_permanent",
                 "C16-M6": "league_attended"},
    # Attlee, 20 February 1947: power to pass into Indian hands by June 1948 at the latest.
    "attlee": {"key": "by_june_1948", "C16-M7": "on_15_august", "C16-M1": "split_as_mission_planned",
               "C16-M2": "states_to_india"},
    # Gandhi in Noakhali (November 1946 to early 1947): to restore peace after the riots.
    "noakhali": {"key": "calm_riots", "C16-M10": "refugees_after_border", "C16-M9": "referendum_campaign",
                 "C16-M8": "boundary_commission"},
}
MODELS = mixed_models("C16", TABLE, 10)
