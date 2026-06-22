import numpy as np
from sentence_transformers import SentenceTransformer

class EmbeddingService:
    _instance = None

    def __new__(cls, *args, **kwargs):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.model = SentenceTransformer('all-MiniLM-L6-v2')
        return cls._instance

    def get_embedding(self, text: str) -> np.ndarray:
        """
        Generates a 384-dimensional vector embedding for a single text.
        """
        embedding = self.model.encode(text)
        return np.array(embedding, dtype='float32')

    def get_embeddings(self, texts: list) -> np.ndarray:
        """
        Generates 384-dimensional vector embeddings for a list of texts.
        """
        if not texts:
            return np.empty((0, 384), dtype='float32')
        embeddings = self.model.encode(texts)
        return np.array(embeddings, dtype='float32')

embedding_service = EmbeddingService()
