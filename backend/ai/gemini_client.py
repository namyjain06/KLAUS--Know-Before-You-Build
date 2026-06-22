import json
import re
import google.generativeai as genai
from backend.config import settings

def analyze_requirements_with_gemini(requirements_text: str) -> list:
    """
    Calls Google Gemini 2.5 Flash API to analyze requirements text.
    Identifies:
      - Ambiguities (returns list with finding, evidence, source, reasoning, action)
      - Contradictions
      - Missing Components
    Returns a list of finding dicts matching the AuditFinding DB model schema.
    """
    if not settings.GEMINI_API_KEY:
        print("GEMINI_API_KEY is not configured. Skipping Gemini analysis.")
        return []
        
    try:
        genai.configure(api_key=settings.GEMINI_API_KEY)
        model = genai.GenerativeModel("gemini-2.5-flash")
        
        prompt = f"""
        You are an expert software requirement auditor.
        Analyze these software requirements and identify:
        1. Ambiguities (vague, subjective, or non-measurable statements like "fast", "easy", "scalable", "secure", "flexible", "user friendly").
        2. Contradictions (clauses that directly conflict with each other, e.g. supporting offline mode but stating internet is mandatory).
        3. Missing Components (modules that should exist based on standard workflows, e.g. if Auth is present, check for password reset, email verification, rate limiting, account lockout; if Payment is present, check for refunds, invoices, transaction history; if Booking is present, check for cancellation, availability, notifications).

        Requirements text:
        \"\"\"{requirements_text}\"\"\"

        Return a STRICT JSON response containing a list of findings. Do not include any markdown backticks, explanations, or text outside the JSON.
        The JSON structure MUST be:
        {{
          "findings": [
            {{
              "finding": "Short descriptive name of the finding, e.g., 'Ambiguous Performance SLA' or 'Requirement Contradiction' or 'Missing Password Reset'",
              "evidence": "Exact quote or requirement text showing the issue",
              "source": "Section or requirement reference if visible, or a short identifier",
              "reasoning": "Detailed explanation of why this is a finding (e.g. subjective term used, conflicting statements, missing security measure)",
              "action": "Clear actionable recommendation on how to resolve the finding"
            }}
          ]
        }}
        """
        
        response = model.generate_content(
            prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        
        content = response.text.strip()
        if content.startswith("```"):
            match = re.search(r'```(?:json)?\s*([\s\S]*?)\s*```', content)
            if match:
                content = match.group(1).strip()
                
        data = json.loads(content)
        return data.get("findings", [])
        
    except Exception as e:
        print(f"Error calling Gemini API: {e}")
        return []
