import sys
import os

# Add parent directory to path to import backend modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy import text
from backend.database import Base, engine, SessionLocal
from backend.services.demo_service import load_student_demo_data, load_enterprise_demo_data, clear_all_demo_data
import backend.models

def test_database_connection():
    print("Testing database connection...")
    try:
        db = SessionLocal()
        # Run a simple query
        db.execute(text("SELECT 1"))
        print("Database connection successful!")
        db.close()
        return True
    except Exception as e:
        print(f"Database connection failed: {e}")
        return False

def test_seeding():
    print("\n--- Seeding Test ---")
    db = SessionLocal()
    try:
        # Clear existing data first
        print("Clearing database...")
        clear_all_demo_data(db)
        
        # Load student data
        print("Loading student demo data...")
        student_results = load_student_demo_data(db)
        print(f"Student data seeded: {student_results}")
        
        # Load enterprise data
        print("Loading enterprise demo data...")
        enterprise_results = load_enterprise_demo_data(db)
        print(f"Enterprise data seeded: {enterprise_results}")
        
        # Verify counts in database
        print("\nVerifying counts directly in database:")
        proj_count = db.query(backend.models.StudentProject).count()
        comp_count = db.query(backend.models.ReusableComponent).count()
        arch_count = db.query(backend.models.ReferenceArchitecture).count()
        repo_count = db.query(backend.models.GitHubRepository).count()
        contributor_count = db.query(backend.models.GitHubContributor).count()
        jira_proj_count = db.query(backend.models.JiraProject).count()
        confluence_count = db.query(backend.models.ConfluenceDocument).count()
        
        print(f"Student projects in DB: {proj_count}")
        print(f"Reusable components in DB: {comp_count}")
        print(f"Reference architectures in DB: {arch_count}")
        print(f"GitHub repositories in DB: {repo_count}")
        print(f"GitHub contributors in DB: {contributor_count}")
        print(f"Jira projects in DB: {jira_proj_count}")
        print(f"Confluence documents in DB: {confluence_count}")
        
        assert proj_count > 0, "No student projects found!"
        assert comp_count > 0, "No reusable components found!"
        assert arch_count > 0, "No reference architectures found!"
        assert repo_count > 0, "No GitHub repositories found!"
        assert contributor_count > 0, "No GitHub contributors found!"
        assert jira_proj_count > 0, "No Jira projects found!"
        assert confluence_count > 0, "No Confluence documents found!"
        
        print("Database counts verification PASSED!")
        return True
    except Exception as e:
        print(f"Database seeding verification failed: {e}")
        return False
    finally:
        db.close()

if __name__ == "__main__":
    print("Starting KLAUS Backend Verification...")
    print("Creating tables in database...")
    Base.metadata.create_all(bind=engine)
    if test_database_connection():
        if test_seeding():
            print("\nBackend verification complete. Ready to run FastAPI server.")
            sys.exit(0)
    sys.exit(1)
