"""LLM Integration
Wrappers for various LLM providers (OpenAI, Anthropic, etc.) and prompt templates.
"""

from .models import GeminiModel, LLMModel
from .prompts import HealthPromptTemplate, PromptTemplate

__all__ = ["GeminiModel", "HealthPromptTemplate", "LLMModel", "PromptTemplate"]
