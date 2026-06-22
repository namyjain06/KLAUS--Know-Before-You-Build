from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class OrganizationBase(BaseModel):
    name: str

class OrganizationResponse(OrganizationBase):
    id: int
    class Config:
        from_attributes = True


class GitHubRepositoryBase(BaseModel):
    repo_name: str
    description: Optional[str] = None
    language: Optional[str] = None
    stars: int = 0
    created_year: Optional[int] = None
    organization_id: int

class GitHubRepositoryResponse(GitHubRepositoryBase):
    id: int
    class Config:
        from_attributes = True


class GitHubContributorBase(BaseModel):
    contributor: str
    commits: int = 0
    pr_reviews: int = 0
    projects: int = 0
    repo_id: int

class GitHubContributorResponse(GitHubContributorBase):
    id: int
    class Config:
        from_attributes = True


class JiraProjectBase(BaseModel):
    project_name: str
    description: Optional[str] = None
    status: Optional[str] = None
    start_year: Optional[int] = None
    organization_id: int

class JiraProjectResponse(JiraProjectBase):
    id: int
    class Config:
        from_attributes = True


class JiraEpicBase(BaseModel):
    epic_name: str
    project_id: int

class JiraEpicResponse(JiraEpicBase):
    id: int
    class Config:
        from_attributes = True


class JiraStoryBase(BaseModel):
    story: str
    status: Optional[str] = None
    epic_id: int

class JiraStoryResponse(JiraStoryBase):
    id: int
    class Config:
        from_attributes = True


class ConfluenceDocumentBase(BaseModel):
    title: str
    summary: Optional[str] = None
    content: Optional[str] = None
    organization_id: int

class ConfluenceDocumentResponse(ConfluenceDocumentBase):
    id: int
    class Config:
        from_attributes = True


class AuditFindingBase(BaseModel):
    finding: str
    evidence: Optional[str] = None
    source: Optional[str] = None
    reasoning: Optional[str] = None
    action: Optional[str] = None

class AuditFindingResponse(AuditFindingBase):
    id: int
    report_id: int
    class Config:
        from_attributes = True


class AuditReportBase(BaseModel):
    workspace: str
    uploaded_file: str

class AuditReportResponse(AuditReportBase):
    id: int
    created_at: datetime
    findings: List[AuditFindingResponse] = []
    class Config:
        from_attributes = True
