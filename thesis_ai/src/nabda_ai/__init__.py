"""Nabda AI — LLM-Driven Context Injection & RAG Frameworks.

Main package for the Master's thesis research implementation:
"Evaluating the Efficacy of LLM-Driven Context Injection and RAG Frameworks
for Personalized Reproductive Health Informatics".
"""

from .config import Settings, get_settings
from .logging import logger, setup_logging

__version__ = "0.1.0"
__author__ = "Thesis Author"

__all__ = ["Settings", "__version__", "get_settings", "logger", "setup_logging"]
