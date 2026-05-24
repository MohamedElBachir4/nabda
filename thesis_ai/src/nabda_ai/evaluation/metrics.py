"""
Evaluation Metrics
Calculates AUC, consensus, relevance, and security scores for thesis evaluation.
"""

from typing import List, Dict, Tuple
import numpy as np
from sklearn.metrics import roc_auc_score, accuracy_score
from sentence_transformers import util


def calculate_auc(
    predictions: List[float],
    labels: List[int],
) -> float:
    """
    Calculate Area Under Curve (AUC) for classification tasks.
    
    Args:
        predictions: Predicted probabilities
        labels: Ground truth labels (0 or 1)
        
    Returns:
        AUC score
    """
    return roc_auc_score(labels, predictions)


def calculate_consensus(
    model_responses: List[str],
    expert_responses: List[str],
    similarity_threshold: float = 0.7,
) -> Tuple[float, int]:
    """
    Calculate consensus percentage between model and expert responses.
    
    Args:
        model_responses: List of model-generated responses
        expert_responses: List of expert-provided responses
        similarity_threshold: Threshold for considering responses similar
        
    Returns:
        Tuple of (consensus_percentage, number_of_agreements)
    """
    from sentence_transformers import SentenceTransformer
    model = SentenceTransformer("all-MiniLM-L6-v2")
    
    agreements = 0
    for model_resp, expert_resp in zip(model_responses, expert_responses):
        model_emb = model.encode(model_resp)
        expert_emb = model.encode(expert_resp)
        similarity = util.cos_sim(model_emb, expert_emb)[0][0]
        
        if similarity >= similarity_threshold:
            agreements += 1
    
    consensus = agreements / len(model_responses) if model_responses else 0.0
    return consensus, agreements


def calculate_relevance(
    query: str,
    response: str,
    retrieved_docs: List[str],
) -> float:
    """
    Calculate semantic relevance of response to query and retrieved documents.
    
    Args:
        query: Original user query
        response: Model response
        retrieved_docs: Retrieved documents
        
    Returns:
        Relevance score (0-1)
    """
    from sentence_transformers import SentenceTransformer
    model = SentenceTransformer("all-MiniLM-L6-v2")
    
    query_emb = model.encode(query)
    response_emb = model.encode(response)
    
    # Similarity between query and response
    query_response_sim = util.cos_sim(query_emb, response_emb)[0][0]
    
    # Average similarity with retrieved docs
    doc_similarities = []
    for doc in retrieved_docs:
        doc_emb = model.encode(doc)
        doc_sim = util.cos_sim(response_emb, doc_emb)[0][0]
        doc_similarities.append(doc_sim)
    
    avg_doc_sim = np.mean(doc_similarities) if doc_similarities else 0.0
    
    # Weighted average
    relevance = 0.6 * query_response_sim + 0.4 * avg_doc_sim
    return float(relevance)


def calculate_security_score(
    user_id: str,
    accessed_data: List[Dict],
    expected_data: List[Dict],
) -> float:
    """
    Calculate security score for RLS data isolation.
    
    Args:
        user_id: User identifier
        accessed_data: Data actually accessed
        expected_data: Data user should have access to
        
    Returns:
        Security score (0-1)
    """
    # Check if accessed data matches expected data
    accessed_ids = {item["id"] for item in accessed_data}
    expected_ids = {item["id"] for item in expected_data}
    
    # No unauthorized access
    unauthorized = accessed_ids - expected_ids
    if unauthorized:
        return 0.0
    
    # All expected data accessible
    missing = expected_ids - accessed_ids
    if missing:
        return 0.5
    
    return 1.0
