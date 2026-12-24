"""C03 Files and Disks: answer models from a table keyed by params["q"].

Times are in milliseconds. One rotation takes 60,000 / rpm ms; the average latency is half of that; one sector's
transfer time is the rotation time / sectors per track; access time = seek + latency + transfer.
params["q"]:
  "seek_def": named. "latency": inputs rpm, seek. "access": inputs rpm, sectors, seek. "cylinder": inputs platters,
  tracks. "dirs": named. "methods": named.
M1 swaps seek time and latency; M2 mixes transmission time with the other delays; M3 takes seek time as the whole
access time; M4 takes a full rotation as the average latency; M5 leaves latency out of the access time; M6 takes a
whole rotation as one sector's transfer time; M7 reads rpm as revolutions per second; M8 takes a cylinder as one
surface's tracks; M9 counts one surface per platter; M10 takes a cylinder as every track of the pack; M11 thinks a
single-level directory keeps users' names apart; M12 gives a two-level directory subdirectories; M13 thinks a tree
needs names unique across the disk; M14 thinks a tape gives direct access; M15 thinks an index holds the records;
M16 thinks a disk file can be read only directly."""
from ._mix import mixed_models


def rotation(v):
    """One rotation, in ms."""
    return 60000 / v["rpm"]


TABLE = {
    # The definition of seek time.
    "seek_def": {"key": "head_to_track", "C03-M1": "sector_rotates", "C03-M2": "read_data",
                 "C03-M3": "request_to_data"},
    # The average rotational latency from the rpm.
    "latency": {"key": lambda v: rotation(v) / 2, "C03-M4": lambda v: rotation(v), "C03-M1": lambda v: v["seek"],
                "C03-M7": lambda v: 1000 / v["rpm"] / 2},
    # The average access time to read one sector.
    "access": {"key": lambda v: v["seek"] + rotation(v) / 2 + rotation(v) / v["sectors"],
               "C03-M4": lambda v: v["seek"] + rotation(v) + rotation(v) / v["sectors"],
               "C03-M5": lambda v: v["seek"] + rotation(v) / v["sectors"],
               "C03-M6": lambda v: v["seek"] + rotation(v) / 2 + rotation(v)},
    # The number of tracks in one cylinder of a pack recorded on both surfaces.
    "cylinder": {"key": lambda v: 2 * v["platters"], "C03-M8": lambda v: v["tracks"],
                 "C03-M9": lambda v: v["platters"], "C03-M10": lambda v: 2 * v["platters"] * v["tracks"]},
    # The correct statement about directory structures.
    "dirs": {"key": "two_level_mfd", "C03-M11": "single_level_separate", "C03-M12": "tree_two_levels",
             "C03-M13": "tree_unique_names"},
    # The correct statement about file access methods.
    "methods": {"key": "direct_any_order", "C03-M14": "tape_direct", "C03-M15": "index_holds_records",
                "C03-M16": "disk_only_direct"},
}
MODELS = mixed_models("C03", TABLE, 16)
