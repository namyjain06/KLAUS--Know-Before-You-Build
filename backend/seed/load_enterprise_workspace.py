import sys
import os

# Adjust path to enable importing backend modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from backend.database import Base, engine, SessionLocal
from backend.services.demo_service import load_enterprise_demo_data
import backend.models # Ensure SQLAlchemy registers models

def main():
    print("Bootstrapping Enterprise Workspace Tables...")
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    try:
        results = load_enterprise_demo_data(db)
        print("Enterprise Workspace Seeded Successfully!")
        print(f"Repositories Indexed: {results['repos_count']}")
        print(f"Projects Indexed: {results['projects_count']}")
        print(f"Documents Indexed: {results['docs_count']}")
        print(f"Contributors Indexed: {results['contributors_count']}")
        print("Knowledge Base Status: READY")
    except Exception as e:
        print(f"Error seeding Enterprise workspace: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    main()
