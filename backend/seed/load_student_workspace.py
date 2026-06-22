import sys
import os

# Adjust path to enable importing backend modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from backend.database import Base, engine, SessionLocal
from backend.services.demo_service import load_student_demo_data
import backend.models # Ensure SQLAlchemy registers models

def main():
    print("Bootstrapping Student Workspace Tables...")
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    try:
        results = load_student_demo_data(db)
        print("Student Workspace Seeded Successfully!")
        print(f"Projects Indexed: {results['projects_count']}")
        print(f"Components Indexed: {results['components_count']}")
        print(f"Architectures Indexed: {results['architectures_count']}")
    except Exception as e:
        print(f"Error seeding Student workspace: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    main()
