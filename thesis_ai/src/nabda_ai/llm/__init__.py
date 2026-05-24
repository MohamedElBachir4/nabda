"""
LLM Integration
Wrappers for various LLM providers (OpenAI, Anthropic, etc.) and prompt templates.
"""

from .models import LLMModel, OpenAIModel, AnthropicModel
from .prompts import PromptTemplate, HealthPromptTemplate

__all__ = ["LLMModel", "OpenAIModel", "AnthropicModel", "PromptTemplate", "HealthPromptTemplate"]
