"""Prompt Templates.

Templates for context injection and health-related queries.
"""

from __future__ import annotations

from typing import Any


class PromptTemplate:
    """Base class for prompt templates."""

    def format(self, *args: Any, **kwargs: Any) -> str:
        """Format the template with provided variables."""
        raise NotImplementedError


class HealthPromptTemplate(PromptTemplate):
    """Prompt template for health informatics queries."""

    def format(
        self,
        question: str,
        user_context: dict,
        retrieved_docs: list[dict],
    ) -> str:
        """Format a health query with context and retrieved documents.

        Args:
            question: User's question
            user_context: User profile and health data
            retrieved_docs: Retrieved medical documents

        Returns:
            Formatted prompt string
        """
        prompt_parts = [
            "You are a helpful AI assistant for women's health and pregnancy tracking.",
            "Provide accurate, empathetic, and medically-informed responses.",
        ]

        # Add user context
        if user_context:
            prompt_parts.append("\nUser Context:")

            # 1. Profile
            profile = user_context.get("profile")
            if profile:
                if profile.get("name"):
                    prompt_parts.append(f"- User Name: {profile['name']}")
                if profile.get("avgCycleLength"):
                    prompt_parts.append(f"- Average Cycle Length: {profile['avgCycleLength']} days")
                if profile.get("avgPeriodLength"):
                    prompt_parts.append(
                        f"- Average Period Length: {profile['avgPeriodLength']} days"
                    )
            elif user_context.get("name"):
                prompt_parts.append(f"- User Name: {user_context['name']}")

            # 2. Pregnancy Status
            preg = user_context.get("pregnancyStatus")
            if preg:
                if preg.get("isActive"):
                    prompt_parts.append("- Pregnancy Status: Active")
                if preg.get("currentWeek"):
                    prompt_parts.append(f"- Current Week of Pregnancy: {preg['currentWeek']}")
                if preg.get("trimester"):
                    prompt_parts.append(f"- Trimester: {preg['trimester']}")
                if preg.get("dueDate"):
                    prompt_parts.append(f"- Expected Due Date: {preg['dueDate']}")
            else:
                if user_context.get("current_week"):
                    prompt_parts.append(f"- Pregnancy week: {user_context['current_week']}")
                if user_context.get("edd"):
                    prompt_parts.append(f"- Expected due date: {user_context['edd']}")

            # 3. Symptoms
            symptom_hist = user_context.get("symptomHistory")
            if symptom_hist:
                symptom_str_list = [
                    f"{s['type']} (severity: {s['severity']}) on {s['date']}" for s in symptom_hist
                ]
                prompt_parts.append(f"- Recent Symptoms: {', '.join(symptom_str_list)}")
            elif user_context.get("symptoms"):
                prompt_parts.append(f"- Current symptoms: {', '.join(user_context['symptoms'])}")

            # 4. Mood History
            mood_hist = user_context.get("moodHistory")
            if mood_hist:
                mood_str_list = [
                    f"{m['type']} (intensity: {m['intensity']}) on {m['date']}" for m in mood_hist
                ]
                prompt_parts.append(f"- Recent Mood History: {', '.join(mood_str_list)}")

            # 5. Cycle History
            cycle_hist = user_context.get("recentCycles")
            if cycle_hist:
                cycle_str_list = [
                    f"Start: {c['startDate']} to End: {c['endDate']} ({c['length']} days)"
                    for c in cycle_hist
                ]
                prompt_parts.append(f"- Recent Cycles: {', '.join(cycle_str_list)}")

        # Add retrieved documents
        if retrieved_docs:
            prompt_parts.append("\nRelevant Medical Information:")
            for i, doc in enumerate(retrieved_docs, 1):
                prompt_parts.append(f"{i}. {doc['content'][:300]}...")

        # Add user question
        prompt_parts.append(f"\nUser Question: {question}")
        prompt_parts.append("\nPlease provide a helpful response based on the context above.")

        return "\n".join(prompt_parts)


class ZeroShotTemplate(PromptTemplate):
    """Template for zero-shot prompting without context."""

    def format(self, question: str) -> str:
        """Format a zero-shot prompt."""
        return f"""You are a helpful AI assistant for women's health and pregnancy tracking.

User Question: {question}

Please provide a helpful response."""
