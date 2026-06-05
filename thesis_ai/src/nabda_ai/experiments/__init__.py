"""Research Experiments — RQ1, RQ2, RQ3, and Bias Assessment.

Implements experiments for all thesis research questions (Chapter 5 / Results).
"""

from .bias import PERSONAS, PROBE_QUERY, BiasReport, run_bias_assessment
from .rq1 import (
    ILLUSTRATIVE_SCENARIO,
    Scenario,
    ScenarioCategory,
    ScenarioResult,
    experiment_rq1,
)
from .rq2 import (
    THESIS_CLINICAL_QUESTIONS,
    ClinicalCategory,
    ClinicalQuestion,
    experiment_rq2,
)
from .rq3 import RQ3Result, SecurityTestCase, experiment_rq3

__all__ = [
    "experiment_rq1",
    "experiment_rq2",
    "experiment_rq3",
    "run_bias_assessment",
    "Scenario",
    "ScenarioCategory",
    "ScenarioResult",
    "ClinicalQuestion",
    "ClinicalCategory",
    "RQ3Result",
    "SecurityTestCase",
    "BiasReport",
    "PERSONAS",
    "PROBE_QUERY",
    "THESIS_CLINICAL_QUESTIONS",
    "ILLUSTRATIVE_SCENARIO",
]
