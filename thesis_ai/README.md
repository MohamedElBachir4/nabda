<div align="center">

# Nabda AI

**LLM-Driven Context Injection & RAG Frameworks for Personalized Reproductive Health Informatics**

[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/downloads/)
[![uv](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/astral-sh/uv/main/assets/badge/v0.json)](https://github.com/astral-sh/uv)
[![Ruff](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/astral-sh/ruff/main/assets/badge/v2.json)](https://github.com/astral-sh/ruff)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Code style: black](https://img.shields.io/badge/code%20style-black-000000.svg)](https://github.com/psf/black)

_Master's thesis research codebase — Kasdi Merbah University, Ouargla (2025–2026)_

</div>

---

## Overview

Nabda AI is the research codebase accompanying the Master's thesis:

> _Evaluating the Efficacy of LLM-Driven Context Injection and RAG Frameworks
> for Personalized Reproductive Health Informatics_

It implements an end-to-end Retrieval-Augmented Generation pipeline with dynamic context
injection from a Supabase-backed user profile (LMP, EDD, pregnancy week, symptoms, medical
history) and powers the AI features of the **Nabda** women's health tracking application.

## Features

- 🧠 **Pluggable LLM backends** — OpenAI and Anthropic adapters behind a single interface.
- 🔍 **Vector retrieval** — `sentence-transformers` embeddings with FAISS / Chroma backends.
- 🧩 **Context aggregation** — fuses user profile data with retrieved medical knowledge.
- 🔒 **RLS-secured data layer** — Supabase Row-Level Security with isolation tests.
- 📊 **Evaluation suite** — AUC, expert consensus, semantic relevance, security scoring.
- ⚙️ **Production-grade tooling** — `uv`, `ruff`, `mypy`, `pytest`, pre-commit, CI.
- 🖥️ **Rich CLI** — Typer-powered command-line interface with progress and tables.

## Project Layout

```
thesis_ai/
├── pyproject.toml             # Project metadata + uv-managed dependencies
├── uv.lock                    # Reproducible lockfile (committed)
├── Makefile                   # Common development tasks
├── mkdocs.yml                 # Documentation site config
├── .pre-commit-config.yaml    # Pre-commit hooks (ruff, mypy)
├── .github/workflows/ci.yml   # GitHub Actions CI pipeline
│
├── src/nabda_ai/              # Main package (src layout)
│   ├── __init__.py
│   ├── config.py              # Pydantic Settings (env + .env loading)
│   ├── logging.py             # Loguru-based structured logging
│   ├── cli.py                 # Typer CLI (`nabda-ai`)
│   ├── rag/                   # Retriever, embedder, pipeline
│   ├── llm/                   # LLM adapters and prompt templates
│   ├── data/                  # Supabase client, context aggregator
│   ├── evaluation/            # Metrics + benchmark suite
│   └── experiments/           # RQ1, RQ2, RQ3 research scripts
│
├── tests/                     # Pytest suite (unit + integration)
├── docs/                      # MkDocs Material documentation
├── notebooks/                 # Jupyter analysis notebooks
├── data/                      # raw / processed / embeddings
├── models/                    # Saved checkpoints
├── scripts/                   # Utility scripts
└── config/                    # YAML config + env.example
```

## Quick Start

### 1. Install [uv](https://docs.astral.sh/uv/)

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### 2. Install dependencies

```bash
uv sync --all-extras       # all extras: dev, notebook, docs
# or
uv sync                    # production only
```

### 3. Configure environment

```bash
cp config/env.example .env
# then edit .env with your API keys
```

### 4. Use the CLI

```bash
uv run nabda-ai --help
uv run nabda-ai config
uv run nabda-ai query "What should I expect in week 20?" --user-id test_user
uv run nabda-ai eval --experiment rq1
```

## Development Workflow

```bash
make setup          # full dev setup (deps + pre-commit hooks)
make check          # lint + typecheck + test
make format         # auto-format with ruff
make test           # pytest with coverage
make docs-serve     # serve docs at http://localhost:8000
```

| Task           | Tool                           |
| -------------- | ------------------------------ |
| Package mgmt   | [`uv`](https://docs.astral.sh/uv/) |
| Linting        | [`ruff`](https://docs.astral.sh/ruff/) |
| Formatting     | `ruff format`                  |
| Type checking  | [`mypy`](https://mypy.readthedocs.io/) |
| Testing        | [`pytest`](https://docs.pytest.org/) |
| Docs           | [`mkdocs-material`](https://squidfunk.github.io/mkdocs-material/) |
| Git hooks      | [`pre-commit`](https://pre-commit.com/) |
| CI             | GitHub Actions                 |

## Research Questions

| ID  | Question                                                            | Target Metric |
| --- | ------------------------------------------------------------------- | ------------- |
| RQ1 | Efficacy of context injection on LLM response quality               | Consensus ≥ 0.57 |
| RQ2 | RAG vs zero-shot prompting in accuracy and relevance                | AUC ≥ 0.94      |
| RQ3 | RLS-based isolation while enabling personalized context aggregation | Isolation = 1.0 |

Run any experiment:

```bash
make eval-rq1
make eval-rq2
make eval-rq3
```

## Citation

If you use this codebase in academic work, please cite the accompanying thesis:

```bibtex
@mastersthesis{nabda2026,
  title  = {Evaluating the Efficacy of LLM-Driven Context Injection and RAG
            Frameworks for Personalized Reproductive Health Informatics},
  author = {Thesis Author},
  school = {Kasdi Merbah University, Ouargla},
  year   = {2026},
  type   = {Master's Thesis},
}
```

## License

MIT — see [LICENSE](LICENSE).
