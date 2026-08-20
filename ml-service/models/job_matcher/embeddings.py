class EmbeddingService:
    def __init__(self, model_name: str = 'all-MiniLM-L6-v2'):
        self._model = None
        self.model_name = model_name
    
    @property
    def model(self):
        if self._model is None:
            from sentence_transformers import SentenceTransformer
            self._model = SentenceTransformer(self.model_name)
        return self._model
    
    def encode(self, texts: list[str]) -> list[list[float]]:
        return self.model.encode(texts).tolist()
    
    def similarity(self, text_a: str, text_b: str) -> float:
        embeddings = self.model.encode([text_a, text_b])
        from sklearn.metrics.pairwise import cosine_similarity
        return float(cosine_similarity([embeddings[0]], [embeddings[1]])[0][0])
