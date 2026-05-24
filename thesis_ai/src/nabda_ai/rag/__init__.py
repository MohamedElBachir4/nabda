"""RAG (Retrieval-Augmented Generation) Framework
Implements document retrieval, embedding generation, and context injection for personalized health informatics.
"""

from .embedder import EmbeddingGenerator
from .pipeline import RAGPipeline
from .retriever import DocumentRetriever

__all__ = ["DocumentRetriever", "EmbeddingGenerator", "RAGPipeline"]
