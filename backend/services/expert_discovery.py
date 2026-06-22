from sqlalchemy.orm import Session
from sqlalchemy import func
from backend.models import GitHubContributor

def discover_experts(db: Session) -> list:
    """
    Query all GitHub contributors, aggregate stats per contributor,
    calculate their expert score, and return top experts sorted by score descending.
    Formula: score = (commits * 0.6) + (pr_reviews * 0.2) + (projects * 0.2)
    """
    # Group by contributor name and aggregate stats
    results = db.query(
        GitHubContributor.contributor,
        func.sum(GitHubContributor.commits).label('total_commits'),
        func.sum(GitHubContributor.pr_reviews).label('total_reviews'),
        func.sum(GitHubContributor.projects).label('total_projects')
    ).group_by(GitHubContributor.contributor).all()
    
    experts = []
    for row in results:
        name = row.contributor
        commits = row.total_commits or 0
        reviews = row.total_reviews or 0
        projects = row.total_projects or 0
        
        score = (commits * 0.6) + (reviews * 0.2) + (projects * 0.2)
        experts.append({
            "name": name,
            "score": round(score, 1)
        })
        
    # Sort descending by score
    experts.sort(key=lambda x: x["score"], reverse=True)
    return experts
