"""Tests for configuration module."""

from __future__ import annotations

import pytest

from nabda_ai.config import Settings, get_settings


@pytest.mark.unit
def test_settings_has_defaults() -> None:
    """Settings should load with sensible defaults."""
    settings = Settings()
    assert settings.models.llm_provider in ("openai", "anthropic")
    assert settings.rag.top_k > 0
    assert 0 < settings.rag.similarity_threshold <= 1.0


@pytest.mark.unit
def test_settings_cached() -> None:
    """get_settings should return a cached singleton."""
    s1 = get_settings()
    s2 = get_settings()
    assert s1 is s2


@pytest.mark.unit
def test_evaluation_targets() -> None:
    """Evaluation targets should match thesis hypotheses."""
    settings = Settings()
    assert settings.evaluation.auc_target == 0.94
    assert settings.evaluation.consensus_target == 0.57
