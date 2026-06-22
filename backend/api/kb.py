from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List, Optional
from backend.database import get_db
from backend.models import (
    StudentProject, ReusableComponent, ReferenceArchitecture,
    GitHubRepository, GitHubContributor, JiraProject, ConfluenceDocument
)
from backend.schemas import (
    StudentProjectResponse, ReusableComponentResponse, ReferenceArchitectureResponse,
    GitHubRepositoryResponse, GitHubContributorResponse, JiraProjectResponse, ConfluenceDocumentResponse
)

router = APIRouter(prefix="/api")

# --- Student Track Endpoints ---

@router.get("/student/projects", response_model=List[StudentProjectResponse])
def get_student_projects(
    q: Optional[str] = None,
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    query = db.query(StudentProject)
    if q:
        query = query.filter(
            StudentProject.project_name.ilike(f"%{q}%") |
            StudentProject.domain.ilike(f"%{q}%") |
            StudentProject.description.ilike(f"%{q}%") |
            StudentProject.tech_stack.ilike(f"%{q}%")
        )
    return query.offset((page - 1) * limit).limit(limit).all()

@router.get("/student/components", response_model=List[ReusableComponentResponse])
def get_student_components(
    q: Optional[str] = None,
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    query = db.query(ReusableComponent)
    if q:
        query = query.filter(
            ReusableComponent.component_name.ilike(f"%{q}%") |
            ReusableComponent.category.ilike(f"%{q}%") |
            ReusableComponent.description.ilike(f"%{q}%")
        )
    return query.offset((page - 1) * limit).limit(limit).all()

@router.get("/student/architectures", response_model=List[ReferenceArchitectureResponse])
def get_student_architectures(
    q: Optional[str] = None,
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    query = db.query(ReferenceArchitecture)
    if q:
        query = query.filter(
            ReferenceArchitecture.name.ilike(f"%{q}%") |
            ReferenceArchitecture.frontend.ilike(f"%{q}%") |
            ReferenceArchitecture.backend.ilike(f"%{q}%") |
            ReferenceArchitecture.database.ilike(f"%{q}%")
        )
    return query.offset((page - 1) * limit).limit(limit).all()


# --- Enterprise Track Endpoints ---

@router.get("/enterprise/github", response_model=List[GitHubRepositoryResponse])
def get_enterprise_github(
    q: Optional[str] = None,
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    query = db.query(GitHubRepository)
    if q:
        query = query.filter(
            GitHubRepository.repo_name.ilike(f"%{q}%") |
            GitHubRepository.description.ilike(f"%{q}%") |
            GitHubRepository.language.ilike(f"%{q}%")
        )
    return query.offset((page - 1) * limit).limit(limit).all()

@router.get("/enterprise/jira", response_model=List[JiraProjectResponse])
def get_enterprise_jira(
    q: Optional[str] = None,
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    query = db.query(JiraProject)
    if q:
        query = query.filter(
            JiraProject.project_name.ilike(f"%{q}%") |
            JiraProject.description.ilike(f"%{q}%") |
            JiraProject.status.ilike(f"%{q}%")
        )
    return query.offset((page - 1) * limit).limit(limit).all()

@router.get("/enterprise/confluence", response_model=List[ConfluenceDocumentResponse])
def get_enterprise_confluence(
    q: Optional[str] = None,
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    query = db.query(ConfluenceDocument)
    if q:
        query = query.filter(
            ConfluenceDocument.title.ilike(f"%{q}%") |
            ConfluenceDocument.summary.ilike(f"%{q}%") |
            ConfluenceDocument.content.ilike(f"%{q}%")
        )
    return query.offset((page - 1) * limit).limit(limit).all()

@router.get("/enterprise/contributors", response_model=List[GitHubContributorResponse])
def get_enterprise_contributors(
    q: Optional[str] = None,
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    query = db.query(GitHubContributor)
    if q:
        query = query.filter(
            GitHubContributor.contributor.ilike(f"%{q}%")
        )
    return query.offset((page - 1) * limit).limit(limit).all()
