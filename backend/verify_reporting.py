import os
import sys

# Add parent directory to path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.database import SessionLocal
from backend.seed.seed_demo_reports import seed_reports
from backend.services.reporting_service import compile_report
from backend.services.pdf_service import generate_pdf_report

def test_report_compilation():
    print("\n=== Testing Report Compilation ===")
    db = SessionLocal()
    try:
        # Seed first to make sure they exist
        seed_reports(db)
        
        # Test student report 1
        student_data = compile_report(1, db)
        if not student_data:
            print("ERROR: Student report ID 1 not found.")
            return False
            
        summary = student_data["summary"]
        print("Student Report 1 Summary:")
        print(f"  Project Name: {summary['projectName']}")
        print(f"  Document Name: {summary['documentName']}")
        print(f"  Readiness Score: {summary['readinessScore']}")
        print(f"  Requirements Analyzed: {summary['requirementsAnalyzed']}")
        print(f"  Ambiguities: {summary['ambiguities']}")
        print(f"  Contradictions: {summary['contradictions']}")
        print(f"  Missing Components: {summary['missingComponents']}")
        print(f"  Evidence Trail Count: {len(student_data['evidenceTrail'])}")
        
        assert "SmartParking" in summary["projectName"]
        assert summary["readinessScore"] == 64  # 100 - 1*5 - 1*10 - 7*3 = 64
        assert len(student_data["findings"]) == 9
        
        # Test enterprise report 4
        ent_data = compile_report(4, db)
        if not ent_data:
            print("ERROR: Enterprise report ID 4 not found.")
            return False
            
        ent_summary = ent_data["summary"]
        print("\nEnterprise Report 4 Summary:")
        print(f"  Project Name: {ent_summary['projectName']}")
        print(f"  Document Name: {ent_summary['documentName']}")
        print(f"  Readiness Score: {ent_summary['readinessScore']}")
        print(f"  Experts Found: {ent_summary['expertsFound']}")
        print(f"  Dependencies Found: {ent_summary['dependencies']}")
        print(f"  Evidence Trail Count: {len(ent_data['evidenceTrail'])}")
        
        # 100 - 1*5 - 1*10 - 1*3 - 3*15 = 100 - 5 - 10 - 3 - 45 = 37
        assert ent_summary["readinessScore"] == 37
        assert len(ent_data["findings"]) == 3
        assert len(ent_data["experts"]) > 0
        assert len(ent_data["dependencies"]) > 0
        
        print("\nReport compilation validations PASSED!")
        return True
    except Exception as e:
        print(f"ERROR: Report compilation failed: {e}")
        return False
    finally:
        db.close()

def test_pdf_generation():
    print("\n=== Testing PDF Generation ===")
    db = SessionLocal()
    try:
        data = compile_report(4, db)
        pdf_path = "backend/uploads/klaus_audit_report.pdf"
        if os.path.exists(pdf_path):
            os.remove(pdf_path)
            
        generate_pdf_report(data, pdf_path)
        
        if os.path.exists(pdf_path) and os.path.getsize(pdf_path) > 0:
            print(f"PDF successfully generated at {pdf_path} (Size: {os.path.getsize(pdf_path)} bytes)")
            return True
        else:
            print("ERROR: PDF was not generated or is empty.")
            return False
    except Exception as e:
        print(f"ERROR: PDF generation failed: {e}")
        return False
    finally:
        db.close()

if __name__ == "__main__":
    print("=" * 60)
    print("KLAUS Reporting Layer Verification Tool")
    print("=" * 60)
    
    success = True
    success &= test_report_compilation()
    success &= test_pdf_generation()
    
    if success:
        print("\nSUCCESS: Reporting Layer verified successfully!")
        sys.exit(0)
    else:
        print("\nFAILURE: Some Reporting Layer verifications failed.")
        sys.exit(1)
