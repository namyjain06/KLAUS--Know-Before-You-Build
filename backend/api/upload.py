import os
import shutil
from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models import AuditReport, AuditFinding
from backend.utils.file_parser import extract_text_from_file

router = APIRouter(prefix="/api")

UPLOAD_STUDENT_DIR = "backend/uploads/student"
UPLOAD_ENTERPRISE_DIR = "backend/uploads/enterprise"

# Ensure upload directories exist
os.makedirs(UPLOAD_STUDENT_DIR, exist_ok=True)
os.makedirs(UPLOAD_ENTERPRISE_DIR, exist_ok=True)

def create_mock_findings(db: Session, report_id: int, file_content: str, filename: str):
    content_lower = file_content.lower()
    
    # Check for payment keywords (corresponds to Unified Payments / Smart Parking gateway)
    if "payment" in content_lower or "parking" in content_lower or "refund" in content_lower:
        findings = [
            AuditFinding(
                report_id=report_id,
                finding="Ambiguous Performance SLA",
                evidence="System should be fast. Users must not experience delays during checkout.",
                source="Section 2.1 (Checkout)",
                reasoning="The term 'fast' is subjective and non-measurable. It lacks a precise response timing target.",
                action="Define an objective response time target (e.g. 'API checkout bookings must resolve in under 500ms under 1.5x expected load')."
            ),
            AuditFinding(
                report_id=report_id,
                finding="Requirement Contradiction",
                evidence="REQ-PG-003: 'supports offline mode to queue transactions' vs REQ-PG-004: 'Internet is mandatory for all transaction steps.'",
                source="Section 2.1 (Connectivity)",
                reasoning="The system cannot support an offline queue mechanism if another core requirement bans proceeding with any transactions without active connectivity.",
                action="Clarify offline queue behavior. Decide if offline transaction caching is permitted or if acquiring responses must be real-time."
            ),
            AuditFinding(
                report_id=report_id,
                finding="Missing Security Safeguards in Auth Reset",
                evidence="REQ-SEC-002 specifies that 'users can trigger a reset link from the login page'",
                source="Section 2.4 (Security)",
                reasoning="The specification fails to define critical defensive measures: Link expiration, rate-limiting on resets, or lockouts. Exposes system to brute force enumerations.",
                action="Add rate-limiter rules (max 3 resets per hour) and email verification link lifetime limits (15 minutes)."
            )
        ]
    elif "hospital" in content_lower or "medical" in content_lower or "patient" in content_lower:
        findings = [
            AuditFinding(
                report_id=report_id,
                finding="Vague Privacy Standard (Regulatory)",
                evidence="System must keep patient information secure.",
                source="Page 4 (Security)",
                reasoning="Does not reference any official data governance laws (such as HIPAA) or describe encryption/access control standards.",
                action="Specify regulatory compliance guidelines and mandate AES-256 encryption at rest and TLS 1.3 in transit."
            ),
            AuditFinding(
                report_id=report_id,
                finding="Sync Time Contradiction",
                evidence="REQ-DB-02: 'Patient vitals must sync instantly' vs REQ-DB-05: 'EHR database operates on a batch update at 12:00 AM daily.'",
                source="Section 3.1",
                reasoning="Critical care vitals cannot be monitored in real time if the database engine only runs updates once a day.",
                action="Separate patient telemetry database (Real-time NoSQL or TimescaleDB) from primary EHR record databases."
            )
        ]
    else:
        # Default fallback findings
        findings = [
            AuditFinding(
                report_id=report_id,
                finding="Unquantifiable Performance Metric",
                evidence="System must respond quickly under load.",
                source="Section 1",
                reasoning="subjective performance phrasing ('quickly').",
                action="Define a specific response time target (e.g. response time < 800ms)."
            ),
            AuditFinding(
                report_id=report_id,
                finding="Missing Authentication Rate Limiting",
                evidence="Users login with username and password.",
                source="Section 2",
                reasoning="No brute-force protection listed.",
                action="Implement IP-based rate limiting on the login endpoint."
            )
        ]
        
    for f in findings:
        db.add(f)
    db.commit()

@router.post("/student/upload")
def upload_student_file(file: UploadFile = File(...), db: Session = Depends(get_db)):
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in [".pdf", ".docx", ".txt"]:
        raise HTTPException(status_code=400, detail="Only PDF, DOCX, and TXT files are accepted for student audits.")
        
    file_path = os.path.join(UPLOAD_STUDENT_DIR, file.filename)
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to write file locally: {e}")

    # Parse and extract text
    extracted_text = extract_text_from_file(file_path)
    
    # Save Report
    report = AuditReport(
        workspace="student",
        uploaded_file=file.filename
    )
    db.add(report)
    db.commit()
    db.refresh(report)
    
    # Generate findings based on text
    create_mock_findings(db, report.id, extracted_text, file.filename)
    
    return {
        "message": "File uploaded successfully",
        "filename": file.filename,
        "text_length": len(extracted_text),
        "report_id": report.id
    }

@router.post("/enterprise/upload")
def upload_enterprise_file(file: UploadFile = File(...), db: Session = Depends(get_db)):
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in [".pdf", ".docx", ".txt"]:
        raise HTTPException(status_code=400, detail="Only PDF, DOCX, and TXT files are accepted for enterprise audits.")
        
    file_path = os.path.join(UPLOAD_ENTERPRISE_DIR, file.filename)
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to write file locally: {e}")

    # Parse and extract text
    extracted_text = extract_text_from_file(file_path)
    
    # Save Report
    report = AuditReport(
        workspace="enterprise",
        uploaded_file=file.filename
    )
    db.add(report)
    db.commit()
    db.refresh(report)
    
    # Generate findings based on text
    create_mock_findings(db, report.id, extracted_text, file.filename)
    
    return {
        "message": "File uploaded successfully",
        "filename": file.filename,
        "text_length": len(extracted_text),
        "report_id": report.id
    }
