"""C03 Ordering the Sentences of a Paragraph: answer models from a table keyed by params["q"] (named answers:
the order of P, Q, R, S between the fixed S1 and S6)."""
from ._mix import mixed_models

TABLE = {
    # Roads (NDA 2025 Apr): S6 "It passes through Howrah..." needs the Grand Trunk Road (Q) just before it; P (since
    # ancient times) carries on from S1, R gives its ancient case, S "continued ... late medieval" follows R.
    "roads": {"key": "prsq", "C03-M5": "qprs", "C03-M2": "prqs", "C03-M6": "psrq"},
    # Sufism (NDA 2025 Sep, NCERT Themes II): S names tasawwuf, P "this term ... several ways", Q "some scholars",
    # R "Others", then S6 "It may also have been suffa".
    "sufism": {"key": "spqr", "C03-M3": "sqpr", "C03-M2": "pqrs", "C03-M4": "sprq"},
    # Vijayanagara (NDA 2025 Sep, NCERT Themes II): founded (S), heyday (P), sacked 1565 (R), ruin and memory of the
    # people (Q), then S6 "They remembered it as Hampi".
    "vijayanagara": {"key": "sprq", "C03-M5": "rqsp", "C03-M2": "psqr", "C03-M6": "srpq"},
    # Pond (authored): its women walked (P), the pond planned (Q), dug it (S), it filled (R), the walk ended (S6).
    "pond": {"key": "pqsr", "C03-M6": "qsrp", "C03-M4": "psqr", "C03-M3": "qpsr"},
    # Bridge (authored): So ... by boat (R), the boat could not cross (P), engineers sent (S), they built it (Q),
    # S6 "Since then".
    "bridge": {"key": "rpsq", "C03-M1": "sqrp", "C03-M3": "rspq", "C03-M2": "rsqp"},
    # Cadet (authored): first hour (Q), after breakfast (P), "Thus, by lunch" (R), the afternoon (S), S6 after dinner.
    "cadet": {"key": "qprs", "C03-M7": "qpsr", "C03-M6": "sqpr", "C03-M4": "qrps"},
}
MODELS = mixed_models("C03", TABLE, 7)
