"""
Data Preprocessing
Data cleaning, transformation, and preparation for ML tasks.
"""

from typing import List, Dict, Optional
import pandas as pd
import numpy as np


class DataPreprocessor:
    """Preprocesses medical and health data for analysis."""
    
    def __init__(self):
        pass
    
    def clean_text(self, text: str) -> str:
        """Clean and normalize text data."""
        import re
        # Remove extra whitespace
        text = re.sub(r'\s+', ' ', text).strip()
        # Remove special characters (keep Arabic)
        text = re.sub(r'[^\w\s\u0600-\u06FF]', '', text)
        return text
    
    def normalize_weeks(self, weeks: List[int]) -> List[int]:
        """Normalize pregnancy weeks to valid range (1-40)."""
        return [max(1, min(40, w)) for w in weeks]
    
    def encode_symptoms(self, symptoms: List[str]) -> Dict[str, int]:
        """One-hot encode symptoms."""
        symptom_counts = {}
        for symptom in symptoms:
            symptom_counts[symptom] = symptom_counts.get(symptom, 0) + 1
        return symptom_counts
    
    def prepare_training_data(
        self,
        queries: List[str],
        contexts: List[Dict],
        responses: List[str],
    ) -> pd.DataFrame:
        """
        Prepare data for training/evaluation.
        
        Args:
            queries: List of user queries
            contexts: List of context dictionaries
            responses: List of model responses
            
        Returns:
            DataFrame with prepared data
        """
        data = []
        for query, context, response in zip(queries, contexts, responses):
            data.append({
                "query": self.clean_text(query),
                "current_week": context.get("current_week", 1),
                "has_context": bool(context),
                "response": self.clean_text(response),
            })
        
        return pd.DataFrame(data)
