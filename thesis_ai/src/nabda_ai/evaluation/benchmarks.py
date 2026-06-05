"""Benchmark Suite.

Comparison with literature baselines from thesis §Comparison with Recent Literature.

Literature targets (Table: Nabda performance vs. literature benchmarks):
  - User acceptability > 85%   (Huo et al. 2025; Rasoli et al. 2026)
  - RAG clinical accuracy: High (Bhiwgade et al. 2025)
  - Context injection accuracy: High (Adhikary et al. 2025)
  - Hallucination reduction vs. zero-shot: Significant (Shi et al. 2024)

Nabda reported results:
  - Context injection: 48/49 (98%) scenarios correct (+43 pp over zero-shot)
  - RAG clinical accuracy: 15/15 (100%) under 3-criterion rubric
  - Security: 7/7 (100%) RLS test cases passed
  - Acceptability heuristic score: 4.2/5
"""

from __future__ import annotations

import pandas as pd


# Literature benchmarks referenced in thesis Chapter 7 Table
LITERATURE_BENCHMARKS = {
    "Huo et al. 2025 (acceptability)": {
        "metric": "user_acceptability_pct",
        "target": 85.0,
        "source": "Huo2025Large",
        "note": "LLM-driven health chatbots acceptability threshold",
    },
    "Rasoli et al. 2026 (AUC — wearable)": {
        "metric": "maternal_risk_auc",
        "target": 0.94,
        "source": "Rasoli2026Designing",
        "note": "Gestational diabetes detection with wearable sensor data; "
                "NOT directly comparable to text-only Nabda implementation.",
    },
    "Bhiwgade et al. 2025 (RAG accuracy)": {
        "metric": "rag_clinical_accuracy_pct",
        "target": None,  # qualitative benchmark: "High"
        "source": "Bhiwgade2025Integrating",
        "note": "RAG pipelines ground responses in O&G literature",
    },
}

# Nabda reported results from the thesis evaluation
NABDA_RESULTS = {
    "context_injection_correct": 48,          # out of 49 scenarios
    "context_injection_total": 49,
    "context_injection_pct": 98.0,            # %
    "zero_shot_correct": 27,                  # out of 49 scenarios
    "zero_shot_pct": 55.0,                    # %
    "improvement_pp": 43.0,                   # percentage points
    "rag_correct": 15,                        # out of 15 (5 categories × 3 criteria)
    "rag_total": 15,
    "rag_pct": 100.0,
    "llm_only_correct": 9,                    # out of 15
    "llm_only_pct": 60.0,
    "security_passed": 7,
    "security_total": 7,
    "security_pct": 100.0,
    "functional_passed": 42,
    "functional_total": 42,
    "acceptability_heuristic": 4.2,           # out of 5
}


class BenchmarkSuite:
    """Suite of benchmarks for comparing Nabda with literature baselines."""

    def __init__(self) -> None:
        self.literature = LITERATURE_BENCHMARKS
        self.nabda = NABDA_RESULTS

    def summary_table(self) -> pd.DataFrame:
        """Return the thesis comparison table as a DataFrame.

        Matches: Table 'Nabda performance vs. literature benchmarks'.
        """
        rows = [
            {
                "Metric": "User acceptability",
                "Literature Target": ">85%",
                "Nabda Result": f"{self.nabda['acceptability_heuristic']}/5 heuristic",
                "Source": "Huo2025Large, Rasoli2026Designing",
            },
            {
                "Metric": "Functional test pass rate",
                "Literature Target": "---",
                "Nabda Result": f"100% ({self.nabda['functional_passed']}/{self.nabda['functional_total']})",
                "Source": "This work",
            },
            {
                "Metric": "Security test pass rate",
                "Literature Target": "---",
                "Nabda Result": f"100% ({self.nabda['security_passed']}/{self.nabda['security_total']})",
                "Source": "This work",
            },
            {
                "Metric": "RAG clinical accuracy",
                "Literature Target": "High",
                "Nabda Result": f"{self.nabda['rag_correct']}/{self.nabda['rag_total']} (100%) under rubric",
                "Source": "Bhiwgade2025Integrating",
            },
            {
                "Metric": "Context injection accuracy",
                "Literature Target": "High",
                "Nabda Result": f"{self.nabda['context_injection_correct']}/{self.nabda['context_injection_total']} ({self.nabda['context_injection_pct']}%)",
                "Source": "Adhikary2025Menstrual",
            },
            {
                "Metric": "Hallucination reduction vs. zero-shot",
                "Literature Target": "Significant",
                "Nabda Result": f"+{self.nabda['improvement_pp']} pp observed",
                "Source": "Shi2024From",
            },
        ]
        return pd.DataFrame(rows)

    def calculate_improvement_vs_zero_shot(self) -> dict[str, float]:
        """Calculate RQ1 improvement metrics."""
        return {
            "context_injection_pct": self.nabda["context_injection_pct"],
            "zero_shot_pct": self.nabda["zero_shot_pct"],
            "improvement_pp": self.nabda["improvement_pp"],
            "relative_improvement_pct": round(
                (self.nabda["context_injection_pct"] - self.nabda["zero_shot_pct"])
                / self.nabda["zero_shot_pct"]
                * 100,
                1,
            ),
        }

    def calculate_rag_improvement(self) -> dict[str, float]:
        """Calculate RQ2 RAG vs. LLM-only improvement metrics."""
        return {
            "rag_pct": self.nabda["rag_pct"],
            "llm_only_pct": self.nabda["llm_only_pct"],
            "delta_score": self.nabda["rag_correct"] - self.nabda["llm_only_correct"],
            "relative_improvement_pct": round(
                (self.nabda["rag_pct"] - self.nabda["llm_only_pct"])
                / self.nabda["llm_only_pct"]
                * 100,
                1,
            ),
        }
