import os
import pandas as pd
from sqlalchemy.orm import Session
from backend.models import (
    StudentProject, ReusableComponent, ReferenceArchitecture,
    Organization, GitHubRepository, GitHubContributor,
    JiraProject, JiraEpic, JiraStory, ConfluenceDocument,
    AuditReport, AuditFinding
)
from backend.utils.csv_generator import generate_all_demo_data, DEMO_DATA_DIR

def load_student_demo_data(db: Session):
    # Ensure all demo CSV files are generated
    generate_all_demo_data()

    # 1. Load Student Projects
    projects_file = os.path.join(DEMO_DATA_DIR, "student_projects.csv")
    projects_df = pd.read_csv(projects_file)
    projects_inserted = 0
    for _, row in projects_df.iterrows():
        existing = db.query(StudentProject).filter_by(project_name=row['project_name']).first()
        if not existing:
            proj = StudentProject(
                project_name=row['project_name'],
                domain=row['domain'],
                description=row['description'],
                tech_stack=row['tech_stack'],
                requirements=f"Functional specs for {row['project_name']}",
                architecture="Hexagonal architecture adapter layouts.",
                github_link=f"https://github.com/students/{row['project_name'].lower().replace(' ', '-')}"
            )
            db.add(proj)
            projects_inserted += 1
    
    # 2. Load Reusable Components
    components_file = os.path.join(DEMO_DATA_DIR, "reusable_components.csv")
    components_df = pd.read_csv(components_file)
    components_inserted = 0
    for _, row in components_df.iterrows():
        existing = db.query(ReusableComponent).filter_by(component_name=row['component_name']).first()
        if not existing:
            comp = ReusableComponent(
                component_name=row['component_name'],
                category=row['category'],
                description=row['description']
            )
            db.add(comp)
            components_inserted += 1

    # 3. Load Reference Architectures
    arch_file = os.path.join(DEMO_DATA_DIR, "reference_architectures.csv")
    arch_df = pd.read_csv(arch_file)
    architectures_inserted = 0
    for _, row in arch_df.iterrows():
        existing = db.query(ReferenceArchitecture).filter_by(name=row['name']).first()
        if not existing:
            arch = ReferenceArchitecture(
                name=row['name'],
                frontend=row['frontend'],
                backend=row['backend'],
                database=row['database'],
                deployment=row['deployment']
            )
            db.add(arch)
            architectures_inserted += 1
            
    db.commit()
    return {
        "projects_count": projects_inserted,
        "components_count": components_inserted,
        "architectures_count": architectures_inserted
    }

def load_enterprise_demo_data(db: Session, org_name: str = "FinPay Technologies"):
    # Ensure all demo CSV files are generated
    generate_all_demo_data()

    # 1. Get or Create Organization
    org = db.query(Organization).filter_by(name=org_name).first()
    if not org:
        org = Organization(name=org_name)
        db.add(org)
        db.commit()
        db.refresh(org)

    # 2. Load GitHub Repositories
    repos_file = os.path.join(DEMO_DATA_DIR, "github_repositories.csv")
    repos_df = pd.read_csv(repos_file)
    repos_inserted = 0
    for _, row in repos_df.iterrows():
        existing = db.query(GitHubRepository).filter_by(repo_name=row['repo_name']).first()
        if not existing:
            repo = GitHubRepository(
                organization_id=org.id,
                repo_name=row['repo_name'],
                description=row['description'],
                language=row['language'],
                stars=int(row['stars']),
                created_year=int(row['created_year'])
            )
            db.add(repo)
            repos_inserted += 1
    db.commit()

    # 3. Load GitHub Contributors
    contribs_file = os.path.join(DEMO_DATA_DIR, "github_contributors.csv")
    contribs_df = pd.read_csv(contribs_file)
    contribs_inserted = 0
    for _, row in contribs_df.iterrows():
        repo = db.query(GitHubRepository).filter_by(repo_name=row['repo_name']).first()
        if repo:
            existing = db.query(GitHubContributor).filter_by(
                repo_id=repo.id, contributor=row['contributor']
            ).first()
            if not existing:
                contrib = GitHubContributor(
                    repo_id=repo.id,
                    contributor=row['contributor'],
                    commits=int(row['commits']),
                    pr_reviews=int(row['pr_reviews']),
                    projects=int(row['projects'])
                )
                db.add(contrib)
                contribs_inserted += 1
    db.commit()

    # 4. Load Jira Projects
    jira_projects_file = os.path.join(DEMO_DATA_DIR, "jira_projects.csv")
    jira_projects_df = pd.read_csv(jira_projects_file)
    jira_projects_inserted = 0
    for _, row in jira_projects_df.iterrows():
        existing = db.query(JiraProject).filter_by(project_name=row['project_name']).first()
        if not existing:
            jp = JiraProject(
                organization_id=org.id,
                project_name=row['project_name'],
                description=row['description'],
                status=row['status'],
                start_year=int(row['start_year'])
            )
            db.add(jp)
            jira_projects_inserted += 1
    db.commit()

    # 5. Load Jira Epics
    jira_epics_file = os.path.join(DEMO_DATA_DIR, "jira_epics.csv")
    jira_epics_df = pd.read_csv(jira_epics_file)
    for _, row in jira_epics_df.iterrows():
        jp = db.query(JiraProject).filter_by(project_name=row['project_name']).first()
        if jp:
            existing = db.query(JiraEpic).filter_by(
                project_id=jp.id, epic_name=row['epic_name']
            ).first()
            if not existing:
                epic = JiraEpic(
                    project_id=jp.id,
                    epic_name=row['epic_name']
                )
                db.add(epic)
    db.commit()

    # 6. Load Jira Stories
    jira_stories_file = os.path.join(DEMO_DATA_DIR, "jira_stories.csv")
    jira_stories_df = pd.read_csv(jira_stories_file)
    for _, row in jira_stories_df.iterrows():
        epic = db.query(JiraEpic).filter_by(epic_name=row['epic_name']).first()
        if epic:
            existing = db.query(JiraStory).filter_by(
                epic_id=epic.id, story=row['story']
            ).first()
            if not existing:
                story = JiraStory(
                    epic_id=epic.id,
                    story=row['story'],
                    status=row['status']
                )
                db.add(story)
    db.commit()

    # 7. Load Confluence Documents
    confluence_file = os.path.join(DEMO_DATA_DIR, "confluence_documents.csv")
    confluence_df = pd.read_csv(confluence_file)
    docs_inserted = 0
    for _, row in confluence_df.iterrows():
        existing = db.query(ConfluenceDocument).filter_by(
            organization_id=org.id, title=row['title']
        ).first()
        if not existing:
            doc = ConfluenceDocument(
                organization_id=org.id,
                title=row['title'],
                summary=row['summary'],
                content=f"Detailed wiki information regarding {row['title']}. Summary: {row['summary']}"
            )
            db.add(doc)
            docs_inserted += 1
    db.commit()

    return {
        "repos_count": repos_inserted,
        "projects_count": jira_projects_inserted,
        "docs_count": docs_inserted,
        "contributors_count": contribs_inserted
    }

def clear_all_demo_data(db: Session):
    try:
        # Truncate tables / Delete everything
        db.query(StudentProject).delete()
        db.query(ReusableComponent).delete()
        db.query(ReferenceArchitecture).delete()
        db.query(GitHubContributor).delete()
        db.query(GitHubRepository).delete()
        db.query(JiraStory).delete()
        db.query(JiraEpic).delete()
        db.query(JiraProject).delete()
        db.query(ConfluenceDocument).delete()
        db.query(Organization).delete()
        db.query(AuditFinding).delete()
        db.query(AuditReport).delete()
        db.commit()
        return True
    except Exception as e:
        db.rollback()
        print(f"Error resetting database: {e}")
        return False
