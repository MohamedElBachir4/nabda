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


class OpenAIModel(LLMModel):
    """OpenAI GPT model wrapper."""

    def __init__(self, model: str = "gpt-4o-mini", api_key: str | None = None) -> None:
        from openai import OpenAI

        self.client = OpenAI(api_key=api_key)
        self.model = model

    def generate(
        self,
        question: str,
        context: str = "",
        retrieved_docs: list[dict[str, Any]] | None = None,
        **kwargs: Any,
    ) -> str:
        """Generate response using OpenAI API."""
        messages: list[dict[str, str]] = [
            {
                "role": "system",
                "content": (
                    "You are a helpful AI assistant for women's health and pregnancy tracking."
                ),
            },
        ]

        if context:
            messages.append({"role": "system", "content": f"Context:\n{context}"})

        messages.append({"role": "user", "content": question})

        response = self.client.chat.completions.create(
            model=self.model,
            messages=messages,  # type: ignore[arg-type]
            **kwargs,
        )

        return response.choices[0].message.content or ""


class AnthropicModel(LLMModel):
    """Anthropic Claude model wrapper."""

    def __init__(
        self,
        model: str = "claude-3-5-sonnet-latest",
        api_key: str | None = None,
    ) -> None:
        import anthropic

        self.client = anthropic.Anthropic(api_key=api_key)
        self.model = model

    def generate(
        self,
        question: str,
        context: str = "",
        retrieved_docs: list[dict[str, Any]] | None = None,
        **kwargs: Any,
    ) -> str:
        """Generate response using Anthropic API."""
        prompt = f"Context:\n{context}\n\nQuestion: {question}" if context else question

        response = self.client.messages.create(
            model=self.model,
            max_tokens=1024,
            messages=[{"role": "user", "content": prompt}],
            **kwargs,
        )

        block = response.content[0]
        return getattr(block, "text", "") or ""
