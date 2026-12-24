"""C03 Earthquakes and Seismic Waves: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which statement about an earthquake (focus, epicentre, intensity, depth) is correct.
    "focus": {"key": "epicentre_above_focus", "C03-M4": "surface_waves_first", "C03-M7": "intensity_same", "C03-M9": "deep_more_damage"},
    # Which statement is NOT correct: the key is the one false statement (S waves cross the outer core).
    "not_correct": {"key": "s_cross_core", "C03-M4": "surface_last", "C03-M3": "p_like_sound", "C03-M1": "focus_below"},
    # Which statement about earthquakes (kinds, focus, scales) is correct.
    "general": {"key": "tectonic_most", "C03-M1": "focus_on_surface", "C03-M7": "seismograph_intensity", "C03-M8": "six_slightly_more"},
    # (1) 105 to 145 degrees is a shadow zone for both P and S; (2) the P-wave shadow zone is much larger.
    "shadow": {"key": "one_only", "C03-M2": "two_only", "C03-M5": "both_true", "C03-M6": "neither_true"},
    # Magnitude 7 compared with magnitude 5 on the Richter scale.
    "richter": {"key": "about_1000", "C03-M10": "about_100", "C03-M8": "about_1_4", "C03-M7": "always_more_damage"},
    # What seismographs beyond about 145 degrees from the epicentre record.
    "beyond145": {"key": "p_not_s", "C03-M5": "s_not_p", "C03-M6": "no_p_no_s", "C03-M2": "p_and_s"},
}
MODELS = mixed_models("C03", TABLE, 10)
