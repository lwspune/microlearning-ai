"""C01 Object-Oriented Programming: answer models from a table keyed by params["q"] (named answers)."""
from ._mix import mixed_models

TABLE = {
    # The statement that correctly contrasts POP with OOP.
    "compare": {"key": "split_functions_objects", "C01-M1": "pop_bottom_up", "C01-M7": "pop_cpp_java",
                "C01-M6": "both_global_data"},
    # The one that is NOT a feature of OOP.
    "not_feature": {"key": "procedure_emphasis", "C01-M1": "bottom_up_design", "C01-M6": "message_calls",
                    "C01-M5": "run_time_choice"},
    # The correct pairing of an OOP idea with its meaning.
    "pairing": {"key": "inheritance_acquire", "C01-M4": "polymorphism_acquire", "C01-M3": "encapsulation_essentials",
                "C01-M2": "object_template"},
    # The one that is NOT a benefit of OOP.
    "not_benefit": {"key": "global_data_free", "C01-M6": "data_hiding_safe", "C01-M8": "objects_coexist",
                    "C01-M4": "inheritance_reuse"},
    # The correct statement about class Box and the declaration Box b1, b2.
    "box_objects": {"key": "box_class_objects", "C01-M2": "objects_new_classes", "C01-M6": "outside_sets_length",
                    "C01-M8": "shared_length"},
    # The correct statement among mixed OOP ideas.
    "statement": {"key": "class_adt", "C01-M5": "binding_compile_time", "C01-M7": "c_object_oriented",
                  "C01-M1": "oop_top_down"},
}
MODELS = mixed_models("C01", TABLE, 8)
