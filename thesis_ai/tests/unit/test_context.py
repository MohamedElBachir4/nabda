"""Tests for context aggregator module."""

from __future__ import annotations

from unittest.mock import MagicMock

import pytest

from nabda_ai.data.context import ContextAggregator


@pytest.mark.unit
def test_get_user_context() -> None:
    """Verify that get_user_context structures data exactly as defined in the thesis."""
    # Mock SupabaseClient
    mock_supabase = MagicMock()
    mock_supabase.get_profile.return_value = {
        "full_name": "Jane Doe",
        "avg_cycle_length": 28,
        "avg_period_length": 5,
        "current_week": 20,
        "edd": "2026-10-10",
    }
    mock_supabase.get_recent_cycles.return_value = [
        {"cycle_start": "2026-01-01", "cycle_end": "2026-01-29", "cycle_length": 28}
    ]
    mock_supabase.get_mood_history.return_value = [
        {"date": "2026-02-01", "mood_type": "happy", "intensity": 5}
    ]
    mock_supabase.get_symptom_history.return_value = [
        {"date": "2026-02-01", "symptom_type": "cramps", "severity": 2}
    ]
    mock_supabase.get_active_pregnancy.return_value = {
        "is_active": True,
        "due_date": "2026-10-10",
        "current_week": 20,
    }
    mock_supabase.get_period_logs.return_value = [
        {"date": "2026-02-01", "flow_intensity": "medium"}
    ]

    aggregator = ContextAggregator(mock_supabase)
    context = aggregator.get_user_context("test_user_id")

    # Assert correct nested structure matching thesis
    assert context["profile"] == {
        "name": "Jane Doe",
        "avgCycleLength": 28,
        "avgPeriodLength": 5,
    }
    assert context["recentCycles"] == [
        {"startDate": "2026-01-01", "endDate": "2026-01-29", "length": 28}
    ]
    assert context["moodHistory"] == [{"date": "2026-02-01", "type": "happy", "intensity": 5}]
    assert context["symptomHistory"] == [{"date": "2026-02-01", "type": "cramps", "severity": 2}]
    assert context["pregnancyStatus"] == {
        "isActive": True,
        "dueDate": "2026-10-10",
        "currentWeek": 20,
        "trimester": "Second",
    }
    assert context["periodLogs"] == [{"date": "2026-02-01", "flowIntensity": "medium"}]

    # Assert backward compatibility flat fields
    assert context["name"] == "Jane Doe"
    assert context["current_week"] == 20
    assert context["edd"] == "2026-10-10"


@pytest.mark.unit
def test_get_pregnancy_context() -> None:
    """Verify that get_pregnancy_context fetches pregnancy milestones and guidelines."""
    mock_supabase = MagicMock()
    mock_supabase.get_profile.return_value = None
    mock_supabase.get_recent_cycles.return_value = []
    mock_supabase.get_mood_history.return_value = []
    mock_supabase.get_symptom_history.return_value = []
    mock_supabase.get_active_pregnancy.return_value = {
        "is_active": True,
        "due_date": "2026-10-10",
        "current_week": 20,
    }
    mock_supabase.get_period_logs.return_value = []

    aggregator = ContextAggregator(mock_supabase)
    context = aggregator.get_pregnancy_context("test_user_id")

    assert context["trimester"] == "Second"
    assert "week_data" in context
    assert context["week_data"]["week"] == 20
    assert "developmental_milestone" in context["week_data"]
    assert "clinical_recommendation" in context["week_data"]
