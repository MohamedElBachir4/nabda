<div align="center">

# Nabda AI 

**Evaluating the Efficacy of LLM-Driven Context Injection and RAG Frameworks for Personalized Reproductive Health Informatics**

[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/downloads/)
[![uv](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/astral-sh/uv/main/assets/badge/v0.json)](https://github.com/astral-sh/uv)
[![Ruff](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/astral-sh/ruff/main/assets/badge/v2.json)](https://github.com/astral-sh/ruff)
[![Pytest Coverage](https://img.shields.io/badge/coverage-95%25-success.svg)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

_Master's thesis research codebase — Kasdi Merbah University, Ouargla (2025–2026)_

</div>

---

## 📌 Overview

**Nabda AI** is the core research framework accompanying the Master's thesis on personalized reproductive health informatics. It addresses the **tracking-to-intelligence gap**—the inability of current applications to translate raw longitudinal data into actionable, personalized clinical guidance. 

The framework implements an end-to-end **Retrieval-Augmented Generation (RAG)** pipeline combined with **Context Injection**. By dynamically injecting user profiles (LMP, EDD, symptom histories, period logs) directly into the LLM prompt context alongside grounded medical literature (WHO/ACOG guidelines), Nabda bridges the gap between static health tracking and proactive AI decision support.

## 🚀 Key Features

- **Dynamic Context Aggregation** — Safely fuses up to 82 rows of longitudinal health data (cycles, moods, symptoms) into the prompt context via a strict hierarchical architecture.
- **Clinical RAG Pipeline** — Enforces a `top_k=3` cosine similarity retrieval over embedded obstetrics and gynecology guidelines, grounding LLM outputs to prevent hallucinations.
- **Ethical AI & Safety** — Implements mandatory medical disclaimers, triage heuristics, and emergency escalation instructions into the `HealthPromptTemplate`.
- **Zero-Trust Data Layer** — Connects to a Supabase backend utilizing strict **Row-Level Security (RLS)** to guarantee cross-user data isolation at the database level.
- **Empirical Evaluation Suite** — Contains fully mocked, reproducible unit tests and experiment runners for evaluating clinical accuracy, hallucination reduction, and algorithmic bias.
- **Production-Grade Infrastructure** — Built on modern Python standards utilizing `uv`, `ruff`, `pytest`, `mypy`, and structured logging.

---

## 📊 Experimental Results (Thesis Replication)

This repository includes the exact evaluation scripts used to generate the quantitative results presented in Chapter 6 (Results and Discussion) of the thesis.

| ID | Research Focus | Evaluation Protocol | Thesis Result |
| :--- | :--- | :--- | :--- |
| **RQ1** | Context Injection Efficacy | 49 scenarios across 4 categories (A/B testing) | **98.0% accuracy** (+43pp improvement over zero-shot) |
| **RQ2** | RAG Clinical Accuracy | 5 WHO/ACOG categories evaluated against a 3-criterion clinical rubric | **15/15 score (100%)** (vs 9/15 for LLM-only) |
| **RQ3** | RLS Security Validation | 7 targeted isolation test cases under high-frequency injection | **7/7 passed (0 cross-user data leakage)** |
| **Bias** | Fairness Assessment | Qualitative assessment using 3 distinct synthetic demographic personas | Passed (responses adapted only to health data, not demographics) |

Run the experimental suite directly via the CLI or standard Makefile commands:
```bash
make eval-rq1
make eval-rq2
make eval-rq3
```

---

## 🏗️ Project Architecture

```text
thesis_ai/
├── pyproject.toml             # Project configuration and dependencies (uv managed)
├── Makefile                   # Common development shortcuts
├── src/nabda_ai/              # Core python package
│   ├── config.py              # Environment configuration & settings
│   ├── data/                  # Supabase clients & ContextAggregator
│   ├── rag/                   # RAG Pipeline, Embedder, and Retriever
│   ├── llm/                   # Prompts, medical disclaimers, and LLM interfaces
│   ├── evaluation/            # Benchmarks against recent literature targets
│   └── experiments/           # Formal test runners for RQ1, RQ2, RQ3, and Bias
├── tests/                     # Comprehensive pytest suite (fully mocked)
│   ├── unit/                  # Unit tests covering architecture and evaluation logic
│   └── integration/           # Pipeline component integration tests
└── scripts/                   # Auxiliary utility scripts
```

---

## ⚙️ Quick Start

### 1. Install `uv`
This project uses Astral's ultra-fast [uv](https://docs.astral.sh/uv/) package manager.
```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### 2. Install Dependencies
```bash
# Sync the virtual environment (production + dev dependencies)
uv sync --all-extras
```

### 3. Environment Configuration
```bash
cp config/env.example .env
# Edit .env with your specific API keys (e.g., OPENAI_API_KEY, SUPABASE_URL)
```

### 4. Run the Pipeline
```bash
# Execute standard pipeline request
uv run nabda-ai query "I feel exhausted before my period, is that normal?" --user-id test_user

# Run the complete test suite
uv run pytest tests/unit/ -v
```

---

## 🛠️ Development Workflow

The project is configured with strict quality assurance tooling:

| Tool | Purpose | Command Shortcut |
| :--- | :--- | :--- |
| **uv** | Dependency resolution | `uv sync` |
| **ruff** | Fast linting and formatting | `make format` |
| **mypy** | Static type checking | `make check` |
| **pytest** | Unit and integration testing | `make test` |

```bash
# Run all formatters, linters, and tests
make check
make test
```

---

## 🎓 Citation

If you build upon this codebase or utilize the prompt injection architecture in academic work, please cite the accompanying thesis:

```bibtex
@mastersthesis{mehiri2026nabda,
  title  = {Evaluating the Efficacy of LLM-Driven Context Injection and RAG Frameworks for Personalized Reproductive Health Informatics},
  author = {Oussama Mehiri},
  school = {Kasdi Merbah University, Ouargla},
  year   = {2026},
  type   = {Master's Thesis},
}
```

## 📄 License
This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
