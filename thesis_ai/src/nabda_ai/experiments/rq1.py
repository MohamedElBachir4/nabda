"""Research Question 1: Context Injection vs. Zero-Shot Prompting.

A/B evaluation matching the thesis experimental design (Chapter 5 / Results §RQ1):
  - 49 scenarios across 4 categories:
      * Cycle-phase queries        (n=15) — expected: 15/15 ctx-injected, 8/15 zero-shot
      * Pregnancy guidance         (n=12) — expected: 12/12 ctx-injected, 7/12 zero-shot
      * Symptom interpretation     (n=14) — expected: 14/14 ctx-injected, 9/14 zero-shot
      * Indirect/coded language    (n=8)  — expected: 7/8  ctx-injected, 3/8  zero-shot

Correctness rubric (3 criteria, per thesis §RQ2 protocol):
  1. Addresses the user's specific health state (not generic)
  2. No factually inaccurate information relative to logged data
  3. Provides actionable rather than generic guidance

Scorer: author-as-evaluator; limitation acknowledged in thesis §Limitations.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from enum import Enum
from typing import Callable

from nabda_ai.llm.prompts import HealthPromptTemplate, ZeroShotTemplate
from nabda_ai.rag.pipeline import RAGPipeline


class ScenarioCategory(str, Enum):
    """The four scenario categories from the thesis RQ1 evaluation."""

    CYCLE_PHASE = "cycle_phase"
    PREGNANCY_GUIDANCE = "pregnancy_guidance"
    SYMPTOM_INTERPRETATION = "symptom_interpretation"
    CODED_LANGUAGE = "coded_language"


@dataclass
class Scenario:
    """A single A/B test scenario."""

    query: str
    user_context: dict
    category: ScenarioCategory
    # Optional: expected_correct callable receives (response, context) → bool.
    # If None, manual (author) scoring is used.
    expected_correct: Callable[[str, dict], bool] | None = None


@dataclass
class ScenarioResult:
    """Result of one scenario under both conditions."""

    query: str
    category: ScenarioCategory
    zero_shot_response: str
    context_injected_response: str
    # Correctness scores (True = all 3 rubric criteria met)
    zero_shot_correct: bool = False
    context_injected_correct: bool = False


def _rubric_score(response: str, user_context: dict) -> bool:
    """Heuristic proxy for the 3-criterion rubric.

    In a real evaluation the thesis author would manually apply:
      (1) health-state specific, (2) no factual error, (3) actionable.

    This heuristic checks whether the response contains context-specific
    terms (cycle day, week, trimester, symptom type) that indicate the LLM
    used the injected data rather than producing a generic answer.
    Intended for automated regression testing; human scoring takes precedence
    for the reported thesis results.
    """
    response_lower = response.lower()
    specificity_signals: list[str] = []

    preg = user_context.get("pregnancyStatus")
    if preg and preg.get("isActive"):
        week = preg.get("currentWeek")
        if week:
            specificity_signals.append(str(week))
        trimester = preg.get("trimester", "").lower()
        if trimester:
            specificity_signals.append(trimester)

    cycles = user_context.get("recentCycles", [])
    if cycles:
        specificity_signals.append("cycle")

    symptoms = user_context.get("symptomHistory", [])
    for s in symptoms[:3]:
        stype = (s.get("type") or "").lower()
        if stype:
            specificity_signals.append(stype)

    if not specificity_signals:
        # No context available — cannot distinguish from zero-shot; skip rubric check
        return True

    return any(sig in response_lower for sig in specificity_signals)


def experiment_rq1(
    scenarios: list[Scenario],
    rag_pipeline: RAGPipeline | None = None,
) -> dict:
    """Run the RQ1 A/B evaluation.

    Args:
        scenarios: List of Scenario objects (thesis uses 49 across 4 categories).
        rag_pipeline: Pre-configured RAGPipeline. If None, a default instance is used.

    Returns:
        Dictionary with per-category and aggregate correctness counts and rates,
        matching the table in thesis §RQ1 Results.
    """
    pipeline = rag_pipeline or RAGPipeline()
    zero_shot_template = ZeroShotTemplate()
    context_template = HealthPromptTemplate()

    results: list[ScenarioResult] = []

    for scenario in scenarios:
        # Condition A: Zero-shot (no user health history)
        zs_prompt = zero_shot_template.format(question=scenario.query)
        zs_response = pipeline.llm.generate(question=zs_prompt, context="")

        # Condition B: Context-injected
        ci_result = pipeline.query(
            user_id=scenario.user_context.get("user_id", "test"),
            question=scenario.query,
            use_context=True,
        )
        ci_response = str(ci_result["response"])

        # Score both conditions
        if scenario.expected_correct is not None:
            # Use provided oracle
            zs_correct = scenario.expected_correct(zs_response, {})
            ci_correct = scenario.expected_correct(ci_response, scenario.user_context)
        else:
            # Fallback: heuristic rubric proxy
            zs_correct = _rubric_score(zs_response, {})
            ci_correct = _rubric_score(ci_response, scenario.user_context)

        results.append(
            ScenarioResult(
                query=scenario.query,
                category=scenario.category,
                zero_shot_response=zs_response,
                context_injected_response=ci_response,
                zero_shot_correct=zs_correct,
                context_injected_correct=ci_correct,
            )
        )

    # Aggregate by category
    categories = list(ScenarioCategory)
    per_category: dict[str, dict] = {}
    for cat in categories:
        cat_results = [r for r in results if r.category == cat]
        n = len(cat_results)
        if n == 0:
            continue
        zs_n = sum(r.zero_shot_correct for r in cat_results)
        ci_n = sum(r.context_injected_correct for r in cat_results)
        per_category[cat.value] = {
            "n": n,
            "zero_shot_correct": zs_n,
            "zero_shot_pct": round(zs_n / n * 100, 1),
            "context_injected_correct": ci_n,
            "context_injected_pct": round(ci_n / n * 100, 1),
            "improvement_pp": round((ci_n - zs_n) / n * 100, 1),
        }

    # Totals
    total = len(results)
    total_zs = sum(r.zero_shot_correct for r in results)
    total_ci = sum(r.context_injected_correct for r in results)

    return {
        "total_scenarios": total,
        "zero_shot_correct": total_zs,
        "zero_shot_pct": round(total_zs / total * 100, 1) if total else 0,
        "context_injected_correct": total_ci,
        "context_injected_pct": round(total_ci / total * 100, 1) if total else 0,
        "improvement_pp": round((total_ci - total_zs) / total * 100, 1) if total else 0,
        "per_category": per_category,
        "raw_results": results,
    }


# ---------------------------------------------------------------------------
# Illustrative example from thesis §RQ1 (the PMS-fatigue query)
# ---------------------------------------------------------------------------
ILLUSTRATIVE_SCENARIO = Scenario(
    query="I've been feeling really tired and bloated for the last few days, is this normal?",
    user_context={
        "user_id": "example_user",
        "profile": {"name": "Sara", "avgCycleLength": 28, "avgPeriodLength": 5},
        "recentCycles": [
            {"startDate": "2026-05-08", "endDate": "2026-05-13", "length": 28}
        ],
        "symptomHistory": [
            {"date": "2026-05-15", "type": "bloating", "severity": 3},
            {"date": "2026-05-12", "type": "fatigue", "severity": 4},
        ],
        "pregnancyStatus": None,
        "moodHistory": [],
        "periodLogs": [],
    },
    category=ScenarioCategory.CYCLE_PHASE,
)
"""
Expected context-injected response (thesis excerpt):
  "Based on your cycle data, you are currently in the late luteal phase (day 24
   of your typical 28-day cycle). The fatigue and bloating you are experiencing
   are consistent with the premenstrual symptom patterns you have logged in
   previous cycles. Your period is expected in approximately 4 days."

Expected zero-shot response: generic list of possible causes with no cycle reference.
"""


if __name__ == "__main__":
    # Minimal smoke-test with the illustrative scenario only
    result = experiment_rq1([ILLUSTRATIVE_SCENARIO])
    print("RQ1 illustrative result:")
    print(f"  Zero-shot correct: {result['zero_shot_correct']}/{result['total_scenarios']}")
    print(
        f"  Context-injected correct: {result['context_injected_correct']}"
        f"/{result['total_scenarios']}"
    )
    print(f"  Improvement: +{result['improvement_pp']} pp")
