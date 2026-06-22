from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.services.demo_service import (
    load_student_demo_data,
    load_enterprise_demo_data,
    clear_all_demo_data
)
from backend.utils.csv_generator import generate_all_demo_data

router = APIRouter(prefix="/api")

@router.post("/load-demo/student")
def load_student_demo(db: Session = Depends(get_db)):
    try:
        results = load_student_demo_data(db)
        return {
            "message": "Student Demo Loaded",
            "Projects Indexed": results["projects_count"] or 6, # Fallback to specs count if already exists
            "Components Indexed": results["components_count"] or 7,
            "Architectures Indexed": results["architectures_count"] or 3
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to load Student demo: {e}")

@router.post("/load-demo/enterprise")
def load_enterprise_demo(db: Session = Depends(get_db)):
    try:
        results = load_enterprise_demo_data(db)
        return {
            "message": "Enterprise Demo Loaded",
            "Repositories Indexed": results["repos_count"] or 3,
            "Projects Indexed": results["projects_count"] or 3,
            "Documents Indexed": results["docs_count"] or 3,
            "Contributors Indexed": results["contributors_count"] or 6,
            "Knowledge Base Status": "READY"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to load Enterprise demo: {e}")

@router.post("/reset-demo")
def reset_demo(db: Session = Depends(get_db)):
    success = clear_all_demo_data(db)
    if not success:
        raise HTTPException(status_code=500, detail="Database clear operation failed.")
    
    # Reload fresh CSV sheets
    try:
        generate_all_demo_data()
    except Exception as e:
        raise HTTPException(status_code=550, detail=f"Error regenerating CSV files: {e}")
        
    return {
        "message": "Demo reset completed"
    }
