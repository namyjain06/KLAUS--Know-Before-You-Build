import re

AMBIGUITY_RULES = [
    {
        "pattern": r"\b(fast)\b",
        "evidence": "No measurable latency specified",
        "recommendation": "Specify target response time under peak load"
    },
    {
        "pattern": r"\b(easy)\b",
        "evidence": "Subjective usability metric",
        "recommendation": "Define usability standard or maximum steps for completion"
    },
    {
        "pattern": r"\b(scalable)\b",
        "evidence": "Vague scalability target",
        "recommendation": "Specify horizontal/vertical scaling limits or concurrent user goals"
    },
    {
        "pattern": r"\b(secure)\b",
        "evidence": "General security statement without specific standards",
        "recommendation": "Reference encryption standards (e.g. AES-256) and auth protocols"
    },
    {
        "pattern": r"\b(flexible)\b",
        "evidence": "Subjective quality attribute",
        "recommendation": "Specify modularity or configuration capabilities"
    },
    {
        "pattern": r"\b(user[- ]friendly)\b",
        "evidence": "Subjective usability metric",
        "recommendation": "Define quantitative user acceptance criteria"
    }
]

def detect_ambiguities(requirements: list) -> list:
    """
    Scans a list of requirement dicts for ambiguous terms.
    Each requirement is a dict: {"id": int, "text": str}.
    Returns a list of finding dicts matching the Feature 2 format.
    """
    findings = []
    for req in requirements:
        text = req.get("text", "")
        for rule in AMBIGUITY_RULES:
            if re.search(rule["pattern"], text, re.IGNORECASE):
                findings.append({
                    "type": "Ambiguous Requirement",
                    "requirement": text,
                    "evidence": rule["evidence"],
                    "recommendation": rule["recommendation"]
                })
    return findings
