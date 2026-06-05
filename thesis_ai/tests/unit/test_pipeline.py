"""Unit tests for the updated RAG pipeline.

Tests:
  - DEFAULT_TOP_K and MAX_CONTEXT_ROWS constants
  - _format_context returns tuple[str, int]
  - All 6 context sections rendered with correct headers
  - 82-row cap enforcement
  - Medical Reference section included when docs provided
  - query() returns context_row_count and num_retrieved
  - Zero-shot path (use_context=False) returns row count 0
"""

from __future__ import annotations

from unittest.mock import MagicMock, patch

import pytest

from nabda_ai.rag.pipeline import DEFAULT_TOP_K, MAX_CONTEXT_ROWS, RAGPipeline


@pytest.fixture
def mock_pipeline():
    """RAGPipeline with all external deps mocked."""
    with (
        patch("nabda_ai.rag.pipeline.DocumentRetriever") as mock_ret_cls,
        patch("nabda_ai.rag.pipeline.EmbeddingGenerator") as mock_emb_cls,
        patch("nabda_ai.rag.pipeline._default_llm") as mock_llm_fn,
    ):
        mock_ret_cls.return_value.retrieve.return_value = []
        mock_emb_cls.return_value.embed_text.return_value = [0.1] * 768
        mock_llm_fn.return_value.generate.return_value = "test response"
        yield RAGPipeline()


@pytest.fixture
def full_user_context():
    """Full context payload matching thesis §3.4 spec (82 rows max)."""
    return {
        "profile": {"name": "Sara", "avgCycleLength": 28, "avgPeriodLength": 5},
        "pregnancyStatus": {
            "isActive": True,
            "currentWeek": 24,
            "trimester": "Second",
            "dueDate": "2026-11-01",
        },
        "recentCycles": [
            {"startDate": f"2026-0{i}-01", "endDate": f"2026-0{i}-29", "length": 28}
            for i in range(1, 7)
        ],
        "moodHistory": [
            {"date": f"2026-05-{i:02d}", "type": "happy", "intensity": 3}
            for i in range(1, 31)
        ],
        "symptomHistory": [
            {"date": f"2026-05-{i:02d}", "type": "cramps", "severity": 2}
            for i in range(1, 31)
        ],
        "periodLogs": [
            {"date": f"2026-0{i}-05", "flowIntensity": "medium"}
            for i in range(1, 7)
        ],
    }


@pytest.fixture
def sample_docs():
    return [
        {"source": "WHO 2016 ANC", "content": "Minimum 8 contacts recommended."},
        {"source": "ACOG", "content": "Paracetamol is safe in first trimester."},
        {"source": "WHO GDM", "content": "GDM risk factors include BMI > 30."},
    ]


# ─── Constants ────────────────────────────────────────────────────────────────

@pytest.mark.unit
def test_default_top_k_is_3():
    """Thesis §3.5: top-k=3 for cosine similarity search."""
    assert DEFAULT_TOP_K == 3


@pytest.mark.unit
def test_max_context_rows_is_82():
    """Thesis §3.4: max 82 rows aggregated per context injection call."""
    assert MAX_CONTEXT_ROWS == 82


# ─── _format_context ──────────────────────────────────────────────────────────

@pytest.mark.unit
def test_format_context_returns_tuple(mock_pipeline, full_user_context, sample_docs):
    context_str, row_count = mock_pipeline._format_context(full_user_context, sample_docs)
    assert isinstance(context_str, str)
    assert isinstance(row_count, int)


@pytest.mark.unit
def test_format_context_profile_section(mock_pipeline, full_user_context):
    context_str, row_count = mock_pipeline._format_context(full_user_context, [])
    assert "=== User Health Profile ===" in context_str
    assert "Sara" in context_str
    assert "28" in context_str  # avgCycleLength


@pytest.mark.unit
def test_format_context_pregnancy_section(mock_pipeline, full_user_context):
    context_str, _ = mock_pipeline._format_context(full_user_context, [])
    assert "=== Active Pregnancy ===" in context_str
    assert "24" in context_str   # week
    assert "Second" in context_str
    assert "2026-11-01" in context_str


@pytest.mark.unit
def test_format_context_cycles_capped_at_6(mock_pipeline, full_user_context):
    context_str, _ = mock_pipeline._format_context(full_user_context, [])
    assert "=== Recent Cycles (last 6) ===" in context_str
    # 6 cycles provided, none should be dropped
    assert context_str.count("→") == 6


@pytest.mark.unit
def test_format_context_mood_capped_at_30(mock_pipeline, full_user_context):
    context_str, _ = mock_pipeline._format_context(full_user_context, [])
    assert "=== Mood History (last 30 entries) ===" in context_str


@pytest.mark.unit
def test_format_context_symptoms_capped_at_30(mock_pipeline, full_user_context):
    context_str, _ = mock_pipeline._format_context(full_user_context, [])
    assert "=== Symptom History (last 30 entries) ===" in context_str


@pytest.mark.unit
def test_format_context_period_logs(mock_pipeline, full_user_context):
    context_str, _ = mock_pipeline._format_context(full_user_context, [])
    assert "=== Period Logs ===" in context_str


@pytest.mark.unit
def test_format_context_medical_reference_section(mock_pipeline, full_user_context, sample_docs):
    context_str, _ = mock_pipeline._format_context(full_user_context, sample_docs)
    assert "=== Medical Reference (WHO/ACOG Guidelines) ===" in context_str
    assert "Prioritise this information" in context_str
    assert "[1]" in context_str
    assert "WHO 2016 ANC" in context_str


@pytest.mark.unit
def test_format_context_row_count_reasonable(mock_pipeline, full_user_context):
    """Row count should be ≤ MAX_CONTEXT_ROWS."""
    _, row_count = mock_pipeline._format_context(full_user_context, [])
    assert 0 < row_count <= MAX_CONTEXT_ROWS


@pytest.mark.unit
def test_format_context_empty_context(mock_pipeline):
    """Empty context should return empty string and 0 rows."""
    ctx = {
        "profile": None,
        "pregnancyStatus": None,
        "recentCycles": [],
        "moodHistory": [],
        "symptomHistory": [],
        "periodLogs": [],
    }
    context_str, row_count = mock_pipeline._format_context(ctx, [])
    assert row_count == 0
    assert context_str == ""


# ─── query() ──────────────────────────────────────────────────────────────────

@pytest.mark.unit
def test_query_returns_context_row_count(mock_pipeline, full_user_context):
    """query() result must include context_row_count key."""
    with patch("nabda_ai.data.context.ContextAggregator") as mock_agg_cls:
        mock_agg_cls.return_value.get_user_context.return_value = full_user_context
        result = mock_pipeline.query(user_id="u1", question="Is cramping normal?")
    assert "context_row_count" in result
    assert result["context_row_count"] > 0


@pytest.mark.unit
def test_query_returns_num_retrieved(mock_pipeline):
    """query() result must include num_retrieved key."""
    with patch("nabda_ai.data.context.ContextAggregator") as mock_agg_cls:
        mock_agg_cls.return_value.get_user_context.return_value = {}
        result = mock_pipeline.query(user_id="u1", question="test?")
    assert "num_retrieved" in result
    assert result["num_retrieved"] == 0  # mock retriever returns []


@pytest.mark.unit
def test_query_zero_shot_row_count_is_zero(mock_pipeline):
    """When use_context=False, context_row_count must be 0."""
    result = mock_pipeline.query(
        user_id="u1", question="test?", use_context=False
    )
    assert result["context_row_count"] == 0
    assert result["context_used"] is False


@pytest.mark.unit
def test_query_default_top_k(mock_pipeline):
    """query() should call retriever with DEFAULT_TOP_K=3 by default."""
    with patch("nabda_ai.data.context.ContextAggregator") as mock_agg_cls:
        mock_agg_cls.return_value.get_user_context.return_value = {}
        mock_pipeline.query(user_id="u1", question="test?")
    mock_pipeline.retriever.retrieve.assert_called_once()
    call_kwargs = mock_pipeline.retriever.retrieve.call_args
    assert call_kwargs.kwargs.get("top_k", call_kwargs.args[1] if len(call_kwargs.args) > 1 else None) == DEFAULT_TOP_K
