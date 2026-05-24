"""LLM Integration
Wrappers for various LLM providers (OpenAI, Anthropic, etc.) and prompt templates.
"""

from .models import AnthropicModel, LLMModel, OpenAIModel
from .prompts import HealthPromptTemplate, PromptTemplate

__all__ = ["AnthropicModel", "HealthPromptTemplate", "LLMModel", "OpenAIModel", "PromptTemplate"]
