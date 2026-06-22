import os
import sys
from datetime import datetime

# Adjust path to enable importing backend modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from backend.database import Base, engine, SessionLocal
from backend.models import AuditReport, AuditFinding

def seed_reports(db=None):
    should_close = False
    if db is None:
        db = SessionLocal()
        should_close = True
        
    try:
        print("Pre-cleaning demo reports and findings (IDs 1-4)...")
        # Clean any existing conflicting IDs to avoid primary key constraints or stale data
        db.query(AuditFinding).filter(AuditFinding.report_id.in_([1, 2, 3, 4])).delete(synchronize_session=False)
        db.query(AuditReport).filter(AuditReport.id.in_([1, 2, 3, 4])).delete(synchronize_session=False)
        db.commit()
            
        print("Seeding Audit Reports and Findings...")
        
        # Ensure uploads folders exist
        os.makedirs("backend/uploads/student", exist_ok=True)
        os.makedirs("backend/uploads/enterprise", exist_ok=True)
        
        # 1. Smart Parking
        with open("backend/uploads/student/SmartParking_Requirements.txt", "w", encoding="utf-8") as f:
            f.write("""REQ-PG-002: System should be fast. Users must not experience delays during checkout.
REQ-PG-003: supports offline mode to queue transactions.
REQ-PG-004: Internet is mandatory for all transaction steps. No operation can proceed without active connection.
REQ-SEC-002: Customer Password Reset workflow. Users can trigger a reset link from the login page.""")
            
        r1 = AuditReport(
            id=1,
            workspace="student",
            uploaded_file="SmartParking_Requirements.txt",
            created_at=datetime.utcnow()
        )
        db.add(r1)
        db.commit()
        db.refresh(r1)
        
        f1_1 = AuditFinding(
            report_id=r1.id,
            finding="Ambiguous Performance SLA",
            evidence="System should be fast.",
            source="SRS Section 2.1 (Checkout)",
            reasoning="The term 'fast' is subjective and non-measurable. It lacks a precise performance SLA benchmark.",
            action="Specify an objective response time target (e.g., 'The API response for slot booking checkout must complete in under 500ms under 1.5x expected average load')."
        )
        f1_2 = AuditFinding(
            report_id=r1.id,
            finding="Requirement Contradiction",
            evidence="REQ-PG-003: supports offline mode to queue transactions vs REQ-PG-004: Internet is mandatory for all transaction steps.",
            source="SRS Section 2.1 (Connectivity)",
            reasoning="The system cannot support an offline queue mechanism if another core requirement explicitly bans proceeding with any transactional operation without active connectivity.",
            action="Clarify offline queue behavior. Decide if offline transaction caching is permitted for low-value payments or if acquiring responses must be real-time."
        )
        f1_3 = AuditFinding(
            report_id=r1.id,
            finding="Missing Component: Password Reset",
            evidence="Authentication module detected",
            source="SRS Section 2.4 (Security)",
            reasoning="No password reset mechanism specified.",
            action="Add password recovery workflow"
        )
        f1_4 = AuditFinding(report_id=r1.id, finding="Missing Component: Email Verification", evidence="Authentication module detected", source="SRS Section 2.4", reasoning="No email verification for signup.", action="Add email verification workflow")
        f1_5 = AuditFinding(report_id=r1.id, finding="Missing Component: Rate Limiting", evidence="Authentication module detected", source="SRS Section 2.4", reasoning="No login rate limiting.", action="Add rate limiting on authentication attempts")
        f1_6 = AuditFinding(report_id=r1.id, finding="Missing Component: Account Lockout", evidence="Authentication module detected", source="SRS Section 2.4", reasoning="No account lockout on failed logins.", action="Lock accounts after multiple failed attempts")
        f1_7 = AuditFinding(report_id=r1.id, finding="Missing Component: Refunds", evidence="Payment module detected", source="SRS Section 2.1", reasoning="No refund processing mechanism.", action="Implement refund processing logic")
        f1_8 = AuditFinding(report_id=r1.id, finding="Missing Component: Invoices", evidence="Payment module detected", source="SRS Section 2.1", reasoning="No receipt or invoice generation.", action="Generate invoices/receipts for payments")
        f1_9 = AuditFinding(report_id=r1.id, finding="Missing Component: Transaction History", evidence="Payment module detected", source="SRS Section 2.1", reasoning="No ledger history.", action="Provide transaction history view for users")
        
        db.add(f1_1)
        db.add(f1_2)
        db.add(f1_3)
        db.add(f1_4)
        db.add(f1_5)
        db.add(f1_6)
        db.add(f1_7)
        db.add(f1_8)
        db.add(f1_9)
        
        # 2. Hospital Management
        with open("backend/uploads/student/Hospital_SRS.pdf", "w", encoding="utf-8", errors="ignore") as f:
            f.write("""REQ-SEC-01: System must keep patient information secure.
REQ-DB-02: Patient vitals must sync instantly to the database.
REQ-DB-05: EHR database operates on a batch update system scheduled at 12:00 AM daily.""")
            
        r2 = AuditReport(
            id=2,
            workspace="student",
            uploaded_file="Hospital_SRS.pdf",
            created_at=datetime.utcnow()
        )
        db.add(r2)
        db.commit()
        db.refresh(r2)
        
        f2_1 = AuditFinding(
            report_id=r2.id,
            finding="Vague Privacy Standard (Regulatory)",
            evidence="System must keep patient information secure.",
            source="SRS Page 4 (Security)",
            reasoning="Does not reference any official data governance laws (such as HIPAA in the US or GDPR in Europe) or describe encryption/access control standards.",
            action="Specify regulatory compliance guidelines and mandate AES-256 encryption at rest and TLS 1.3 in transit."
        )
        f2_2 = AuditFinding(
            report_id=r2.id,
            finding="Sync Time Contradiction",
            evidence="REQ-DB-02: Patient vitals must sync instantly vs REQ-DB-05: database operates on batch update daily.",
            source="SRS Section 3.1",
            reasoning="Critical care vitals cannot be monitored in real time if the database engine only runs updates in a daily midnight cron job.",
            action="Separate patient telemetry database (Real-time NoSQL or TimescaleDB) from primary EHR record databases."
        )
        db.add(f2_1)
        db.add(f2_2)
        
        # 3. Campus Food Delivery Network
        with open("backend/uploads/student/CampusDelivery_BRD.docx", "w", encoding="utf-8", errors="ignore") as f:
            f.write("REQ-MAP-03: Real-time driver mapping must work properly.")
            
        r3 = AuditReport(
            id=3,
            workspace="student",
            uploaded_file="CampusDelivery_BRD.docx",
            created_at=datetime.utcnow()
        )
        db.add(r3)
        db.commit()
        db.refresh(r3)
        
        f3_1 = AuditFinding(
            report_id=r3.id,
            finding="Vague Mapping SLA",
            evidence="Real-time driver mapping must work properly.",
            source="BRD Section 4.5",
            reasoning="Lacks latency definitions or geographical refresh rate guidelines.",
            action="Specify refresh rate target (e.g., 'map pins must update at least once every 10 seconds with accuracy within 5 meters')."
        )
        db.add(f3_1)
        
        # 4. Payment Gateway Modernization
        with open("backend/uploads/enterprise/Unified_Payments_v2_SRS.txt", "w", encoding="utf-8") as f:
            f.write("""REQ-PG-002: System should be fast. Users must not experience delays during checkout.
REQ-PG-003: supports offline mode to queue transactions.
REQ-PG-004: Internet is mandatory for all transaction steps. No operation can proceed without active connection.
REQ-SEC-002: Customer Password Reset workflow. Users can trigger a reset link from the login page.""")
            
        r4 = AuditReport(
            id=4,
            workspace="enterprise",
            uploaded_file="Unified_Payments_v2_SRS.txt",
            created_at=datetime.utcnow()
        )
        db.add(r4)
        db.commit()
        db.refresh(r4)
        
        f4_1 = AuditFinding(
            report_id=r4.id,
            finding="Ambiguous Performance SLA",
            evidence="System should be fast.",
            source="SRS Section 2.1 (Checkout)",
            reasoning="The term 'fast' is subjective and non-measurable. It lacks a precise performance SLA benchmark.",
            action="Specify an objective response time target (e.g., 'The API response for slot booking checkout must complete in under 500ms under 1.5x expected average load')."
        )
        f4_2 = AuditFinding(
            report_id=r4.id,
            finding="Requirement Contradiction",
            evidence="REQ-PG-003: supports offline mode to queue transactions vs REQ-PG-004: Internet is mandatory for all transaction steps.",
            source="SRS Section 2.1 (Connectivity)",
            reasoning="The system cannot support an offline queue mechanism if another core requirement explicitly bans proceeding with any transactional operation without active connectivity.",
            action="Clarify offline queue behavior. Decide if offline transaction caching is permitted for low-value payments or if acquiring responses must be real-time."
        )
        f4_3 = AuditFinding(
            report_id=r4.id,
            finding="Missing Security Safeguards in Auth Reset",
            evidence="REQ-SEC-002 specifies that 'users can trigger a reset link from the login page'",
            source="SRS Section 2.4 (Security)",
            reasoning="The specification fails to define critical defensive measures: Email verification link lifetime limit, API rate-limiting on reset requests, or temporary account lockouts after excessive attempts.",
            action="Mandate email verification limits (15-min expiration), request throttling (max 3 resets per hour per IP), and explicit rate-limiting endpoints."
        )
        db.add(f4_1)
        db.add(f4_2)
        db.add(f4_3)
        
        db.commit()
        print("Demo reports and findings seeded successfully!")
    except Exception as e:
        db.rollback()
        print(f"Error seeding demo reports: {e}")
    finally:
        if should_close:
            db.close()

if __name__ == "__main__":
    seed_reports()
