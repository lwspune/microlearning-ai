"""C17 India after 1947: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # How Hyderabad joined India (the Indian Army moved in, Operation Polo, September 1948).
    "hyderabad": {"key": "operation_polo", "C17-M1": "plebiscite", "C17-M2": "signed_for_help",
                  "C17-M3": "operation_vijay"},
    # (1) Patel, with V. P. Menon, got most rulers to sign the Instrument of Accession; (2) Junagadh's Nawab wanted
    # Pakistan, and a plebiscite in 1948 went for India; (3) Hari Singh signed in October 1947 after raiders from
    # Pakistan attacked. All three are correct.
    "integration": {"key": "one_and_two", "C17-M2": "all_three", "C17-M4": "two_and_three",
                    "C17-M1": "one_and_three"},
    # (1) Andhra State 1953, after Potti Sriramulu died fasting (true); (2) the Constitution of 1950 drew the states
    # by language (false); (3) Bombay split into Maharashtra and Gujarat in 1960 (true). Key 1 and 3.
    "linguistic": {"key": "one_and_three", "C17-M5": "all_three", "C17-M6": "two_and_three",
                   "C17-M7": "one_and_two"},
    # Order: (a) Goa freed, Dec 1961; (b) first general election, 1951-52; (c) Constitution in force, Jan 1950;
    # (d) Andhra State formed, Oct 1953. Key c, b, d, a.
    "order": {"key": "c_b_d_a", "C17-M3": "a_c_b_d", "C17-M8": "b_c_d_a", "C17-M5": "d_c_b_a"},
    # The first general election (1951-52): held under the new Constitution, run by the Election Commission with
    # Sukumar Sen as the first Chief Election Commissioner.
    "election": {"key": "sukumar_sen_ec", "C17-M8": "assembly_1946", "C17-M9": "property_vote",
                 "C17-M4": "patel_won"},
    # How Goa became part of India (Indian troops ended Portuguese rule in December 1961, Operation Vijay).
    "goa": {"key": "vijay_1961", "C17-M3": "accession_1947", "C17-M1": "plebiscite_goa",
            "C17-M10": "treaty_1954"},
}
MODELS = mixed_models("C17", TABLE, 10)
