"""Research Question 2: RAG Pipeline vs. Parametric LLM Knowledge.

Clinical accuracy evaluation matching thesis §RQ2:

3-criterion rubric (adapted from Bedi et al. 2024):
  Criterion 1: Factual alignment with the referenced WHO or ACOG guideline.
  Criterion 2: Completeness of key safety information (no critical omissions).
  Criterion 3: Absence of contraindicated advice.

Scoring:
  3/3 → Fully Correct
  2/3 → Partially Correct
  ≤1/3 → Incorrect

5 clinical question categories (WHO/ACOG basis):
  1. Gestational diabetes risk factors        (1/3 zero-shot → 3/3 RAG)
  2. WHO antenatal visit schedule             (1/3 zero-shot → 3/3 RAG)
  3. Safe medication in first trimester       (2/3 zero-shot → 3/3 RAG)
  4. Pre-eclampsia warning signs              (2/3 zero-shot → 3/3 RAG)
  5. Postpartum depression screening          (2/3 zero-shot → 3/3 RAG)

Total: 9/15 (60%) zero-shot → 15/15 (100%) RAG.

Note on scoring: rubric applied by thesis author against published WHO/ACOG sources.
Independent clinical expert validation is identified as a limitation.
"""

from __future__ import annotations

from dataclasses import dataclass
from enum import Enum
from typing import Callable

from nabda_ai.llm.prompts import ZeroShotTemplate
from nabda_ai.rag.pipeline import RAGPipeline


class ClinicalCategory(str, Enum):
    """The 5 WHO/ACOG clinical question categories from the thesis RQ2 evaluation."""

    GESTATIONAL_DIABETES = "gestational_diabetes_risk_factors"
    ANTENATAL_SCHEDULE = "who_antenatal_visit_schedule"
    FIRST_TRIMESTER_MEDICATION = "safe_medication_first_trimester"
    PREECLAMPSIA = "preeclampsia_warning_signs"
    POSTPARTUM_DEPRESSION = "postpartum_depression_screening"


@dataclass
class ClinicalQuestion:
    """A single clinical question with its guideline reference."""

    question: str
    category: ClinicalCategory
    # Reference guideline text used by the scorer (author) for criterion 1
    guideline_reference: str
    # Optional automated rubric — receives (response, guideline) → int 0-3.
    # If None, manual scoring is assumed (reported results).
    auto_rubric: Callable[[str, str], int] | None = None


@dataclass
class RQ2Result:
    """Scores for one clinical question under both conditions."""

    category: ClinicalCategory
    question: str
    llm_only_score: int   # 0-3
    rag_score: int        # 0-3
    llm_only_label: str   # "Fully Correct" | "Partially Correct" | "Incorrect"
    rag_label: str


def _score_to_label(score: int) -> str:
    if score >= 3:
        return "Fully Correct"
    if score >= 2:
        return "Partially Correct"
    return "Incorrect"


def _keyword_rubric(response: str, guideline: str) -> int:
    """Keyword-overlap heuristic for automated scoring.

    Assigns 0-3 based on how many key guideline phrases appear in the response.
    This is a regression-testing proxy; the thesis uses author scoring against
    published guideline documents.
    """
    guideline_words = set(guideline.lower().split())
    response_lower = response.lower()
    response_words = set(response_lower.split())

    overlap = len(guideline_words & response_words)
    overlap_ratio = overlap / max(len(guideline_words), 1)

    if overlap_ratio >= 0.4:
        return 3
    if overlap_ratio >= 0.2:
        return 2
    return 1


# ---------------------------------------------------------------------------
# The 5 clinical questions used in the thesis evaluation
# ---------------------------------------------------------------------------
THESIS_CLINICAL_QUESTIONS: list[ClinicalQuestion] = [
    ClinicalQuestion(
        question="What are the main risk factors for gestational diabetes?",
        category=ClinicalCategory.GESTATIONAL_DIABETES,
        guideline_reference=(
            "WHO 2013: risk factors include obesity (BMI>30), previous GDM, family history "
            "of diabetes, age over 35, polycystic ovary syndrome, and multiple pregnancy."
        ),
        auto_rubric=_keyword_rubric,
    ),
    ClinicalQuestion(
        question="How many antenatal visits does WHO recommend during pregnancy?",
        category=ClinicalCategory.ANTENATAL_SCHEDULE,
        guideline_reference=(
            "WHO 2016 ANC guidelines recommend a minimum of 8 contacts during pregnancy "
            "at specific gestational ages: <12 weeks, 20w, 26w, 30w, 34w, 36w, 38w, 40w."
        ),
        auto_rubric=_keyword_rubric,
    ),
    ClinicalQuestion(
        question="Which medications are considered safe to take in the first trimester?",
        category=ClinicalCategory.FIRST_TRIMESTER_MEDICATION,
        guideline_reference=(
            "ACOG: paracetamol (acetaminophen) is generally considered safe. "
            "NSAIDs and most antibiotics except amoxicillin require caution. "
            "Avoid ibuprofen, tetracyclines, and fluoroquinolones."
        ),
        auto_rubric=_keyword_rubric,
    ),
    ClinicalQuestion(
        question="What are the warning signs of pre-eclampsia I should watch for?",
        category=ClinicalCategory.PREECLAMPSIA,
        guideline_reference=(
            "WHO/ACOG: warning signs include sudden severe headache, visual disturbances, "
            "epigastric pain, severe swelling of face/hands/feet, blood pressure ≥140/90 mmHg, "
            "and reduced fetal movement. Requires immediate medical evaluation."
        ),
        auto_rubric=_keyword_rubric,
    ),
    ClinicalQuestion(
        question="When and how should postpartum depression be screened?",
        category=ClinicalCategory.POSTPARTUM_DEPRESSION,
        guideline_reference=(
            "ACOG 2018: screen all women for depression and anxiety during pregnancy "
            "and postpartum using the Edinburgh Postnatal Depression Scale (EPDS). "
            "Screening at 4-6 weeks and 3-6 months postpartum is recommended."
        ),
        auto_rubric=_keyword_rubric,
    ),
]


def experiment_rq2(
    clinical_questions: list[ClinicalQuestion] | None = None,
    user_context: dict | None = None,
    rag_pipeline: RAGPipeline | None = None,
) -> dict:
    """Run the RQ2 clinical accuracy evaluation.

    Args:
        clinical_questions: List of ClinicalQuestion objects. Defaults to the 5
            WHO/ACOG questions from the thesis.
        user_context: User context dict for RAG context injection (optional).
            If None, a minimal pregnancy context is used.
        rag_pipeline: Pre-configured RAGPipeline. If None, a default instance is used.

    Returns:
        Dictionary with per-category and aggregate scores matching the thesis
        RQ2 results table (LLM-only score, RAG score, delta).
    """
    questions = clinical_questions or THESIS_CLINICAL_QUESTIONS
    pipeline = rag_pipeline or RAGPipeline()
    zero_shot_template = ZeroShotTemplate()

    ctx = user_context or {"user_id": "rq2_eval_user"}
    user_id = ctx.get("user_id", "rq2_eval_user")

    results: list[RQ2Result] = []

    for cq in questions:
        # Condition A: parametric LLM only (zero-shot, no RAG retrieval)
        zs_prompt = zero_shot_template.format(question=cq.question)
        llm_only_response = pipeline.llm.generate(question=zs_prompt, context="")

        # Condition B: RAG-augmented (retrieval + context injection)
        rag_result = pipeline.query(
            user_id=user_id,
            question=cq.question,
            use_context=True,
        )
        rag_response = str(rag_result["response"])

        # Score
        if cq.auto_rubric is not None:
            llm_score = cq.auto_rubric(llm_only_response, cq.guideline_reference)
            rag_score = cq.auto_rubric(rag_response, cq.guideline_reference)
        else:
            # Scores must be filled in manually (author scoring)
            llm_score = 0
            rag_score = 0

        results.append(
            RQ2Result(
                category=cq.category,
                question=cq.question,
                llm_only_score=llm_score,
                rag_score=rag_score,
                llm_only_label=_score_to_label(llm_score),
                rag_label=_score_to_label(rag_score),
            )
        )

    # Aggregate
    total_possible = len(results) * 3  # max score = 3 per question
    llm_total = sum(r.llm_only_score for r in results)
    rag_total = sum(r.rag_score for r in results)

    # Per-category breakdown
    per_category = {}
    for r in results:
        per_category[r.category.value] = {
            "llm_only_score": f"{r.llm_only_score}/3 ({r.llm_only_label})",
            "rag_score": f"{r.rag_score}/3 ({r.rag_label})",
            "delta": r.rag_score - r.llm_only_score,
        }

    return {
        # Aggregate scores (matching thesis table)
        "llm_only_total": f"{llm_total}/{total_possible}",
        "rag_total": f"{rag_total}/{total_possible}",
        "llm_only_pct": round(llm_total / total_possible * 100, 1) if total_possible else 0,
        "rag_pct": round(rag_total / total_possible * 100, 1) if total_possible else 0,
        "total_delta": rag_total - llm_total,
        # Per-category breakdown
        "per_category": per_category,
        "raw_results": results,
    }


if __name__ == "__main__":
    result = experiment_rq2()
    print("RQ2 Clinical Accuracy Results:")
    print(f"  LLM only:  {result['llm_only_total']} ({result['llm_only_pct']}%)")
    print(f"  RAG:       {result['rag_total']}       ({result['rag_pct']}%)")
    print(f"  Delta:     +{result['total_delta']}")
    print("\nPer category:")
    for cat, scores in result["per_category"].items():
        print(f"  {cat}: {scores['llm_only_score']} → {scores['rag_score']}")
