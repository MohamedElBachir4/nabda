# Nabda AI

**LLM-Driven Context Injection & RAG Frameworks for Personalized Reproductive Health Informatics**

A Python research codebase accompanying the Master's thesis at Kasdi Merbah University, Ouargla.

## Overview

This project implements and evaluates a Retrieval-Augmented Generation (RAG) pipeline with dynamic
context injection for personalized reproductive health queries. It powers the AI features of the
**Nabda** women's health tracking platform.

## Key Components

- **RAG Pipeline** — end-to-end retrieval + generation with optional re-ranking.
- **Context Aggregator** — fuses user profile (LMP, EDD, week, symptoms) with retrieved knowledge.
- **LLM Adapters** — pluggable OpenAI and Anthropic backends.
- **Secure Data Layer** — Supabase with Row-Level Security (RLS) for tenant isolation.
- **Evaluation Suite** — AUC, expert-consensus, semantic relevance, and security scoring.

## Research Questions

| ID  | Question                                                                       |
| --- | ------------------------------------------------------------------------------ |
| RQ1 | How effective is context injection in improving LLM response quality?          |
| RQ2 | How does RAG compare to zero-shot prompting in accuracy and relevance?         |
| RQ3 | Does the RLS-based data model preserve isolation while enabling aggregation?   |

## Quick Start

```bash
uv sync --all-extras
uv run nabda-ai version
uv run nabda-ai query "What should I expect in week 20?" --user-id test
```
