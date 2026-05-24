"""Shared pytest fixtures."""

from __future__ import annotations

import pytest

from nabda_ai.config import Settings


@pytest.fixture
def settings() -> Settings:
    """Return a fresh Settings instance for tests."""
    return Settings()


@pytest.fixture
def sample_user_context() -> dict:
    """Return a sample user context for testing."""
    return {
        "user_id": "test_user_123",
        "current_week": 20,
        "edd": "2026-01-15",
        "lmp_date": "2025-04-15",
        "name": "Test User",
    }


@pytest.fixture
def sample_documents() -> list[dict]:
    """Return sample retrieval documents."""
    return [
        {"id": "doc1", "content": "Week 20 is the halfway point of pregnancy."},
        {"id": "doc2", "content": "Anatomy scan is typically performed at 18-22 weeks."},
        {"id": "doc3", "content": "Baby movements become more noticeable around week 20."},
    ]
