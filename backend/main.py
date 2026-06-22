from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.database import engine, Base
import backend.models # Ensure all models are imported and registered with Base.metadata
from backend.api.demo import router as demo_router
from backend.api.upload import router as upload_router
from backend.api.kb import router as kb_router
from backend.api.audit import router as audit_router
from backend.api.report import router as report_router

app = FastAPI(title="KLAUS - AI-Powered Project Readiness Auditor API")

# Configure CORS Middleware to allow frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In development, allow all origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Routers
app.include_router(demo_router)
app.include_router(upload_router)
app.include_router(kb_router)
app.include_router(audit_router)
app.include_router(report_router)

@app.on_event("startup")
def on_startup():
    print("Bootstrapping database tables...")
    Base.metadata.create_all(bind=engine)
    print("Database tables bootstrapped successfully.")
    
    # Auto-seed demo reports
    from backend.seed.seed_demo_reports import seed_reports
    from backend.database import SessionLocal
    db = SessionLocal()
    try:
        seed_reports(db)
    except Exception as e:
        print(f"Error seeding demo reports on startup: {e}")
    finally:
        db.close()

@app.get("/")
def read_root():
    return {
        "status": "online",
        "app": "KLAUS API",
        "version": "1.0.0"
      }
