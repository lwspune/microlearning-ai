"""C01 Roots, Prefixes and Suffixes: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Synonym of "indelible" (in- not + del wipe out + -ible can be): cannot be wiped out.
    "indelible": {"key": "permanent", "C01-M5": "erasable", "C01-M1": "inedible", "C01-M3": "heroic"},
    # Antonym of "indigenous" (in- within + gen born): native, so its opposite is foreign.
    "indigenous": {"key": "foreign", "C01-M4": "native", "C01-M1": "indigent", "C01-M3": "unnatural"},
    # Synonym of "egregious" (e- out + greg flock, now outstandingly bad) in a sentence on rights violations.
    "egregious": {"key": "flagrant", "C01-M6": "distinguished", "C01-M1": "gregarious", "C01-M2": "concealed"},
    # Antonym of "hapless" (hap luck + -less without): unlucky, so its opposite is fortunate.
    "hapless": {"key": "fortunate", "C01-M2": "wretched", "C01-M1": "helpless", "C01-M3": "rural"},
    # One word for "one who hates mankind" (miso- hate + anthrop human).
    "misanthrope": {"key": "misanthrope", "C01-M2": "philanthropist", "C01-M5": "anthropologist", "C01-M3": "cynic"},
    # Antonym of "benevolent" (bene- well + vol wish): kind, so its opposite is malevolent.
    "benevolent": {"key": "malevolent", "C01-M2": "charitable", "C01-M1": "ambivalent", "C01-M5": "unwilling"},
}
MODELS = mixed_models("C01", TABLE, 6)
