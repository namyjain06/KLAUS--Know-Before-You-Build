import re

MODULE_RULES = {
    "Authentication": {
        "detect_keywords": [r"\blogin\b", r"\bregister\b", r"\bauthenticate\b", r"\bsignup\b", r"\bsign-in\b", r"\bsign-up\b", r"\bauthentication\b", r"\bauth\b"],
        "checks": [
            {
                "missing": "Password Reset",
                "keywords": [r"password reset", r"reset password", r"password recovery", r"recover password"],
                "recommendation": "Add password recovery workflow"
            },
            {
                "missing": "Email Verification",
                "keywords": [r"email verification", r"verify email", r"confirmation email", r"verify address"],
                "recommendation": "Add email verification workflow for new user accounts"
            },
            {
                "missing": "Rate Limiting",
                "keywords": [r"rate limit", r"rate-limiting", r"throttling", r"prevent brute force"],
                "recommendation": "Add rate limiting on authentication attempts to prevent brute force attacks"
            },
            {
                "missing": "Account Lockout",
                "keywords": [r"lockout", r"lock account", r"account lock"],
                "recommendation": "Lock accounts after a set number of failed login attempts"
            }
        ]
    },
    "Payment": {
        "detect_keywords": [r"\bpay\b", r"\bpayment\b", r"\bcheckout\b", r"\btransaction\b", r"\bpurchase\b", r"\bbilling\b"],
        "checks": [
            {
                "missing": "Refunds",
                "keywords": [r"refund", r"reimburse"],
                "recommendation": "Implement refund processing logic"
            },
            {
                "missing": "Invoices",
                "keywords": [r"invoice", r"receipt", r"billing statement"],
                "recommendation": "Generate invoices/receipts for payments"
            },
            {
                "missing": "Transaction History",
                "keywords": [r"transaction history", r"payment history", r"past transaction", r"order history"],
                "recommendation": "Provide transaction history view for users"
            }
        ]
    },
    "Booking": {
        "detect_keywords": [r"\bbook\b", r"\bbooking\b", r"\breservation\b", r"\breserve\b"],
        "checks": [
            {
                "missing": "Cancellation",
                "keywords": [r"cancel", r"cancellation"],
                "recommendation": "Define a booking cancellation policy and API workflow"
            },
            {
                "missing": "Availability",
                "keywords": [r"availability", r"available slot", r"check slot"],
                "recommendation": "Implement check for resource/room availability before booking"
            },
            {
                "missing": "Notifications",
                "keywords": [r"notification", r"alert", r"email", r"sms"],
                "recommendation": "Send notifications to users regarding their booking status"
            }
        ]
    }
}

def detect_missing_components(requirements: list) -> list:
    """
    Checks for missing security/business components in a list of requirements.
    Each requirement is a dict: {"id": int, "text": str}.
    Returns a list of missing component findings matching the Feature 4 format.
    """
    findings = []
    req_texts = [r.get("text", "") for r in requirements]
    combined_text = " ".join(req_texts)
    
    for module, rules in MODULE_RULES.items():
        module_detected = False
        for kw in rules["detect_keywords"]:
            if re.search(kw, combined_text, re.IGNORECASE):
                module_detected = True
                break
                
        if module_detected:
            for check in rules["checks"]:
                check_detected = False
                for kw in check["keywords"]:
                    if re.search(kw, combined_text, re.IGNORECASE):
                        check_detected = True
                        break
                
                if not check_detected:
                    findings.append({
                        "type": "Missing Component",
                        "missing": check["missing"],
                        "evidence": f"{module} module detected",
                        "recommendation": check["recommendation"]
                    })
                    
    return findings
