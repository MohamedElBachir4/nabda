"""
LLM Model Wrappers
Abstractions for various LLM providers (OpenAI, Anthropic, etc.).
"""

from typing import Dict, List, Optional
from abc import ABC, abstractmethod


class LLMModel(ABC):
    """Abstract base class for LLM models."""
    
    @abstractmethod
    def generate(
        self,
        question: str,
        context: str = "",
        retrieved_docs: Optional[List[Dict]] = None,
        **kwargs
    ) -> str:
        """Generate a response to the user's question."""
        pass


class OpenAIModel(LLMModel):
    """OpenAI GPT model wrapper."""
    
    def __init__(self, model: str = "gpt-4", api_key: Optional[str] = None):
        from openai import OpenAI
        self.client = OpenAI(api_key=api_key)
        self.model = model
    
    def generate(
        self,
        question: str,
        context: str = "",
        retrieved_docs: Optional[List[Dict]] = None,
        **kwargs
    ) -> str:
        """Generate response using OpenAI API."""
        messages = [
            {"role": "system", "content": "You are a helpful AI assistant for women's health and pregnancy tracking."},
        ]
        
        if context:
            messages.append({
                "role": "system",
                "content": f"Context:\n{context}"
            })
        
        messages.append({"role": "user", "content": question})
        
        response = self.client.chat.completions.create(
            model=self.model,
            messages=messages,
            **kwargs
        )
        
        return response.choices[0].message.content


class AnthropicModel(LLMModel):
    """Anthropic Claude model wrapper."""
    
    def __init__(self, model: str = "claude-3-opus-20240229", api_key: Optional[str] = None):
        import anthropic
        self.client = anthropic.Anthropic(api_key=api_key)
        self.model = model
    
    def generate(
        self,
        question: str,
        context: str = "",
        retrieved_docs: Optional[List[Dict]] = None,
        **kwargs
    ) -> str:
        """Generate response using Anthropic API."""
        prompt = f"Context:\n{context}\n\nQuestion: {question}" if context else question
        
        response = self.client.messages.create(
            model=self.model,
            max_tokens=1024,
            messages=[{"role": "user", "content": prompt}],
            **kwargs
        )
        
        return response.content[0].text
