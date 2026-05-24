"""
Research Question 2: RAG vs Zero-Shot Comparison
Compares RAG framework performance against zero-shot prompting.
"""

from typing import Dict, List
import pandas as pd
from ..rag.pipeline import RAGPipeline
from ..llm.prompts import ZeroShotTemplate
from ..evaluation.metrics import calculate_auc, calculate_consensus


def experiment_rq2(
    queries: List[str],
    user_contexts: List[Dict],
    ground_truth_labels: List[int],
    expert_responses: List[str],
) -> Dict:
    """
    Experiment for RQ2: RAG vs zero-shot comparison.
    
    Args:
        queries: List of user queries
        user_contexts: List of user contexts
        ground_truth_labels: Binary labels for classification (0/1)
        expert_responses: Expert-provided responses
        
    Returns:
        Dictionary with comparison results
    """
    results = {
        "rag_responses": [],
        "zero_shot_responses": [],
        "rag_predictions": [],
        "zero_shot_predictions": [],
    }
    
    # Initialize models
    rag_pipeline = RAGPipeline()
    zero_shot_template = ZeroShotTemplate()
    
    # RAG responses
    for query, context in zip(queries, user_contexts):
        response = rag_pipeline.query(
            user_id=context.get("user_id", "test"),
            question=query,
            use_context=True,
        )
        results["rag_responses"].append(response["response"])
        # Simulate prediction (in real implementation, use classifier)
        results["rag_predictions"].append(1 if "yes" in response["response"].lower() else 0)
    
    # Zero-shot responses
    for query in queries:
        prompt = zero_shot_template.format(question=query)
        response = rag_pipeline.llm.generate(question=prompt, context="")
        results["zero_shot_responses"].append(response)
        results["zero_shot_predictions"].append(1 if "yes" in response.lower() else 0)
    
    # Calculate metrics
    rag_auc = calculate_auc(results["rag_predictions"], ground_truth_labels)
    zero_shot_auc = calculate_auc(results["zero_shot_predictions"], ground_truth_labels)
    
    rag_consensus, _ = calculate_consensus(results["rag_responses"], expert_responses)
    zero_shot_consensus, _ = calculate_consensus(results["zero_shot_responses"], expert_responses)
    
    return {
        "rag_auc": rag_auc,
        "zero_shot_auc": zero_shot_auc,
        "rag_consensus": rag_consensus,
        "zero_shot_consensus": zero_shot_consensus,
        "auc_improvement": ((rag_auc - zero_shot_auc) / zero_shot_auc) * 100,
        "consensus_improvement": ((rag_consensus - zero_shot_consensus) / zero_shot_consensus) * 100,
    }


if __name__ == "__main__":
    # Example usage
    queries = [
        "Should I be concerned about mild cramping?",
        "Is it safe to exercise during pregnancy?",
    ]
    contexts = [
        {"user_id": "user1", "current_week": 12},
        {"user_id": "user2", "current_week": 24},
    ]
    labels = [0, 1]  # 0 = not concerning, 1 = safe
    expert_responses = [
        "Mild cramping is usually normal, but contact your doctor if it's severe...",
        "Exercise is generally safe and recommended during pregnancy...",
    ]
    
    results = experiment_rq2(queries, contexts, labels, expert_responses)
    print("RQ2 Results:", results)
