"""Data preprocessing utilities for medical and health data."""

from __future__ import annotations

import re
from typing import Any

import pandas as pd


class DataPreprocessor:
    """Preprocesses medical and health data for analysis."""

    _WHITESPACE_RE = re.compile(r"\s+")
    _ALLOWED_RE = re.compile(r"[^\w\s\u0600-\u06FF]")

    def clean_text(self, text: str) -> str:
        """Clean and normalize text data (preserves Arabic characters)."""
        text = self._WHITESPACE_RE.sub(" ", text).strip()
        return self._ALLOWED_RE.sub("", text)

    def normalize_weeks(self, weeks: list[int]) -> list[int]:
        """Normalize pregnancy weeks to valid range (1-40)."""
        return [max(1, min(40, w)) for w in weeks]

    def encode_symptoms(self, symptoms: list[str]) -> dict[str, int]:
        """Count-encode a list of symptom strings."""
        symptom_counts: dict[str, int] = {}
        for symptom in symptoms:
            symptom_counts[symptom] = symptom_counts.get(symptom, 0) + 1
        return symptom_counts

    def prepare_training_data(
        self,
        queries: list[str],
        contexts: list[dict[str, Any]],
        responses: list[str],
    ) -> pd.DataFrame:
        """Prepare a DataFrame for training/evaluation.

        Args:
            queries: List of user queries.
            contexts: List of context dictionaries.
            responses: List of model responses.

        Returns:
            DataFrame with cleaned and aligned columns.
        """
        rows = []
        for query, context, response in zip(queries, contexts, responses, strict=False):
            rows.append(
                {
                    "query": self.clean_text(query),
                    "current_week": context.get("current_week", 1),
                    "has_context": bool(context),
                    "response": self.clean_text(response),
                }
            )
        return pd.DataFrame(rows)
