import os
import sys

# Add parent directory to path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.database import SessionLocal
from backend.services.requirement_parser import extract_requirements
from backend.services.ambiguity_detector import detect_ambiguities
from backend.services.contradiction_detector import detect_contradictions
from backend.services.missing_component_detector import detect_missing_components
from backend.services.expert_discovery import discover_experts
from backend.services.dependency_analysis import analyze_dependencies

def test_rule_based_audit():
    print("\n=== Testing Rule-Based Audit ===")
    sample_file_path = "backend/demo_data/sample_requirements.txt"
    if not os.path.exists(sample_file_path):
        print(f"ERROR: {sample_file_path} does not exist.")
        return False
        
    with open(sample_file_path, "r", encoding="utf-8") as f:
        text = f.read()
        
    print("Test requirements content:")
    print(text.strip())
    print("-" * 40)
    
    # 1. Requirement Extraction
    requirements = extract_requirements(text)
    print(f"Extracted {len(requirements)} requirements:")
    for r in requirements:
        print(f"  {r['id']}: {r['text']}")
        
    # 2. Ambiguity Detection
    ambiguities = detect_ambiguities(requirements)
    print(f"\nDetected {len(ambiguities)} ambiguities:")
    for amb in ambiguities:
        print(f"  - Requirement: '{amb['requirement']}'")
        print(f"    Evidence: {amb['evidence']}")
        print(f"    Recommendation: {amb['recommendation']}")
        
    # 3. Contradiction Detection
    contradictions = detect_contradictions(requirements)
    print(f"\nDetected {len(contradictions)} contradictions:")
    for con in contradictions:
        print(f"  - Conflict: '{con['requirement_1']}' VS '{con['requirement_2']}'")
        print(f"    Recommendation: {con['recommendation']}")
        
    # 4. Missing Component Detection
    missing = detect_missing_components(requirements)
    print(f"\nDetected {len(missing)} missing components:")
    for ms in missing:
        print(f"  - Missing: {ms['missing']}")
        print(f"    Evidence: {ms['evidence']}")
        print(f"    Recommendation: {ms['recommendation']}")
        
    return True

def test_enterprise_analytics():
    print("\n=== Testing Enterprise Analytics ===")
    db = SessionLocal()
    try:
        # 1. Expert Discovery
        experts = discover_experts(db)
        print("Discovered Experts:")
        for exp in experts:
            print(f"  - {exp['name']}: Score {exp['score']}")
            
        # 2. Dependency Analysis
        dependencies = analyze_dependencies(db)
        print("\nDependency Analysis:")
        for dep in dependencies:
            print(f"  - Repo: {dep['repo_name']}")
            print(f"    Dependency Flag: {dep['dependency']}")
            print(f"    Owner: {dep['owner']} ({dep['ownership']}%)")
            print(f"    Recommendation: {dep['recommendation']}")
    except Exception as e:
        print(f"ERROR: Analytics failed: {e}")
        return False
    finally:
        db.close()
    return True

def test_faiss_search():
    print("\n=== Testing FAISS and Embeddings ===")
    try:
        from backend.ai.embedding_service import embedding_service
        from backend.ai.faiss_manager import faiss_manager
        
        db = SessionLocal()
        try:
            print("Rebuilding student workspace FAISS index...")
            faiss_manager.rebuild_index("student", db)
            
            print("Rebuilding enterprise workspace FAISS index...")
            faiss_manager.rebuild_index("enterprise", db)
        finally:
            db.close()
            
        # Test Search
        student_query = "Payment Gateway"
        print(f"\nSearching Student workspace for: '{student_query}'")
        results = faiss_manager.search("student", student_query, top_n=5)
        for r in results:
            print(f"  - {r['name']} (Score: {r['score']})")
            
        enterprise_query = "Fraud Prevention"
        print(f"\nSearching Enterprise workspace for: '{enterprise_query}'")
        results = faiss_manager.search("enterprise", enterprise_query, top_n=5)
        for r in results:
            print(f"  - {r['name']} (Score: {r['score']})")
            
    except Exception as e:
        print(f"ERROR: FAISS indexing or search failed: {e}")
        return False
    return True

def test_gemini_integration():
    print("\n=== Testing Gemini API Integration ===")
    from backend.config import settings
    if not settings.GEMINI_API_KEY:
        print("Skipped: GEMINI_API_KEY not configured.")
        return True
        
    try:
        from backend.ai.gemini_client import analyze_requirements_with_gemini
        test_text = "Users can register. The system should be fast. Offline mode supported. Internet is mandatory."
        findings = analyze_requirements_with_gemini(test_text)
        print(f"Gemini returned {len(findings)} findings:")
        for idx, f in enumerate(findings, 1):
            print(f"  {idx}. {f.get('finding')}")
            print(f"     Evidence: {f.get('evidence')}")
            print(f"     Action: {f.get('action')}")
    except Exception as e:
        print(f"ERROR: Gemini call failed: {e}")
        return False
    return True

if __name__ == "__main__":
    print("=" * 60)
    print("KLAUS AI Layer Verification Tool")
    print("=" * 60)
    
    success = True
    success &= test_rule_based_audit()
    success &= test_enterprise_analytics()
    
    # Check if sentence-transformers is loadable
    try:
        import sentence_transformers
        print("\nsentence_transformers: imported successfully")
        success &= test_faiss_search()
    except ImportError:
        print("\nWARNING: sentence_transformers not available. Skipping FAISS search tests.")
        
    success &= test_gemini_integration()
    
    if success:
        print("\nSUCCESS: All AI layer services verified successfully!")
        sys.exit(0)
    else:
        print("\nFAILURE: Some AI layer service verifications failed.")
        sys.exit(1)
