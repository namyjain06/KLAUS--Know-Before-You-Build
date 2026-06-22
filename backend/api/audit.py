import os
import shutil
from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models import AuditReport, AuditFinding
from backend.utils.file_parser import extract_text_from_file
from backend.services.requirement_parser import extract_requirements
from backend.services.ambiguity_detector import detect_ambiguities
from backend.services.contradiction_detector import detect_contradictions
from backend.services.missing_component_detector import detect_missing_components
from backend.services.similarity_search import run_similarity_search
from backend.services.expert_discovery import discover_experts
from backend.services.dependency_analysis import analyze_dependencies
from backend.ai.gemini_client import analyze_requirements_with_gemini

router = APIRouter(prefix="/api")

UPLOAD_STUDENT_DIR = "backend/uploads/student"
UPLOAD_ENTERPRISE_DIR = "backend/uploads/enterprise"

os.makedirs(UPLOAD_STUDENT_DIR, exist_ok=True)
os.makedirs(UPLOAD_ENTERPRISE_DIR, exist_ok=True)

@router.post("/audit/student")
async def audit_student(
    file: UploadFile = File(None),
    requirements: str = Form(None),
    db: Session = Depends(get_db)
):
    text_content = ""
    filename = "manual_input.txt"
    
    if file:
        filename = file.filename
        ext = os.path.splitext(filename)[1].lower()
        if ext not in [".pdf", ".docx", ".txt"]:
            raise HTTPException(status_code=400, detail="Only PDF, DOCX, and TXT files are accepted.")
            
        file_path = os.path.join(UPLOAD_STUDENT_DIR, filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        text_content = extract_text_from_file(file_path)
    elif requirements:
        text_content = requirements
    else:
        raise HTTPException(status_code=400, detail="Either file or requirements text must be provided.")
        
    # 1. Extract requirements
    extracted_reqs = extract_requirements(text_content)
    
    # 2. Run rule-based detectors
    ambiguities = detect_ambiguities(extracted_reqs)
    contradictions = detect_contradictions(extracted_reqs)
    missing_components = detect_missing_components(extracted_reqs)
    
    # 3. Create AuditReport in database
    report = AuditReport(
        workspace="student",
        uploaded_file=filename
    )
    db.add(report)
    db.commit()
    db.refresh(report)
    
    # 4. Save findings to database
    # Save ambiguities
    for amb in ambiguities:
        finding = AuditFinding(
            report_id=report.id,
            finding="Ambiguous Requirement",
            evidence=amb["requirement"],
            source="Requirement Parser (Rule-based)",
            reasoning=amb["evidence"],
            action=amb["recommendation"]
        )
        db.add(finding)
        
    # Save contradictions
    for con in contradictions:
        finding = AuditFinding(
            report_id=report.id,
            finding="Requirement Contradiction",
            evidence=f"Clause A: {con['requirement_1']} vs Clause B: {con['requirement_2']}",
            source="Requirement Parser (Rule-based)",
            reasoning="The clauses are contradictory and sync needs clarification.",
            action=con["recommendation"]
        )
        db.add(finding)
        
    # Save missing components
    for ms in missing_components:
        finding = AuditFinding(
            report_id=report.id,
            finding=f"Missing Component: {ms['missing']}",
            evidence=ms["evidence"],
            source="Requirement Checklist (Rule-based)",
            reasoning=f"Identified {ms['evidence']} but component {ms['missing']} was not found.",
            action=ms["recommendation"]
        )
        db.add(finding)
        
    # 5. Run Gemini if API key is configured
    gemini_findings = analyze_requirements_with_gemini(text_content)
    for gf in gemini_findings:
        finding = AuditFinding(
            report_id=report.id,
            finding=gf.get("finding", "AI Auditor Finding"),
            evidence=gf.get("evidence", ""),
            source=gf.get("source", "Gemini AI"),
            reasoning=gf.get("reasoning", ""),
            action=gf.get("action", "")
        )
        db.add(finding)
        
    db.commit()
    
    # Refresh all findings from DB
    db.refresh(report)
    
    return {
        "report_id": report.id,
        "workspace": "student",
        "uploaded_file": filename,
        "requirements": extracted_reqs,
        "ambiguities": ambiguities,
        "contradictions": contradictions,
        "missing_components": missing_components,
        "findings": [
            {
                "id": f.id,
                "finding": f.finding,
                "evidence": f.evidence,
                "source": f.source,
                "reasoning": f.reasoning,
                "action": f.action
            }
            for f in report.findings
        ]
    }

@router.post("/audit/enterprise")
async def audit_enterprise(
    file: UploadFile = File(None),
    requirements: str = Form(None),
    db: Session = Depends(get_db)
):
    text_content = ""
    filename = "manual_input.txt"
    
    if file:
        filename = file.filename
        ext = os.path.splitext(filename)[1].lower()
        if ext not in [".pdf", ".docx", ".txt"]:
            raise HTTPException(status_code=400, detail="Only PDF, DOCX, and TXT files are accepted.")
            
        file_path = os.path.join(UPLOAD_ENTERPRISE_DIR, filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        text_content = extract_text_from_file(file_path)
    elif requirements:
        text_content = requirements
    else:
        raise HTTPException(status_code=400, detail="Either file or requirements text must be provided.")
        
    # 1. Extract requirements
    extracted_reqs = extract_requirements(text_content)
    
    # 2. Run rule-based detectors
    ambiguities = detect_ambiguities(extracted_reqs)
    contradictions = detect_contradictions(extracted_reqs)
    missing_components = detect_missing_components(extracted_reqs)
    
    # 3. Create AuditReport in database
    report = AuditReport(
        workspace="enterprise",
        uploaded_file=filename
    )
    db.add(report)
    db.commit()
    db.refresh(report)
    
    # 4. Save findings to database
    # Save ambiguities
    for amb in ambiguities:
        finding = AuditFinding(
            report_id=report.id,
            finding="Ambiguous Requirement",
            evidence=amb["requirement"],
            source="Requirement Parser (Rule-based)",
            reasoning=amb["evidence"],
            action=amb["recommendation"]
        )
        db.add(finding)
        
    # Save contradictions
    for con in contradictions:
        finding = AuditFinding(
            report_id=report.id,
            finding="Requirement Contradiction",
            evidence=f"Clause A: {con['requirement_1']} vs Clause B: {con['requirement_2']}",
            source="Requirement Parser (Rule-based)",
            reasoning="The clauses are contradictory and sync needs clarification.",
            action=con["recommendation"]
        )
        db.add(finding)
        
    # Save missing components
    for ms in missing_components:
        finding = AuditFinding(
            report_id=report.id,
            finding=f"Missing Component: {ms['missing']}",
            evidence=ms["evidence"],
            source="Requirement Checklist (Rule-based)",
            reasoning=f"Identified {ms['evidence']} but component {ms['missing']} was not found.",
            action=ms["recommendation"]
        )
        db.add(finding)
        
    # 5. Run Gemini if API key is configured
    gemini_findings = analyze_requirements_with_gemini(text_content)
    for gf in gemini_findings:
        finding = AuditFinding(
            report_id=report.id,
            finding=gf.get("finding", "AI Auditor Finding"),
            evidence=gf.get("evidence", ""),
            source=gf.get("source", "Gemini AI"),
            reasoning=gf.get("reasoning", ""),
            action=gf.get("action", "")
        )
        db.add(finding)
        
    db.commit()
    
    # Refresh all findings from DB
    db.refresh(report)
    
    return {
        "report_id": report.id,
        "workspace": "enterprise",
        "uploaded_file": filename,
        "requirements": extracted_reqs,
        "ambiguities": ambiguities,
        "contradictions": contradictions,
        "missing_components": missing_components,
        "findings": [
            {
                "id": f.id,
                "finding": f.finding,
                "evidence": f.evidence,
                "source": f.source,
                "reasoning": f.reasoning,
                "action": f.action
            }
            for f in report.findings
        ]
    }

@router.get("/similar-projects")
def similar_projects(
    workspace: str,
    query: str,
    top_n: int = 5,
    db: Session = Depends(get_db)
):
    if workspace not in ["student", "enterprise"]:
        raise HTTPException(status_code=400, detail="Workspace must be 'student' or 'enterprise'.")
    if not query:
        raise HTTPException(status_code=400, detail="Query string must not be empty.")
    
    return run_similarity_search(workspace, query, top_n)

@router.get("/experts")
def get_experts(db: Session = Depends(get_db)):
    return discover_experts(db)

@router.get("/dependencies")
def get_dependencies(db: Session = Depends(get_db)):
    return analyze_dependencies(db)
