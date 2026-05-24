"""Command-line interface for Nabda AI.

Usage:
    nabda-ai --help
    nabda-ai query "What should I expect in week 20?" --user-id user_123
    nabda-ai eval --experiment rq1
    nabda-ai version
"""

from __future__ import annotations

import typer
from rich.console import Console
from rich.table import Table

from . import __version__
from .config import get_settings
from .logging import setup_logging

app = typer.Typer(
    name="nabda-ai",
    help="LLM-Driven Context Injection & RAG for Reproductive Health Informatics.",
    no_args_is_help=True,
    add_completion=False,
)
console = Console()


@app.callback()
def main() -> None:
    """Initialize logging before any command runs."""
    setup_logging()


@app.command()
def version() -> None:
    """Print the current version."""
    console.print(f"[bold cyan]nabda-ai[/bold cyan] version [green]{__version__}[/green]")


@app.command()
def config() -> None:
    """Display the resolved configuration."""
    settings = get_settings()
    table = Table(title="Nabda AI Configuration", show_header=True)
    table.add_column("Setting", style="cyan")
    table.add_column("Value", style="green")

    table.add_row("LLM Provider", settings.models.llm_provider)
    table.add_row("LLM Model", settings.models.llm_model)
    table.add_row("Embedding Model", settings.models.embedding_model)
    table.add_row("RAG Top-K", str(settings.rag.top_k))
    table.add_row("Similarity Threshold", str(settings.rag.similarity_threshold))
    table.add_row("AUC Target", str(settings.evaluation.auc_target))
    table.add_row("Consensus Target", str(settings.evaluation.consensus_target))

    console.print(table)


@app.command()
def query(
    question: str = typer.Argument(..., help="The user's health-related question."),
    user_id: str = typer.Option("test_user", "--user-id", "-u", help="User identifier."),
    no_context: bool = typer.Option(False, "--no-context", help="Disable context injection."),
    top_k: int = typer.Option(5, "--top-k", "-k", help="Number of documents to retrieve."),
) -> None:
    """Send a query through the RAG pipeline."""
    from .rag.pipeline import RAGPipeline

    pipeline = RAGPipeline()
    result = pipeline.query(
        user_id=user_id,
        question=question,
        top_k=top_k,
        use_context=not no_context,
    )

    console.print(f"\n[bold cyan]Q:[/bold cyan] {question}")
    console.print(f"[bold green]A:[/bold green] {result['response']}\n")


@app.command()
def eval(
    experiment: str = typer.Option(
        "rq1",
        "--experiment",
        "-e",
        help="Experiment to run: rq1, rq2, or rq3.",
    ),
) -> None:
    """Run a research experiment."""
    console.print(f"[yellow]Running experiment:[/yellow] [bold]{experiment}[/bold]")
    if experiment == "rq1":
        from .experiments.rq1 import experiment_rq1  # noqa: F401

        console.print("[green]RQ1 runner ready. Provide data to execute.[/green]")
    elif experiment == "rq2":
        from .experiments.rq2 import experiment_rq2  # noqa: F401

        console.print("[green]RQ2 runner ready. Provide data to execute.[/green]")
    elif experiment == "rq3":
        from .experiments.rq3 import experiment_rq3  # noqa: F401

        console.print("[green]RQ3 runner ready. Provide data to execute.[/green]")
    else:
        console.print(f"[red]Unknown experiment: {experiment}[/red]")
        raise typer.Exit(code=1)


if __name__ == "__main__":
    app()
