"""C03 Pressure Belts and Planetary Winds: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Where the southern hemisphere's trade winds blow from, and to.
    "trades_south": {"key": "se_to_nw", "C03-M7": "ne_to_sw", "C03-M3": "nw_to_se", "C03-M2": "sw_to_ne"},
    # Where the Roaring Forties blow, and from which direction.
    "forties": {"key": "south_from_nw", "C03-M8": "north_from_sw", "C03-M2": "south_from_ne", "C03-M4": "south_from_se"},
    # Why the subpolar lows form.
    "subpolar": {"key": "westerlies_meet_easterlies", "C03-M5": "ground_heated", "C03-M9": "cold_air_sinks",
                 "C03-M4": "winds_blow_out"},
    # How air moves in a southern hemisphere anticyclone.
    "anticyclone_south": {"key": "sink_out_anti", "C03-M4": "conv_rise_anti", "C03-M7": "sink_out_clock",
                          "C03-M9": "conv_rise_clock"},
    # The one correct statement among four.
    "statement": {"key": "westerlies_sth_to_spl", "C03-M1": "coriolis_max_equator", "C03-M6": "doldrums_at_30",
                  "C03-M10": "july_shift_south"},
    # The belt the ITCZ lies in, and what its air mostly does.
    "itcz": {"key": "el_rises", "C03-M6": "sth_sinks", "C03-M9": "el_sinks", "C03-M4": "sth_rises"},
}
MODELS = mixed_models("C03", TABLE, 10)
