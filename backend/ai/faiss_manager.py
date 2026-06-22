import os
import json
import numpy as np
import faiss
from sqlalchemy.orm import Session
from backend.database import SessionLocal
from backend.models import (
    StudentProject, ReusableComponent, ReferenceArchitecture,
    GitHubRepository, JiraEpic, ConfluenceDocument
)
from backend.ai.embedding_service import embedding_service

STUDENT_INDEX_PATH = "backend/ai/faiss_student.index"
STUDENT_META_PATH = "backend/ai/metadata_student.json"
ENTERPRISE_INDEX_PATH = "backend/ai/faiss_enterprise.index"
ENTERPRISE_META_PATH = "backend/ai/metadata_enterprise.json"

def normalize_vectors(vectors: np.ndarray) -> np.ndarray:
    norms = np.linalg.norm(vectors, axis=1, keepdims=True)
    norms = np.where(norms == 0, 1, norms)
    return vectors / norms

class FAISSManager:
    def __init__(self):
        self.student_index = None
        self.student_meta = []
        self.enterprise_index = None
        self.enterprise_meta = []
        
        # Load indices if they exist
        self.load_index("student")
        self.load_index("enterprise")

    def load_index(self, workspace: str):
        if workspace == "student":
            if os.path.exists(STUDENT_INDEX_PATH) and os.path.exists(STUDENT_META_PATH):
                try:
                    self.student_index = faiss.read_index(STUDENT_INDEX_PATH)
                    with open(STUDENT_META_PATH, "r", encoding="utf-8") as f:
                        self.student_meta = json.load(f)
                except Exception as e:
                    print(f"Error loading student FAISS index: {e}")
        else:
            if os.path.exists(ENTERPRISE_INDEX_PATH) and os.path.exists(ENTERPRISE_META_PATH):
                try:
                    self.enterprise_index = faiss.read_index(ENTERPRISE_INDEX_PATH)
                    with open(ENTERPRISE_META_PATH, "r", encoding="utf-8") as f:
                        self.enterprise_meta = json.load(f)
                except Exception as e:
                    print(f"Error loading enterprise FAISS index: {e}")

    def rebuild_index(self, workspace: str, db: Session):
        """
        Rebuilds the FAISS index from the database for the given workspace.
        """
        texts = []
        metadata = []
        
        if workspace == "student":
            projects = db.query(StudentProject).all()
            for p in projects:
                text = f"Student Project: {p.project_name}. Domain: {p.domain or ''}. Description: {p.description or ''}. Tech Stack: {p.tech_stack or ''}. Requirements: {p.requirements or ''}"
                texts.append(text)
                metadata.append({"name": p.project_name, "type": "student_project"})
                
            components = db.query(ReusableComponent).all()
            for c in components:
                text = f"Reusable Component: {c.component_name}. Category: {c.category or ''}. Description: {c.description or ''}"
                texts.append(text)
                metadata.append({"name": c.component_name, "type": "reusable_component"})
                
            archs = db.query(ReferenceArchitecture).all()
            for a in archs:
                text = f"Reference Architecture: {a.name}. Frontend: {a.frontend or ''}. Backend: {a.backend or ''}. Database: {a.database or ''}. Deployment: {a.deployment or ''}"
                texts.append(text)
                metadata.append({"name": a.name, "type": "reference_architecture"})
                
            if not texts:
                print("No student data to index.")
                return
                
            embeddings = embedding_service.get_embeddings(texts)
            embeddings = normalize_vectors(embeddings)
            
            index = faiss.IndexFlatIP(384)
            index.add(embeddings)
            
            faiss.write_index(index, STUDENT_INDEX_PATH)
            with open(STUDENT_META_PATH, "w", encoding="utf-8") as f:
                json.dump(metadata, f, indent=2)
                
            self.student_index = index
            self.student_meta = metadata
            print(f"Student FAISS index rebuilt with {len(texts)} entries.")
            
        elif workspace == "enterprise":
            repos = db.query(GitHubRepository).all()
            for r in repos:
                text = f"GitHub Repository: {r.repo_name}. Description: {r.description or ''}. Language: {r.language or ''}"
                texts.append(text)
                metadata.append({"name": r.repo_name, "type": "github_repository"})
                
            epics = db.query(JiraEpic).all()
            for e in epics:
                text = f"Jira Epic: {e.epic_name}"
                texts.append(text)
                metadata.append({"name": e.epic_name, "type": "jira_epic"})
                
            docs = db.query(ConfluenceDocument).all()
            for d in docs:
                text = f"Confluence Document: {d.title}. Summary: {d.summary or ''}. Content: {d.content or ''}"
                texts.append(text)
                metadata.append({"name": d.title, "type": "confluence_document"})
                
            if not texts:
                print("No enterprise data to index.")
                return
                
            embeddings = embedding_service.get_embeddings(texts)
            embeddings = normalize_vectors(embeddings)
            
            index = faiss.IndexFlatIP(384)
            index.add(embeddings)
            
            faiss.write_index(index, ENTERPRISE_INDEX_PATH)
            with open(ENTERPRISE_META_PATH, "w", encoding="utf-8") as f:
                json.dump(metadata, f, indent=2)
                
            self.enterprise_index = index
            self.enterprise_meta = metadata
            print(f"Enterprise FAISS index rebuilt with {len(texts)} entries.")

    def search(self, workspace: str, query: str, top_n: int = 5) -> list:
        """
        Searches the FAISS index and returns top similar items.
        Automatically rebuilds index if not loaded.
        """
        if workspace == "student":
            if self.student_index is None or not self.student_meta:
                db = SessionLocal()
                try:
                    self.rebuild_index("student", db)
                finally:
                    db.close()
            index = self.student_index
            meta = self.student_meta
        else:
            if self.enterprise_index is None or not self.enterprise_meta:
                db = SessionLocal()
                try:
                    self.rebuild_index("enterprise", db)
                finally:
                    db.close()
            index = self.enterprise_index
            meta = self.enterprise_meta
            
        if index is None or not meta:
            return []
            
        query_vec = embedding_service.get_embedding(query)
        query_vec = np.expand_dims(query_vec, axis=0)
        query_vec = normalize_vectors(query_vec)
        
        top_n = min(top_n, len(meta))
        if top_n == 0:
            return []
            
        scores, indices = index.search(query_vec, top_n)
        
        results = []
        for score, idx in zip(scores[0], indices[0]):
            if idx < 0 or idx >= len(meta):
                continue
            item = meta[idx]
            results.append({
                "name": item["name"],
                "score": round(float(score), 2)
            })
            
        return results

faiss_manager = FAISSManager()
