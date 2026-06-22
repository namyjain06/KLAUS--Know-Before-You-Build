import os
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.services.reporting_service import compile_report
from backend.services.pdf_service import generate_pdf_report

router = APIRouter(prefix="/api")

@router.get("/report/student/{id}")
def get_student_report(id: int, db: Session = Depends(get_db)):
    report_data = compile_report(id, db)
    if not report_data:
        raise HTTPException(status_code=404, detail="Student report not found")
    if report_data["summary"]["workspaceType"] != "student":
        raise HTTPException(status_code=400, detail="Requested report is not a student report")
    return report_data

@router.get("/report/enterprise/{id}")
def get_enterprise_report(id: int, db: Session = Depends(get_db)):
    report_data = compile_report(id, db)
    if not report_data:
        raise HTTPException(status_code=404, detail="Enterprise report not found")
    if report_data["summary"]["workspaceType"] != "enterprise":
        raise HTTPException(status_code=400, detail="Requested report is not an enterprise report")
    return report_data

@router.get("/export/pdf/{id}")
def export_report_pdf(id: int, db: Session = Depends(get_db)):
    report_data = compile_report(id, db)
    if not report_data:
        raise HTTPException(status_code=404, detail="Report not found")
        
    pdf_filename = "klaus_audit_report.pdf"
    pdf_path = os.path.join("backend/uploads", pdf_filename)
    
    # Generate the PDF file
    generate_pdf_report(report_data, pdf_path)
    
    return FileResponse(
        pdf_path,
        media_type="application/pdf",
        filename=pdf_filename
    )
