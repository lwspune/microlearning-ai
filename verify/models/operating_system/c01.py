"""C01 What an Operating System Does: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The correct statement about an operating system.
    "what_os": {"key": "manages_resources", "C01-M1": "app_program", "C01-M2": "starts_only",
                "C01-M3": "memory_keeps_files"},
    # Thirty students at terminals of one single-CPU computer, each with a quick reply: the type of OS.
    "lab": {"key": "time_sharing", "C01-M5": "batch", "C01-M6": "real_time", "C01-M8": "distributed"},
    # The correct statement about real-time and other systems.
    "real_time": {"key": "airbag_hard", "C01-M7": "video_call_hard", "C01-M6": "time_sharing_is_rt",
                  "C01-M10": "one_cpu_same_instant"},
    # The correct statement about the types of operating system.
    "types": {"key": "multiprog_busy", "C01-M5": "batch_quick_reply", "C01-M4": "multiprog_many_cpus",
              "C01-M8": "distributed_name_machine"},
    # A search shared out among thousands of computers that work as one: the type of system.
    "search": {"key": "distributed", "C01-M8": "network_os", "C01-M4": "multiprocessing", "C01-M6": "real_time"},
    # The correct statement about sharing the CPU.
    "cpu_share": {"key": "time_slice_turn", "C01-M9": "internal_from_outside", "C01-M5": "ts_runs_to_end",
                  "C01-M11": "slice_whole_run"},
}
MODELS = mixed_models("C01", TABLE, 11)
