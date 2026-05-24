# Getting Started

## Prerequisites

- Python 3.11+
- [uv](https://docs.astral.sh/uv/) package manager
- A Supabase project (for RLS experiments)
- API keys for OpenAI and/or Anthropic

## Installation

```bash
# Install uv (if not already installed)
curl -LsSf https://astral.sh/uv/install.sh | sh

# Clone and enter the project
cd thesis_ai

# Install all dependencies including dev tools
uv sync --all-extras
```

## Configuration

Copy the example environment file and fill in your secrets:

```bash
cp config/env.example .env
```

Edit `.env`:

```env
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_KEY=eyJhbG...
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
```

## Common Commands

```bash
make help          # show all available targets
make dev           # install with dev extras
make test          # run pytest with coverage
make lint          # ruff lint
make format        # ruff format + autofix
make typecheck     # mypy
make check         # lint + typecheck + test
make eval-rq1      # run RQ1 experiment
make docs-serve    # serve documentation locally
```

## CLI Usage

```bash
uv run nabda-ai --help
uv run nabda-ai config
uv run nabda-ai query "Is mild cramping normal at week 12?" -u user_42
uv run nabda-ai eval --experiment rq2
```
