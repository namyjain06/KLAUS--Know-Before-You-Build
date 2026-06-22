import re

def detect_contradictions(requirements: list) -> list:
    """
    Scans a list of requirement dicts for contradictions.
    Each requirement is a dict: {"id": int, "text": str}.
    Returns a list of contradiction findings matching the Feature 3 format.
    """
    findings = []
    
    # Extract texts
    req_texts = [r.get("text", "") for r in requirements]
    
    offline_reqs = []
    internet_reqs = []
    
    for text in req_texts:
        if re.search(r'\boffline\b', text, re.IGNORECASE):
            offline_reqs.append(text)
        if re.search(r'\binternet\b|\bonline\b|\bconnection\b', text, re.IGNORECASE) and re.search(r'\bmandatory\b|\brequired\b|\bmust\b', text, re.IGNORECASE):
            internet_reqs.append(text)
            
    for off in offline_reqs:
        for net in internet_reqs:
            findings.append({
                "type": "Contradiction",
                "requirement_1": off,
                "requirement_2": net,
                "recommendation": "Clarify synchronization strategy"
            })
            
    return findings
