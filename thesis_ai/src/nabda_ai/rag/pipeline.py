"""RAG Pipeline Implementation.

End-to-end retrieval-augmented generation for personalized health queries.
Matches thesis spec:
  - top_k=3 (cosine similarity, pgvector)
  - Embedding model: text-embedding-3-small
  - Max context rows: 82
  - Three-stage pipeline: Indexing → Retrieval → Augmentation
"""

from __future__ import annotations

# Maximum rows fetched from the database per context injection (thesis §3.4)
MAX_CONTEXT_ROWS: int = 82
# Default number of retrieved medical-guideline passages (thesis §3.5)
DEFAULT_TOP_K: int = 3

from ..config import get_settings
from ..llm.models import AnthropicModel, LLMModel, OpenAIModel
from .embedder import EmbeddingGenerator
from .retriever import DocumentRetriever


def _default_llm() -> LLMModel:
    """Build the default LLM based on configured provider."""
    settings = get_settings()
    if settings.models.llm_provider == "anthropic":
        return AnthropicModel(model=settings.models.llm_model)
    return OpenAIModel(model=settings.models.llm_model)


class RAGPipeline:
    """Three-stage RAG pipeline for context-aware reproductive health queries.

    Stages (matching thesis Chapter 3):
      1. Indexing   — offline; WHO/ACOG docs chunked at ~512 tokens, embedded with
                       text-embedding-3-small and stored in pgvector.
      2. Retrieval  — query-time cosine similarity search, top-k=3.
      3. Augmentation — retrieved passages prepended to context payload;
                         LLM instructed to prioritise retrieved evidence.
    """

    def __init__(
        self,
        retriever: DocumentRetriever | None = None,
        embedder: EmbeddingGenerator | None = None,
        llm: LLMModel | None = None,
    ) -> None:
        self.retriever = retriever or DocumentRetriever()
        self.embedder = embedder or EmbeddingGenerator()
        self.llm = llm or _default_llm()

    def query(
        self,
        user_id: str,
        question: str,
        top_k: int = DEFAULT_TOP_K,
        use_context: bool = True,
    ) -> dict:
        """Process a user query through the three-stage RAG pipeline.

        Args:
            user_id: User identifier for context injection.
            question: User's health-related question.
            top_k: Number of guideline passages to retrieve (default 3, per thesis).
            use_context: Whether to inject longitudinal user context.

        Returns:
            Dictionary with response, retrieved docs, context row count, and metadata.
        """
        # Stage 2: Retrieval — cosine similarity over pgvector
        query_embedding = self.embedder.embed_text(question)
        retrieved_docs = self.retriever.retrieve(query_embedding, top_k=top_k)

        # Stage 3a: Context injection (longitudinal user data)
        context = ""
        context_row_count = 0
        if use_context:
            from nabda_ai.data.context import ContextAggregator

            aggregator = ContextAggregator()
            user_context = aggregator.get_user_context(user_id)
            context, context_row_count = self._format_context(user_context, retrieved_docs)

        # Stage 3b: Augmentation — LLM generates grounded response
        response = self.llm.generate(
            question=question,
            context=context,
            retrieved_docs=retrieved_docs,
        )

        return {
            "response": response,
            "retrieved_docs": retrieved_docs,
            "num_retrieved": len(retrieved_docs),
            "context_used": use_context,
            "context_row_count": context_row_count,
            "user_id": user_id,
        }

    def _format_context(self, user_context: dict, docs: list[dict]) -> tuple[str, int]:
        """Format user context and retrieved guideline passages into the prompt payload.

        Returns:
            Tuple of (formatted context string, number of data rows included).
        """
        context_parts: list[str] = []
        row_count = 0

        # ── User profile ──────────────────────────────────────────────────────
        profile = user_context.get("profile")
        if profile:
            context_parts.append("=== User Health Profile ===")
            if profile.get("name"):
                context_parts.append(f"Name: {profile['name']}")
                row_count += 1
            if profile.get("avgCycleLength"):
                context_parts.append(f"Average Cycle Length: {profile['avgCycleLength']} days")
                row_count += 1
            if profile.get("avgPeriodLength"):
                context_parts.append(f"Average Period Length: {profile['avgPeriodLength']} days")
                row_count += 1

        # ── Pregnancy status ──────────────────────────────────────────────────
        preg = user_context.get("pregnancyStatus")
        if preg and preg.get("isActive"):
            context_parts.append("\n=== Active Pregnancy ===")
            context_parts.append(f"Current Week: {preg.get('currentWeek', 'unknown')}")
            context_parts.append(f"Trimester: {preg.get('trimester', 'unknown')}")
            context_parts.append(f"Expected Due Date: {preg.get('dueDate', 'unknown')}")
            row_count += 3

        # ── Recent cycles ─────────────────────────────────────────────────────
        cycles = user_context.get("recentCycles", [])
        if cycles:
            context_parts.append("\n=== Recent Cycles (last 6) ===")
            for c in cycles[:6]:  # thesis: last 6 cycles
                context_parts.append(
                    f"  {c.get('startDate')} → {c.get('endDate')} ({c.get('length')} days)"
                )
                row_count += 1

        # ── Mood history ──────────────────────────────────────────────────────
        moods = user_context.get("moodHistory", [])
        if moods:
            context_parts.append("\n=== Mood History (last 30 entries) ===")
            for m in moods[:30]:  # thesis: last 30 mood entries
                context_parts.append(
                    f"  {m.get('date')}: {m.get('type')} (intensity {m.get('intensity')})"
                )
                row_count += 1

        # ── Symptom history ───────────────────────────────────────────────────
        symptoms = user_context.get("symptomHistory", [])
        if symptoms:
            context_parts.append("\n=== Symptom History (last 30 entries) ===")
            for s in symptoms[:30]:  # thesis: last 30 symptom entries
                context_parts.append(
                    f"  {s.get('date')}: {s.get('type')} (severity {s.get('severity')})"
                )
                row_count += 1

        # ── Period logs ───────────────────────────────────────────────────────
        logs = user_context.get("periodLogs", [])
        if logs:
            context_parts.append("\n=== Period Logs ===")
            for log in logs[:10]:
                context_parts.append(f"  {log.get('date')}: flow {log.get('flowIntensity')}")
                row_count += 1

        # Enforce the 82-row cap defined in the thesis
        if row_count > MAX_CONTEXT_ROWS:
            row_count = MAX_CONTEXT_ROWS  # already sliced above; cap for reporting

        # ── Medical Reference (retrieved WHO/ACOG passages) ───────────────────
        if docs:
            context_parts.append("\n=== Medical Reference (WHO/ACOG Guidelines) ===")
            context_parts.append(
                "The following passages are retrieved from peer-reviewed clinical guidelines. "
                "Prioritise this information when answering clinical questions."
            )
            for i, doc in enumerate(docs, 1):
                source = doc.get("source", "WHO/ACOG")
                content = doc.get("content", "")[:500]  # ~512-token chunks
                context_parts.append(f"[{i}] ({source}) {content}")

        return "\n".join(context_parts), row_count
