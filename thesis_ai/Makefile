.PHONY: help install dev sync lock test lint format typecheck clean run docs

PYTHON := python
UV := uv

help: ## Show this help message
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-15s\033[0m %s\n", $$1, $$2}'

install: ## Install project in production mode
	$(UV) sync --no-dev

dev: ## Install project with all dev dependencies
	$(UV) sync --all-extras

sync: ## Sync dependencies from lockfile
	$(UV) sync

lock: ## Update lockfile
	$(UV) lock

test: ## Run all tests with coverage
	$(UV) run pytest

test-unit: ## Run unit tests only
	$(UV) run pytest -m unit

test-integration: ## Run integration tests only
	$(UV) run pytest -m integration

lint: ## Run ruff linter
	$(UV) run ruff check src tests

format: ## Format code with ruff
	$(UV) run ruff format src tests
	$(UV) run ruff check --fix src tests

typecheck: ## Run mypy type checker
	$(UV) run mypy src

check: lint typecheck test ## Run all checks (lint, typecheck, test)

clean: ## Remove build artifacts and caches
	rm -rf build/ dist/ *.egg-info
	rm -rf .pytest_cache/ .ruff_cache/ .mypy_cache/ htmlcov/ .coverage coverage.xml
	find . -type d -name __pycache__ -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete

run: ## Run the CLI
	$(UV) run nabda-ai

eval-rq1: ## Run RQ1 experiment
	$(UV) run nabda-ai eval --experiment rq1

eval-rq2: ## Run RQ2 experiment
	$(UV) run nabda-ai eval --experiment rq2

eval-rq3: ## Run RQ3 experiment
	$(UV) run nabda-ai eval --experiment rq3

docs: ## Build documentation
	$(UV) run mkdocs build

docs-serve: ## Serve documentation locally
	$(UV) run mkdocs serve

notebook: ## Start JupyterLab
	$(UV) run jupyter lab

pre-commit: ## Install pre-commit hooks
	$(UV) run pre-commit install

setup: dev pre-commit ## Complete development setup
	@echo "✅ Development environment ready"
