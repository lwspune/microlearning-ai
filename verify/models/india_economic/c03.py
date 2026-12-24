"""C03 Energy and Industries: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # Which steel plant was set up in 1964 with Soviet help in the Damodar basin of Jharkhand.
    "bokaro": {"key": "bokaro", "C03-M2": "bhilai", "C03-M1": "durgapur", "C03-M3": "jamshedpur"},
    # Which pair of a steel plant and the country that helped build it is correctly matched.
    "partners": {"key": "durgapur_uk", "C03-M1": "rourkela_ussr", "C03-M3": "jamshedpur_ussr", "C03-M4": "bhilai_west_germany"},
    # Which statement about India's steel plants is correct.
    "steel": {"key": "bhilai_tandula", "C03-M2": "jamshedpur_damodar_barakar", "C03-M5": "steel_near_cities", "C03-M6": "renukoot_steel"},
    # Which statement about India's nuclear power stations is correct.
    "nuclear": {"key": "tarapur_oldest", "C03-M7": "kalpakkam_gujarat", "C03-M9": "nuclear_renewable", "C03-M10": "kudankulam_1969"},
    # Which statement about India's power projects is correct.
    "power": {"key": "bhakra_sutlej", "C03-M8": "tehri_alaknanda", "C03-M7": "rawatbhata_mp", "C03-M9": "hydel_nonrenewable"},
    # Which statement about India's industries and power stations is correct.
    "industries": {"key": "jute_hugli", "C03-M6": "dhanbad_cotton", "C03-M10": "first_mill_ahmedabad", "C03-M5": "thermal_in_cities"},
}
MODELS = mixed_models("C03", TABLE, 10)
