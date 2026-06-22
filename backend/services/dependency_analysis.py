from sqlalchemy.orm import Session
from backend.models import GitHubRepository, GitHubContributor

def analyze_dependencies(db: Session) -> list:
    """
    Analyzes each GitHub repository in the database to see if a single contributor
    has more than 70% of the commits (knowledge dependency).
    Formula: ownership = (commits_by_person / total_commits) * 100
    Threshold: >= 70%
    """
    repos = db.query(GitHubRepository).all()
    analysis_results = []
    
    for repo in repos:
        contributors = db.query(GitHubContributor).filter_by(repo_id=repo.id).all()
        if not contributors:
            continue
            
        total_commits = sum(c.commits for c in contributors)
        if total_commits == 0:
            continue
            
        # Find the top contributor by commits
        top_contrib = max(contributors, key=lambda c: c.commits)
        ownership = (top_contrib.commits / total_commits) * 100.0
        
        has_dependency = ownership >= 70.0
        
        analysis_results.append({
            "repo_name": repo.repo_name,
            "dependency": has_dependency,
            "owner": top_contrib.contributor,
            "ownership": round(ownership, 1),
            "recommendation": "Cross-training recommended" if has_dependency else "Knowledge is well-distributed"
        })
        
    return analysis_results
