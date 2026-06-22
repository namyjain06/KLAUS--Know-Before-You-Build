from backend.ai.faiss_manager import faiss_manager

def run_similarity_search(workspace: str, query: str, top_n: int = 5) -> list:
    """
    Runs similarity search on the FAISS indices for the specified workspace.
    """
    return faiss_manager.search(workspace, query, top_n)
