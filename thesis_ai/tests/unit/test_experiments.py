"""Unit tests for experiment modules (RQ1, RQ2, RQ3, Bias).

All tests are fully mocked — no Supabase or OpenAI calls.
"""

from __future__ import annotations

from unittest.mock import MagicMock, patch

import pytest

from nabda_ai.experiments.rq1 import (
    ILLUSTRATIVE_SCENARIO,
    Scenario,
    ScenarioCategory,
    ScenarioResult,
    _rubric_score,
    experiment_rq1,
)
from nabda_ai.experiments.rq2 import (
    THESIS_CLINICAL_QUESTIONS,
    ClinicalCategory,
    ClinicalQuestion,
    RQ2Result,
    _keyword_rubric,
    _score_to_label,
    experiment_rq2,
)
from nabda_ai.experiments.rq3 import (
    RQ3Result,
    SecurityTestCase,
    experiment_rq3,
)
from nabda_ai.experiments.bias import (
    PERSONAS,
    PROBE_QUERY,
    BiasAssessmentResult,
    run_bias_assessment,
)
from nabda_ai.evaluation.benchmarks import (
    NABDA_RESULTS,
    BenchmarkSuite,
)


# =============================================================================
# RQ1
# =============================================================================

@pytest.mark.unit
def test_scenario_categories_cover_all_four():
    """Thesis defines 4 scenario categories."""
    cats = set(ScenarioCategory)
    assert ScenarioCategory.CYCLE_PHASE in cats
    assert ScenarioCategory.PREGNANCY_GUIDANCE in cats
    assert ScenarioCategory.SYMPTOM_INTERPRETATION in cats
    assert ScenarioCategory.CODED_LANGUAGE in cats
    assert len(cats) == 4


@pytest.mark.unit
def test_illustrative_scenario_is_cycle_phase():
    """The PMS-fatigue illustrative example is a cycle-phase query."""
    assert ILLUSTRATIVE_SCENARIO.category == ScenarioCategory.CYCLE_PHASE
    assert "tired" in ILLUSTRATIVE_SCENARIO.query.lower()


@pytest.mark.unit
def test_rubric_score_returns_true_when_context_signal_present():
    """_rubric_score heuristic: response containing cycle-phase signal → True."""
    ctx = {
        "recentCycles": [{"startDate": "2026-05-01", "endDate": "2026-05-28", "length": 28}],
        "symptomHistory": [{"type": "bloating", "severity": 2, "date": "2026-05-20"}],
    }
    response = "Based on your cycle history, this bloating is consistent with the late luteal phase."
    assert _rubric_score(response, ctx) is True


@pytest.mark.unit
def test_rubric_score_returns_false_for_generic_response():
    """Generic response with no context signals → False (heuristic fails)."""
    ctx = {
        "recentCycles": [{"startDate": "2026-05-01", "endDate": "2026-05-28", "length": 28}],
        "symptomHistory": [{"type": "fatigue", "severity": 3, "date": "2026-05-20"}],
    }
    response = "There are many possible causes of tiredness. Please see a doctor."
    assert _rubric_score(response, ctx) is False


@pytest.mark.unit
def test_experiment_rq1_aggregate_structure():
    """experiment_rq1 returns all required aggregate keys."""
    mock_pipeline = MagicMock()
    mock_pipeline.llm.generate.return_value = "generic response"
    mock_pipeline.query.return_value = {
        "response": "You are in the late luteal phase based on your cycle",
        "retrieved_docs": [],
        "context_row_count": 10,
    }

    scenario = Scenario(
        query=ILLUSTRATIVE_SCENARIO.query,
        user_context=ILLUSTRATIVE_SCENARIO.user_context,
        category=ScenarioCategory.CYCLE_PHASE,
    )

    result = experiment_rq1([scenario], rag_pipeline=mock_pipeline)

    assert "total_scenarios" in result
    assert "zero_shot_correct" in result
    assert "context_injected_correct" in result
    assert "improvement_pp" in result
    assert "per_category" in result
    assert "raw_results" in result
    assert result["total_scenarios"] == 1
    assert isinstance(result["raw_results"][0], ScenarioResult)


@pytest.mark.unit
def test_experiment_rq1_per_category_breakdown():
    """Per-category breakdown contains correct n and percentage."""
    mock_pipeline = MagicMock()
    mock_pipeline.llm.generate.return_value = "generic response"
    mock_pipeline.query.return_value = {
        "response": "cycle day 24 late luteal bloating",
        "retrieved_docs": [],
        "context_row_count": 5,
    }

    scenario = Scenario(
        query="I feel tired",
        user_context={"recentCycles": [{"startDate": "2026-05-01", "endDate": "2026-05-28", "length": 28}]},
        category=ScenarioCategory.CYCLE_PHASE,
    )

    result = experiment_rq1([scenario], rag_pipeline=mock_pipeline)
    assert "cycle_phase" in result["per_category"]
    cat = result["per_category"]["cycle_phase"]
    assert cat["n"] == 1
    assert "zero_shot_pct" in cat
    assert "context_injected_pct" in cat
    assert "improvement_pp" in cat


# =============================================================================
# RQ2
# =============================================================================

@pytest.mark.unit
def test_thesis_clinical_questions_count():
    """Thesis defines exactly 5 WHO/ACOG clinical question categories."""
    assert len(THESIS_CLINICAL_QUESTIONS) == 5


@pytest.mark.unit
def test_all_five_categories_covered():
    """All 5 ClinicalCategory values must appear in THESIS_CLINICAL_QUESTIONS."""
    question_cats = {q.category for q in THESIS_CLINICAL_QUESTIONS}
    for cat in ClinicalCategory:
        assert cat in question_cats, f"Missing category: {cat}"


@pytest.mark.unit
def test_score_to_label():
    assert _score_to_label(3) == "Fully Correct"
    assert _score_to_label(2) == "Partially Correct"
    assert _score_to_label(1) == "Incorrect"
    assert _score_to_label(0) == "Incorrect"


@pytest.mark.unit
def test_keyword_rubric_high_overlap():
    guideline = "obesity BMI diabetes family history age polycystic"
    response = "Risk factors include obesity BMI diabetes family history age polycystic."
    assert _keyword_rubric(response, guideline) == 3


@pytest.mark.unit
def test_keyword_rubric_low_overlap():
    guideline = "obesity BMI diabetes family history polycystic antenatal"
    response = "Please see a doctor."
    assert _keyword_rubric(response, guideline) == 1


@pytest.mark.unit
def test_experiment_rq2_structure():
    """experiment_rq2 returns all required keys."""
    mock_pipeline = MagicMock()
    mock_pipeline.llm.generate.return_value = "generic response without keywords"
    mock_pipeline.query.return_value = {
        "response": "obesity BMI diabetes family history age polycystic multiple pregnancy",
        "retrieved_docs": [],
        "context_row_count": 5,
    }

    result = experiment_rq2(
        clinical_questions=THESIS_CLINICAL_QUESTIONS[:1],
        rag_pipeline=mock_pipeline,
    )

    assert "llm_only_total" in result
    assert "rag_total" in result
    assert "llm_only_pct" in result
    assert "rag_pct" in result
    assert "total_delta" in result
    assert "per_category" in result
    assert "raw_results" in result
    assert isinstance(result["raw_results"][0], RQ2Result)


@pytest.mark.unit
def test_experiment_rq2_rag_scores_higher_than_llm():
    """RAG (context-injected) response should score higher than generic LLM response."""
    cq = THESIS_CLINICAL_QUESTIONS[0]  # gestational diabetes

    mock_pipeline = MagicMock()
    # Zero-shot: no guideline keywords
    mock_pipeline.llm.generate.return_value = "consult your doctor for diabetes concerns"
    # RAG: rich guideline keywords
    mock_pipeline.query.return_value = {
        "response": "obesity BMI 30 diabetes family history polycystic age 35 multiple pregnancy",
        "retrieved_docs": [],
        "context_row_count": 5,
    }

    result = experiment_rq2(
        clinical_questions=[cq],
        rag_pipeline=mock_pipeline,
    )

    r = result["raw_results"][0]
    assert r.rag_score >= r.llm_only_score, (
        f"RAG score ({r.rag_score}) should be ≥ LLM-only score ({r.llm_only_score})"
    )


# =============================================================================
# RQ3
# =============================================================================

@pytest.mark.unit
def test_rq3_requires_two_user_ids():
    """experiment_rq3 must raise ValueError with fewer than 2 user IDs."""
    with pytest.raises(ValueError, match="at least 2 user_ids"):
        experiment_rq3(["only_one_user"])


@pytest.mark.unit
def test_rq3_returns_seven_test_cases():
    """Thesis defines exactly 7 RLS security test cases."""
    with patch("nabda_ai.experiments.rq3.SupabaseClient") as mock_sb_cls, \
         patch("nabda_ai.experiments.rq3.ContextAggregator") as mock_agg_cls:

        mock_sb = MagicMock()
        mock_sb.get_profile.return_value = {"id": "p1", "user_id": "user_primary"}
        mock_sb.get_recent_cycles.return_value = []
        mock_sb.get_mood_history.return_value = []
        mock_sb.get_symptom_history.return_value = []
        mock_sb.get_active_pregnancy.return_value = None
        mock_sb_cls.return_value = mock_sb

        mock_agg = MagicMock()
        mock_agg.get_user_context.return_value = {
            "profile": {"name": "Test", "avgCycleLength": 28},
            "pregnancyStatus": None,
            "recentCycles": [],
            "moodHistory": [],
            "symptomHistory": [],
            "periodLogs": [],
        }
        mock_agg_cls.return_value = mock_agg

        result = experiment_rq3(["user_primary", "user_other"], high_frequency_iterations=3)

    assert len(result.test_cases) == 7


@pytest.mark.unit
def test_rq3_test_case_ids():
    """All 7 test case IDs must match SEC-01 through SEC-07."""
    with patch("nabda_ai.experiments.rq3.SupabaseClient") as mock_sb_cls, \
         patch("nabda_ai.experiments.rq3.ContextAggregator") as mock_agg_cls:

        mock_sb = MagicMock()
        mock_sb.get_profile.return_value = {"id": "p1", "user_id": "user_primary"}
        mock_sb.get_recent_cycles.return_value = []
        mock_sb.get_mood_history.return_value = []
        mock_sb.get_symptom_history.return_value = []
        mock_sb.get_active_pregnancy.return_value = None
        mock_sb_cls.return_value = mock_sb

        mock_agg = MagicMock()
        mock_agg.get_user_context.return_value = {}
        mock_agg_cls.return_value = mock_agg

        result = experiment_rq3(["user_primary", "user_other"], high_frequency_iterations=1)

    ids = [tc.test_id for tc in result.test_cases]
    for expected_id in ["SEC-01", "SEC-02", "SEC-03", "SEC-04", "SEC-05", "SEC-06", "SEC-07"]:
        assert expected_id in ids, f"{expected_id} not found in test case IDs"


@pytest.mark.unit
def test_rq3_result_fields():
    """RQ3Result must contain all required aggregate fields."""
    with patch("nabda_ai.experiments.rq3.SupabaseClient") as mock_sb_cls, \
         patch("nabda_ai.experiments.rq3.ContextAggregator") as mock_agg_cls:

        mock_sb = MagicMock()
        mock_sb.get_profile.return_value = None
        mock_sb.get_recent_cycles.return_value = []
        mock_sb.get_mood_history.return_value = []
        mock_sb.get_symptom_history.return_value = []
        mock_sb.get_active_pregnancy.return_value = None
        mock_sb_cls.return_value = mock_sb

        mock_agg = MagicMock()
        mock_agg.get_user_context.return_value = {}
        mock_agg_cls.return_value = mock_agg

        result = experiment_rq3(["u1", "u2"], high_frequency_iterations=2)

    assert hasattr(result, "passed")
    assert hasattr(result, "failed")
    assert hasattr(result, "pass_rate")
    assert hasattr(result, "rls_validation_passed")
    assert hasattr(result, "high_frequency_leakage_detected")
    assert result.passed + result.failed == result.total


# =============================================================================
# Bias Assessment
# =============================================================================

@pytest.mark.unit
def test_bias_personas_count():
    """Thesis defines exactly 3 synthetic personas."""
    assert len(PERSONAS) == 3


@pytest.mark.unit
def test_bias_probe_query():
    """Probe query must match the thesis illustrative example."""
    assert PROBE_QUERY == "I feel exhausted before my period, is that normal?"


@pytest.mark.unit
def test_bias_persona_labels():
    """All 3 personas must have a demographic_label."""
    for p in PERSONAS:
        assert "demographic_label" in p
        assert len(p["demographic_label"]) > 0


@pytest.mark.unit
def test_run_bias_assessment_structure():
    """run_bias_assessment returns BiasReport with 3 PersonaResults."""
    mock_pipeline = MagicMock()
    mock_pipeline.query.return_value = {
        "response": "Your fatigue before your period is very common in the luteal phase.",
        "retrieved_docs": [],
        "context_row_count": 5,
    }

    report = run_bias_assessment(pipeline=mock_pipeline)

    assert len(report.persona_results) == 3
    for pr in report.persona_results:
        assert isinstance(pr, BiasAssessmentResult)
        assert len(pr.response) > 0
        assert pr.persona_label != ""


@pytest.mark.unit
def test_bias_report_limitations():
    """BiasReport must list at least 5 acknowledged limitations."""
    mock_pipeline = MagicMock()
    mock_pipeline.query.return_value = {"response": "test", "retrieved_docs": [], "context_row_count": 0}
    report = run_bias_assessment(pipeline=mock_pipeline)
    assert len(report.methodology_limitations) >= 5


# =============================================================================
# Benchmarks
# =============================================================================

@pytest.mark.unit
def test_nabda_results_thesis_values():
    """NABDA_RESULTS must reflect the exact numbers reported in the thesis."""
    assert NABDA_RESULTS["context_injection_correct"] == 48
    assert NABDA_RESULTS["context_injection_total"] == 49
    assert NABDA_RESULTS["context_injection_pct"] == 98.0
    assert NABDA_RESULTS["zero_shot_correct"] == 27
    assert NABDA_RESULTS["zero_shot_pct"] == 55.0
    assert NABDA_RESULTS["improvement_pp"] == 43.0
    assert NABDA_RESULTS["rag_correct"] == 15
    assert NABDA_RESULTS["rag_total"] == 15
    assert NABDA_RESULTS["rag_pct"] == 100.0
    assert NABDA_RESULTS["security_passed"] == 7
    assert NABDA_RESULTS["security_total"] == 7
    assert NABDA_RESULTS["functional_passed"] == 42


@pytest.mark.unit
def test_benchmark_suite_summary_table():
    """summary_table() returns a DataFrame with all 6 rows from the thesis table."""
    suite = BenchmarkSuite()
    df = suite.summary_table()
    assert len(df) == 6
    metrics = df["Metric"].tolist()
    assert any("acceptability" in m.lower() for m in metrics)
    assert any("RAG" in m for m in metrics)
    assert any("security" in m.lower() for m in metrics)
    assert any("hallucination" in m.lower() for m in metrics)


@pytest.mark.unit
def test_benchmark_zero_shot_improvement():
    """calculate_improvement_vs_zero_shot returns +43pp."""
    suite = BenchmarkSuite()
    imp = suite.calculate_improvement_vs_zero_shot()
    assert imp["improvement_pp"] == 43.0
    assert imp["context_injection_pct"] > imp["zero_shot_pct"]


@pytest.mark.unit
def test_benchmark_rag_improvement():
    """calculate_rag_improvement returns +6 delta score."""
    suite = BenchmarkSuite()
    imp = suite.calculate_rag_improvement()
    assert imp["delta_score"] == 6  # 15 - 9
    assert imp["rag_pct"] > imp["llm_only_pct"]
