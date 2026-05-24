"""Evaluation Metrics & Benchmarks
Metrics for evaluating LLM responses and RAG pipeline performance.
"""

from .benchmarks import BenchmarkSuite
from .metrics import (
    calculate_auc,
    calculate_consensus,
    calculate_relevance,
    calculate_security_score,
)

__all__ = [
    "BenchmarkSuite",
    "calculate_auc",
    "calculate_consensus",
    "calculate_relevance",
    "calculate_security_score",
]
