from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime, Float
from sqlalchemy.orm import relationship
from datetime import datetime
from backend.database import Base

class Organization(Base):
    __tablename__ = 'organizations'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, unique=True)

    repositories = relationship("GitHubRepository", back_populates="organization", cascade="all, delete-orphan")
    jira_projects = relationship("JiraProject", back_populates="organization", cascade="all, delete-orphan")
    confluence_documents = relationship("ConfluenceDocument", back_populates="organization", cascade="all, delete-orphan")


class GitHubRepository(Base):
    __tablename__ = 'github_repositories'

    id = Column(Integer, primary_key=True, index=True)
    organization_id = Column(Integer, ForeignKey('organizations.id', ondelete="CASCADE"), nullable=False)
    repo_name = Column(String(255), nullable=False, unique=True)
    description = Column(Text, nullable=True)
    language = Column(String(100), nullable=True)
    stars = Column(Integer, default=0)
    created_year = Column(Integer, nullable=True)

    organization = relationship("Organization", back_populates="repositories")
    contributors = relationship("GitHubContributor", back_populates="repository", cascade="all, delete-orphan")


class GitHubContributor(Base):
    __tablename__ = 'github_contributors'

    id = Column(Integer, primary_key=True, index=True)
    repo_id = Column(Integer, ForeignKey('github_repositories.id', ondelete="CASCADE"), nullable=False)
    contributor = Column(String(255), nullable=False)
    commits = Column(Integer, default=0)
    pr_reviews = Column(Integer, default=0)
    projects = Column(Integer, default=0)

    repository = relationship("GitHubRepository", back_populates="contributors")


class JiraProject(Base):
    __tablename__ = 'jira_projects'

    id = Column(Integer, primary_key=True, index=True)
    organization_id = Column(Integer, ForeignKey('organizations.id', ondelete="CASCADE"), nullable=False)
    project_name = Column(String(255), nullable=False, unique=True)
    description = Column(Text, nullable=True)
    status = Column(String(100), nullable=True)
    start_year = Column(Integer, nullable=True)

    organization = relationship("Organization", back_populates="jira_projects")
    epics = relationship("JiraEpic", back_populates="project", cascade="all, delete-orphan")


class JiraEpic(Base):
    __tablename__ = 'jira_epics'

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey('jira_projects.id', ondelete="CASCADE"), nullable=False)
    epic_name = Column(String(255), nullable=False)

    project = relationship("JiraProject", back_populates="epics")
    stories = relationship("JiraStory", back_populates="epic", cascade="all, delete-orphan")


class JiraStory(Base):
    __tablename__ = 'jira_stories'

    id = Column(Integer, primary_key=True, index=True)
    epic_id = Column(Integer, ForeignKey('jira_epics.id', ondelete="CASCADE"), nullable=False)
    story = Column(Text, nullable=False)
    status = Column(String(100), nullable=True)

    epic = relationship("JiraEpic", back_populates="stories")


class ConfluenceDocument(Base):
    __tablename__ = 'confluence_documents'

    id = Column(Integer, primary_key=True, index=True)
    organization_id = Column(Integer, ForeignKey('organizations.id', ondelete="CASCADE"), nullable=False)
    title = Column(String(255), nullable=False)
    summary = Column(Text, nullable=True)
    content = Column(Text, nullable=True)

    organization = relationship("Organization", back_populates="confluence_documents")


class AuditReport(Base):
    __tablename__ = 'audit_reports'

    id = Column(Integer, primary_key=True, index=True)
    workspace = Column(String(50), nullable=False) # 'student' or 'enterprise'
    uploaded_file = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    findings = relationship("AuditFinding", back_populates="report", cascade="all, delete-orphan")


class AuditFinding(Base):
    __tablename__ = 'audit_findings'

    id = Column(Integer, primary_key=True, index=True)
    report_id = Column(Integer, ForeignKey('audit_reports.id', ondelete="CASCADE"), nullable=False)
    finding = Column(String(255), nullable=False)
    evidence = Column(Text, nullable=True)
    source = Column(String(255), nullable=True)
    reasoning = Column(Text, nullable=True)
    action = Column(Text, nullable=True)

    report = relationship("AuditReport", back_populates="findings")
