"""
RAG Pipeline Implementation
End-to-end retrieval-augmented generation for personalized health queries.
"""

from typing import List, Dict, Optional
from .retriever import DocumentRetriever
from .embedder import EmbeddingGenerator
from ..llm.models import LLMModel


class RAGPipeline:
    """Main RAG pipeline for context-aware health informatics."""
    
    def __init__(
        self,
        retriever: Optional[DocumentRetriever] = None,
        embedder: Optional[EmbeddingGenerator] = None,
        llm: Optional[LLMModel] = None,
    ):
        self.retriever = retriever or DocumentRetriever()
        self.embedder = embedder or EmbeddingGenerator()
        self.llm = llm or LLMModel()
    
    def query(
        self,
        user_id: str,
        question: str,
        top_k: int = 5,
        use_context: bool = True,
    ) -> Dict:
        """
        Process a user query with RAG.
        
        Args:
            user_id: User identifier for context injection
            question: User's health-related question
            top_k: Number of documents to retrieve
            use_context: Whether to inject user context
            
        Returns:
            Dictionary with response, retrieved docs, and metadata
        """
        # Step 1: Retrieve relevant documents
        query_embedding = self.embedder.embed_text(question)
        retrieved_docs = self.retriever.retrieve(query_embedding, top_k=top_k)
        
        # Step 2: Build context (if enabled)
        context = ""
        if use_context:
            from ..data.context import ContextAggregator
            aggregator = ContextAggregator()
            user_context = aggregator.get_user_context(user_id)
            context = self._format_context(user_context, retrieved_docs)
        
        # Step 3: Generate response with LLM
        response = self.llm.generate(
            question=question,
            context=context,
            retrieved_docs=retrieved_docs,
        )
        
        return {
            "response": response,
            "retrieved_docs": retrieved_docs,
            "context_used": use_context,
            "user_id": user_id,
        }
    
    def _format_context(self, user_context: Dict, docs: List[Dict]) -> str:
        """Format user context and retrieved documents into prompt context."""
        context_parts = []
        
        # User profile context
        if user_context.get("current_week"):
            context_parts.append(f"User is in week {user_context['current_week']} of pregnancy")
        if user_context.get("edd"):
            context_parts.append(f"Expected due date: {user_context['edd']}")
        
        # Retrieved documents
        context_parts.append("\nRelevant medical information:")
        for i, doc in enumerate(docs, 1):
            context_parts.append(f"{i}. {doc['content'][:200]}...")
        
        return "\n".join(context_parts)
