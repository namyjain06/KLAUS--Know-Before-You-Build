import re

def extract_requirements(text: str) -> list:
    """
    Extracts individual requirements from a text block.
    Splits the text into sentences/bullet points, cleans them,
    and returns a list of dictionaries with 'id' and 'text'.
    """
    if not text:
        return []
        
    lines = text.split('\n')
    raw_sentences = []
    
    for line in lines:
        line = line.strip()
        if not line:
            continue
            
        # Remove bullet points or numbers from the beginning of the line
        line = re.sub(r'^(?:[-*•]|\d+(?:\.\d+)*\.?|[a-zA-Z]\))\s*', '', line).strip()
        if not line:
            continue
            
        # Split by periods, exclamation marks, or question marks followed by space
        parts = re.split(r'(?<=[.!?])\s+', line)
        for part in parts:
            part = part.strip()
            if part:
                # Strip trailing period
                if part.endswith('.'):
                    part = part[:-1].strip()
                if part:
                    raw_sentences.append(part)
                    
    requirements = []
    for idx, sentence in enumerate(raw_sentences, start=1):
        requirements.append({
            "id": idx,
            "text": sentence
        })
        
    return requirements
