"""
Document Retriever
Implements similarity search for retrieving relevant medical documents.
"""

from typing import List, Dict, Optional
import numpy as np
from sentence_transformers import util


class DocumentRetriever:
    """Retrieves relevant documents using vector similarity search."""
    
    def __init__(self, embedding_dim: int = 384):
        self.embedding_dim = embedding_dim
        self.document_embeddings: Optional[np.ndarray] = None
        self.documents: List[Dict] = []
    
    def index_documents(self, documents: List[Dict], embeddings: np.ndarray):
        """
        Index documents for retrieval.
        
        Args:
            documents: List of document dictionaries with 'id' and 'content'
            embeddings: Pre-computed embeddings for documents
        """
        self.documents = documents
        self.document_embeddings = embeddings
    
    def retrieve(
        self,
        query_embedding: np.ndarray,
        top_k: int = 5,
        threshold: float = 0.7,
    ) -> List[Dict]:
        """
        Retrieve top-k most similar documents.
        
        Args:
            query_embedding: Embedding of the query
            top_k: Number of documents to retrieve
            threshold: Minimum similarity score
            
        Returns:
            List of retrieved documents with similarity scores
        """
        if self.document_embeddings is None:
            return []
        
        # Compute cosine similarity
        similarities = util.cos_sim(
            query_embedding,
            self.document_embeddings
        )[0]
        
        # Get top-k results
        top_results = similarities.topk(k=min(top_k, len(similarities)))
        
        # Filter by threshold and format results
        retrieved = []
        for score, idx in zip(top_results.values, top_results.indices):
            if score >= threshold:
                retrieved.append({
                    **self.documents[idx],
                    "similarity_score": float(score),
                })
        
        return retrieved
