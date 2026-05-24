"""Research Question 1: Context Injection Efficacy
Evaluates how effective context injection is in improving LLM response quality.
"""

from nabda_ai.evaluation.metrics import calculate_consensus, calculate_relevance
from nabda_ai.llm.prompts import ZeroShotTemplate
from nabda_ai.rag.pipeline import RAGPipeline


def experiment_rq1(
    queries: list[str],
    user_contexts: list[dict],
    expert_responses: list[str],
) -> dict:
    """Experiment for RQ1: Context injection efficacy.

    Compares responses with and without context injection.

    Args:
        queries: List of user queries
        user_contexts: List of user contexts for injection
        expert_responses: Expert-provided ground truth responses

    Returns:
        Dictionary with experiment results
    """
    results: dict[str, list[str]] = {
        "with_context": [],
        "without_context": [],
    }

    # Initialize RAG pipeline
    rag_pipeline = RAGPipeline()
    zero_shot_template = ZeroShotTemplate()

    # Test with context injection
    for query, context in zip(queries, user_contexts, strict=False):
        response_with = rag_pipeline.query(
            user_id=context.get("user_id", "test"),
            question=query,
            use_context=True,
        )
        results["with_context"].append(response_with["response"])

    # Test without context (zero-shot)
    for query in queries:
        prompt = zero_shot_template.format(question=query)
        response_without = rag_pipeline.llm.generate(question=prompt, context="")
        results["without_context"].append(response_without)

    # Calculate metrics
    consensus_with, agreements_with = calculate_consensus(
        results["with_context"],
        expert_responses,
    )
    consensus_without, agreements_without = calculate_consensus(
        results["without_context"],
        expert_responses,
    )

    # Calculate relevance scores
    relevance_with = [
        calculate_relevance(q, r, [])
        for q, r in zip(queries, results["with_context"], strict=False)
    ]
    relevance_without = [
        calculate_relevance(q, r, [])
        for q, r in zip(queries, results["without_context"], strict=False)
    ]

    return {
        "consensus_with_context": consensus_with,
        "consensus_without_context": consensus_without,
        "agreements_with_context": agreements_with,
        "agreements_without_context": agreements_without,
        "avg_relevance_with_context": sum(relevance_with) / len(relevance_with),
        "avg_relevance_without_context": sum(relevance_without) / len(relevance_without),
        "improvement_consensus": ((consensus_with - consensus_without) / consensus_without) * 100,
        "improvement_relevance": (
            (sum(relevance_with) - sum(relevance_without)) / sum(relevance_without)
        )
        * 100,
    }


if __name__ == "__main__":
    # Example usage
    queries = [
        "What should I expect in week 20 of pregnancy?",
        "Is it normal to feel tired during the first trimester?",
    ]
    contexts = [
        {"user_id": "user1", "current_week": 20},
        {"user_id": "user2", "current_week": 8},
    ]
    expert_responses = [
        "At week 20, your baby is about 6 inches long and may start moving...",
        "Fatigue is very common in the first trimester due to hormonal changes...",
    ]

    results = experiment_rq1(queries, contexts, expert_responses)
    print("RQ1 Results:", results)
