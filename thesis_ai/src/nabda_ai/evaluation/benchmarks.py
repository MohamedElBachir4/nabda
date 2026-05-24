"""
Benchmark Suite
Comparison with literature baselines and existing systems.
"""

from typing import Dict, List
import pandas as pd


class BenchmarkSuite:
    """Suite of benchmarks for comparing with literature baselines."""
    
    def __init__(self):
        self.baselines = {
            "zero_shot_gpt4": {"auc": 0.82, "consensus": 0.45},
            "rag_claude": {"auc": 0.89, "consensus": 0.52},
            "medical_chatbot": {"auc": 0.76, "consensus": 0.38},
            "literature_avg": {"auc": 0.85, "consensus": 0.50},
        }
    
    def compare_with_baselines(
        self,
        model_metrics: Dict[str, float],
    ) -> pd.DataFrame:
        """
        Compare model performance with literature baselines.
        
        Args:
            model_metrics: Dictionary of model metrics (auc, consensus, etc.)
            
        Returns:
            DataFrame with comparison results
        """
        results = []
        
        # Add model results
        results.append({
            "system": "Our Model (Nabda)",
            **model_metrics,
        })
        
        # Add baseline results
        for system, metrics in self.baselines.items():
            results.append({
                "system": system,
                **metrics,
            })
        
        return pd.DataFrame(results)
    
    def calculate_improvement(
        self,
        model_metrics: Dict[str, float],
        baseline: str = "literature_avg",
    ) -> Dict[str, float]:
        """
        Calculate improvement over baseline.
        
        Args:
            model_metrics: Model performance metrics
            baseline: Baseline system name
            
        Returns:
            Dictionary of percentage improvements
        """
        baseline_metrics = self.baselines[baseline]
        improvements = {}
        
        for metric in model_metrics:
            if metric in baseline_metrics:
                baseline_val = baseline_metrics[metric]
                model_val = model_metrics[metric]
                improvement = ((model_val - baseline_val) / baseline_val) * 100
                improvements[metric] = improvement
        
        return improvements
