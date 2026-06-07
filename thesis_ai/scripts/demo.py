"""End-to-end demo of nabda-ai components that do not require external APIs.

Exercises:
  1. EmbeddingGenerator   — sentence-transformers
  2. DocumentRetriever    — FAISS-style cosine similarity
  3. ContextAggregator    — prompt context formatting (no Supabase)
  4. Evaluation metrics   — consensus, relevance, AUC, security score
  5. BenchmarkSuite       — comparison with literature baselines
  6. DataPreprocessor     — text cleaning with Arabic support

Run with:
    uv run python scripts/demo.py
"""

from __future__ import annotations

from rich.console import Console
from rich.panel import Panel
from rich.table import Table

from nabda_ai import setup_logging
from nabda_ai.data.preprocessing import DataPreprocessor
from nabda_ai.evaluation.benchmarks import BenchmarkSuite
from nabda_ai.evaluation.metrics import (
    calculate_auc,
    calculate_consensus,
    calculate_relevance,
    calculate_security_score,
)
from nabda_ai.rag.embedder import EmbeddingGenerator
from nabda_ai.rag.retriever import DocumentRetriever

console = Console()


def section(title: str) -> None:
    """Print a styled section header."""
    console.print()
    console.print(Panel.fit(f"[bold cyan]{title}[/bold cyan]"))


def demo_embeddings_and_retrieval() -> None:
    """Demo: embed a small medical KB and retrieve top-k docs for a query."""
    section("1. Embeddings + Retrieval")

    documents = [
        {"id": "d1", "content": "Week 20 marks the halfway point of pregnancy."},
        {"id": "d2", "content": "An anatomy ultrasound is typically scheduled at 18-22 weeks."},
        {"id": "d3", "content": "Mild cramping during the first trimester is usually normal."},
        {"id": "d4", "content": "Folic acid supplementation reduces the risk of neural tube defects."},
        {"id": "d5", "content": "Regular prenatal exercise can improve maternal health outcomes."},
    ]
    query = "What ultrasound scan happens around week 20?"

    embedder = EmbeddingGenerator()
    doc_embeddings = embedder.embed_batch([d["content"] for d in documents])
    query_embedding = embedder.embed_text(query)

    retriever = DocumentRetriever()
    retriever.index_documents(documents, doc_embeddings)
    results = retriever.retrieve(query_embedding, top_k=3, threshold=0.3)

    console.print(f"[bold]Query:[/bold] {query}\n")
    table = Table(title="Top-3 retrieved documents")
    table.add_column("ID", style="cyan")
    table.add_column("Score", style="yellow")
    table.add_column("Content")
    for r in results:
        table.add_row(r["id"], f"{r['similarity_score']:.3f}", r["content"])
    console.print(table)


def demo_evaluation_metrics() -> None:
    """Demo: AUC, consensus, relevance, and security score."""
    section("2. Evaluation Metrics")

    # AUC
    predictions = [0.9, 0.8, 0.3, 0.2, 0.7, 0.1]
    labels = [1, 1, 0, 0, 1, 0]
    auc = calculate_auc(predictions, labels)
    console.print(f"[bold]AUC[/bold]: {auc:.3f}  (target ≥ 0.94)")

    # Consensus
    model_responses = [
        "Mild cramping at week 12 is usually normal but consult your doctor.",
        "Exercise is generally safe during pregnancy with doctor's approval.",
    ]
    expert_responses = [
        "Light cramping in the first trimester is typically harmless; contact your physician if severe.",
        "Most pregnant women can safely exercise after consulting their healthcare provider.",
    ]
    consensus, agreements = calculate_consensus(model_responses, expert_responses)
    console.print(
        f"[bold]Consensus[/bold]: {consensus:.2%} ({agreements}/{len(model_responses)} agreements)"
        f"  (target ≥ 57%)"
    )

    # Relevance
    relevance = calculate_relevance(
        query="Is exercise safe during pregnancy?",
        response="Yes, moderate exercise is generally safe and recommended during pregnancy.",
        retrieved_docs=["Regular prenatal exercise can improve maternal health outcomes."],
    )
    console.print(f"[bold]Relevance[/bold]: {relevance:.3f}")

    # Security
    accessed = [{"id": "rec1"}, {"id": "rec2"}]
    expected = [{"id": "rec1"}, {"id": "rec2"}]
    security = calculate_security_score("user_123", accessed, expected)
    console.print(f"[bold]Security score[/bold]: {security:.2f}  (1.0 = full RLS isolation)")


def demo_benchmarks() -> None:
    """Demo: benchmark suite comparing against literature."""
    section("3. Benchmark Suite")
    suite = BenchmarkSuite()
    df = suite.summary_table()
    table = Table(title="Comparison vs. Literature Baselines")
    for col in df.columns:
        table.add_column(col, style="cyan" if col == "Metric" else "yellow")
    for _, row in df.iterrows():
        table.add_row(*[str(row[c]) for c in df.columns])
    console.print(table)

    improvements_zero = suite.calculate_improvement_vs_zero_shot()
    console.print("[bold]Improvement vs Zero Shot:[/bold]")
    for metric, val in improvements_zero.items():
        console.print(f"  {metric}: {val}")

    improvements_rag = suite.calculate_rag_improvement()
    console.print("[bold]RAG Improvement vs LLM Only:[/bold]")
    for metric, val in improvements_rag.items():
        console.print(f"  {metric}: {val}")


def demo_preprocessing() -> None:
    """Demo: data preprocessing with Arabic text support."""
    section("4. Data Preprocessing (Arabic-aware)")
    pp = DataPreprocessor()

    samples = [
        "  Hello   World!  ",
        "  مرحبا   بالعالم!  ",
        "Week 20 — anatomy scan at 18-22 weeks.",
    ]
    for s in samples:
        console.print(f"  {s!r:<50} → {pp.clean_text(s)!r}")

    console.print(f"\nnormalize_weeks([0, 5, 42, 100]) = {pp.normalize_weeks([0, 5, 42, 100])}")
    console.print(
        "encode_symptoms(['nausea', 'fatigue', 'nausea']) = "
        f"{pp.encode_symptoms(['nausea', 'fatigue', 'nausea'])}"
    )


def main() -> None:
    """Run all demos."""
    setup_logging()
    console.print(
        Panel.fit(
            "[bold magenta]Nabda AI — End-to-End Demo[/bold magenta]\n"
            "[dim]Exercises local components (no external API keys required)[/dim]"
        )
    )
    demo_embeddings_and_retrieval()
    demo_evaluation_metrics()
    demo_benchmarks()
    demo_preprocessing()
    console.print()
    console.print(Panel.fit("[bold green]✅ Demo complete — all components working[/bold green]"))


if __name__ == "__main__":
    main()
