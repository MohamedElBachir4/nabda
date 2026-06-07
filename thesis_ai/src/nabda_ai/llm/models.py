"""LLM Model Wrappers.

Abstractions for various LLM providers (OpenAI, Anthropic, etc.).
"""

from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Any


class LLMModel(ABC):
    """Abstract base class for LLM models."""

    @abstractmethod
    def generate(
        self,
        question: str,
        context: str = "",
        retrieved_docs: list[dict[str, Any]] | None = None,
        **kwargs: Any,
    ) -> str:
        """Generate a response to the user's question."""





class GeminiModel(LLMModel):
    """Google Gemini model wrapper."""

    def __init__(
        self,
        model: str = "gemini-2.5-flash",
        api_key: str | None = None,
    ) -> None:
        from google import genai
        self.client = genai.Client(api_key=api_key)
        self.model = model

    def generate(
        self,
        question: str,
        context: str = "",
        retrieved_docs: list[dict[str, Any]] | None = None,
        **kwargs: Any,
    ) -> str:
        """Generate response using Gemini API."""
        prompt = f"Context:\n{context}\n\nQuestion: {question}" if context else question

        response = self.client.models.generate_content(
            model=self.model,
            contents=prompt,
        )

        return response.text or ""

