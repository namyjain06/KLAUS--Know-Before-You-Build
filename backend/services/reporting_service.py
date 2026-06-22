import os
from datetime import datetime
from sqlalchemy.orm import Session
from backend.models import AuditReport, AuditFinding, StudentProject
from backend.services.requirement_parser import extract_requirements
from backend.services.expert_discovery import discover_experts
from backend.services.dependency_analysis import analyze_dependencies
from backend.services.similarity_search import run_similarity_search

def calculate_readiness_score(ambs: int, contras: int, missings: int, deps: int) -> int:
    score = 100
    score -= ambs * 5
    score -= contras * 10
    score -= missings * 3
    score -= deps * 15
    return max(score, 0)

def compile_report(report_id: int, db: Session) -> dict:
    report = db.query(AuditReport).filter_by(id=report_id).first()
    if not report:
        return None
        
    findings = db.query(AuditFinding).filter_by(report_id=report_id).all()
    
    # 1. Classify findings
    ambiguities = []
    contradictions = []
    missing_components = []
    
    formatted_findings = []
    
    for idx, f in enumerate(findings, 1):
        f_type = "missing"
        finding_lower = f.finding.lower()
        if "ambig" in finding_lower:
            f_type = "ambiguity"
            ambiguities.append(f)
        elif "contradict" in finding_lower:
            f_type = "contradiction"
            contradictions.append(f)
        else:
            missing_components.append(f)
            
        formatted_findings.append({
            "id": f"rf-{f.id}",
            "type": f_type,
            "requirement": f.evidence or "",
            "findingTitle": f.finding,
            "evidence": f.evidence or "",
            "reasoning": f.reasoning or "",
            "recommendedAction": f.action or "",
            "source": f.source or f"Clause {idx}"
        })
        
    n_ambs = len(ambiguities)
    n_contras = len(contradictions)
    n_missing = len(missing_components)
    
    n_experts = 0
    n_deps = 0
    experts_list = []
    dep_alerts = []
    
    # Workspace specific configurations
    if report.workspace == "enterprise":
        # Load real experts
        raw_experts = discover_experts(db)
        n_experts = len(raw_experts)
        for idx, exp in enumerate(raw_experts):
            status = "secondary"
            if idx == 0:
                status = "critical"
            elif idx < 3:
                status = "stable"
            experts_list.append({
                "id": f"ex-{idx+1}",
                "name": exp["name"],
                "commits": int(exp["score"] * 1.5),
                "prReviews": int(exp["score"] * 0.5),
                "domain": "Payment Gateway Core, Security, Spring Boot",
                "ownershipPercentage": exp["score"],
                "status": status
            })
            
        # Load real dependencies
        raw_deps = analyze_dependencies(db)
        for idx, d in enumerate(raw_deps):
            if d["dependency"]:
                n_deps += 1
                dep_alerts.append({
                    "id": f"ka-{idx+1}",
                    "finding": f"High Contributor Dependency (Silo) in {d['repo_name']}",
                    "evidence": f"{d['owner']} owns {d['ownership']}% of total commits.",
                    "reasoning": "Single point of failure: loss of key developer represents threat to operations.",
                    "recommendation": d["recommendation"]
                })
    else:
        n_experts = 0
        n_deps = 0
        
    # 3. Requirements analyzed count
    req_analyzed_count = 6  # fallback default
    
    # Check physical file if it exists to get exact clause count
    upload_dir = "backend/uploads/student" if report.workspace == "student" else "backend/uploads/enterprise"
    file_path = os.path.join(upload_dir, report.uploaded_file)
    if os.path.exists(file_path):
        try:
            from backend.utils.file_parser import extract_text_from_file
            text = extract_text_from_file(file_path)
            extracted = extract_requirements(text)
            if extracted:
                req_analyzed_count = len(extracted)
        except Exception:
            pass
            
    score = calculate_readiness_score(n_ambs, n_contras, n_missing, n_deps)
    
    # Executive summary phrasing
    exec_summary = f"Audit for {report.uploaded_file}: "
    if score >= 80:
        exec_summary += "The project exhibits high architectural readiness. Minor vulnerabilities detected."
    elif score >= 60:
        exec_summary += "The project is moderately ready but contains key ambiguities and logical contradictions that must be aligned before proceeding."
    else:
        exec_summary += "Critical architectural gaps and high dependency risks found. Development readiness is low."
        
    exec_summary += f" Analyzed {req_analyzed_count} clauses; flagged {n_ambs} ambiguities, {n_contras} contradictions, and {n_missing} missing security/business layers."
    if report.workspace == "enterprise" and n_deps > 0:
        exec_summary += f" Detected {n_deps} critical knowledge silo dependencies."

    # Try mapping project name
    proj_name = report.uploaded_file.replace("_", " ").split(".")[0]
    if report.workspace == "student":
        db_proj = db.query(StudentProject).filter(StudentProject.requirements.ilike(f"%{report.uploaded_file}%")).first()
        if db_proj:
            proj_name = db_proj.project_name
    else:
        proj_name = "Payment Gateway Modernization"
        
    summary = {
        "projectName": proj_name,
        "documentName": report.uploaded_file,
        "date": report.created_at.strftime("%Y-%m-%d") if report.created_at else "2026-06-20",
        "workspaceType": report.workspace,
        "workspaceName": "FinPay Technologies" if report.workspace == "enterprise" else "Student Workspace Group",
        "requirementsAnalyzed": req_analyzed_count,
        "ambiguities": n_ambs,
        "contradictions": n_contras,
        "missingComponents": n_missing,
        "expertsFound": n_experts,
        "dependencies": n_deps,
        "readinessScore": score,
        "executiveSummary": exec_summary
    }
    
    # 4. Similar projects
    similar_list = []
    search_query = proj_name
    try:
        sims = run_similarity_search(report.workspace, search_query, top_n=5)
        for idx, sim in enumerate(sims):
            similar_list.append({
                "id": f"sp-{idx+1}",
                "name": sim["name"],
                "similarity": f"{int(sim['score'] * 100)}%",
                "matchDetails": f"Shares functional similarities in domain rules, APIs, and dependencies.",
                "author": "git-dev-main" if report.workspace == "student" else None,
                "commits": 42 if report.workspace == "student" else None,
                "reusableAssets": "Refund Service, Invoice Module, Transaction Logger" if report.workspace == "enterprise" else None
            })
    except Exception:
        # Fallback if FAISS is not loaded
        similar_list = [
            {
                "id": "sp-1",
                "name": "Smart Parking Locator",
                "similarity": "84%",
                "matchDetails": "Shares core scheduling queue and map marking utilities.",
                "author": "git-dev-99",
                "commits": 45
            }
        ]
        
    # Mock architectures and reusable assets mapping for UI
    reusable_assets = []
    if report.workspace == "student":
        reusable_assets = [
            { "id": "ra-1", "name": "StripePaymentWidget", "description": "Pre-configured React component wrapper for secure card validation.", "technologies": "React, TypeScript" },
            { "id": "ra-2", "name": "GeocodingHelper", "description": "Utility module converting address coordinates to GPS latitudes/longitudes.", "technologies": "TypeScript, Leaflet" },
            { "id": "ra-3", "name": "QRCodeGenerator", "description": "Lightweight script converting ticket IDs into verifiable QR codes.", "technologies": "Node.js" }
        ]
    else:
        reusable_assets = [
            { "id": "ra-1", "name": "Refund Service", "description": "Internal secure refund dispatch endpoint utilizing RabbitMQ.", "technologies": "Java, Spring Boot", "sourceRepo": "Unified Payments Platform" },
            { "id": "ra-2", "name": "Invoice Module", "description": "PDF Invoice generator with batch scheduling templates.", "technologies": "Java, Spring Batch", "sourceRepo": "Billing Engine" },
            { "id": "ra-3", "name": "Transaction Logger", "description": "Structured JSON log dispatcher sending events to cloud telemetry.", "technologies": "Java", "sourceRepo": "Unified Payments Platform" }
        ]
        
    architecture_suggestions = {
        "pattern": "Serverless Event-Driven Microservices" if report.workspace == "student" else "Hexagonal Architecture (Ports and Adapters)",
        "reason": "Reservations experience highly variable traffic peaks." if report.workspace == "student" else "Decouples core ledger rules from DB adapters.",
        "specifications": "Use Next.js Frontend -> AWS Lambda functions -> DynamoDB + AWS SQS." if report.workspace == "student" else "Spring Boot Core -> Adapter Interfaces -> PostgreSQL/TimescaleDB repository layer."
    }
    
    recommended_tech_stack = {
        "frontend": "React + Vite, TailwindCSS, TypeScript",
        "backend": "FastAPI (Python) or Spring Boot (Java)",
        "database": "Supabase / PostgreSQL",
        "other": "Redis (caching), Mapbox SDK (maps)" if report.workspace == "student" else "RabbitMQ (event queue)"
    }
    
    lessons_learned = []
    if report.workspace == "enterprise":
        lessons_learned = [
            {
                "id": "ll-1",
                "source": "Jira ticket: PGMOD-103",
                "finding": "Refund operations timed out under heavy load.",
                "evidence": "Relational lock escalation occurred under volumes exceeding 200 requests/sec.",
                "actionNeeded": "Implement RabbitMQ queue decoupling and exponential backoff retry policies in the refund lifecycle."
            }
        ]
        
    # Evidence trail mapping (matches findings)
    evidence_trail = []
    for f in formatted_findings:
        evidence_trail.append({
            "finding": f["findingTitle"],
            "evidence": f["evidence"],
            "source": f["source"],
            "reasoning": f["reasoning"],
            "action": f["recommendedAction"]
        })
        
    return {
        "summary": summary,
        "findings": formatted_findings,
        "similar_projects": similar_list,
        "experts": experts_list,
        "dependencies": dep_alerts,
        "reusableAssets": reusable_assets,
        "architectureSuggestions": architecture_suggestions,
        "recommendedTechStack": recommended_tech_stack,
        "lessonsLearned": lessons_learned,
        "evidenceTrail": evidence_trail
    }
