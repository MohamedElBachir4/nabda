"""
Prompt Templates
Templates for context injection and health-related queries.
"""

from typing import Dict, List


class PromptTemplate:
    """Base class for prompt templates."""
    
    def format(self, **kwargs) -> str:
        """Format the template with provided variables."""
        raise NotImplementedError


class HealthPromptTemplate(PromptTemplate):
    """Prompt template for health informatics queries."""
    
    def format(
        self,
        question: str,
        user_context: Dict,
        retrieved_docs: List[Dict],
    ) -> str:
        """
        Format a health query with context and retrieved documents.
        
        Args:
            question: User's question
            user_context: User profile and health data
            retrieved_docs: Retrieved medical documents
            
        Returns:
            Formatted prompt string
        """
        prompt_parts = [
            "You are a helpful AI assistant for women's health and pregnancy tracking.",
            "Provide accurate, empathetic, and medically-informed responses.",
        ]
        
        # Add user context
        if user_context:
            prompt_parts.append("\nUser Context:")
            if user_context.get("current_week"):
                prompt_parts.append(f"- Pregnancy week: {user_context['current_week']}")
            if user_context.get("edd"):
                prompt_parts.append(f"- Expected due date: {user_context['edd']}")
            if user_context.get("symptoms"):
                prompt_parts.append(f"- Current symptoms: {', '.join(user_context['symptoms'])}")
        
        # Add retrieved documents
        if retrieved_docs:
            prompt_parts.append("\nRelevant Medical Information:")
            for i, doc in enumerate(retrieved_docs, 1):
                prompt_parts.append(f"{i}. {doc['content'][:300]}...")
        
        # Add user question
        prompt_parts.append(f"\nUser Question: {question}")
        prompt_parts.append("\nPlease provide a helpful response based on the context above.")
        
        return "\n".join(prompt_parts)


class ZeroShotTemplate(PromptTemplate):
    """Template for zero-shot prompting without context."""
    
    def format(self, question: str) -> str:
        """Format a zero-shot prompt."""
        return f"""You are a helpful AI assistant for women's health and pregnancy tracking.

User Question: {question}

Please provide a helpful response."""
