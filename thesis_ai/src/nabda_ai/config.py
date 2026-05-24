"""Centralized configuration management using Pydantic Settings."""

from __future__ import annotations

from functools import lru_cache
from pathlib import Path
from typing import Literal

from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict

PROJECT_ROOT = Path(__file__).resolve().parents[2]


class ModelSettings(BaseSettings):
    """LLM and embedding model configuration."""

    embedding_model: str = "all-MiniLM-L6-v2"
    embedding_dim: int = 384
    embedding_batch_size: int = 32

    llm_provider: Literal["openai", "anthropic"] = "openai"
    llm_model: str = "gpt-4o-mini"
    llm_temperature: float = 0.7
    llm_max_tokens: int = 1024


class RAGSettings(BaseSettings):
    """RAG pipeline configuration."""

    top_k: int = 5
    similarity_threshold: float = 0.7
    use_context: bool = True
    rerank: bool = False


class DatabaseSettings(BaseSettings):
    """Supabase / database configuration."""

    supabase_url: str = Field(default="", validation_alias="SUPABASE_URL")
    supabase_key: SecretStr = Field(default=SecretStr(""), validation_alias="SUPABASE_KEY")
    supabase_service_role_key: SecretStr | None = Field(
        default=None,
        validation_alias="SUPABASE_SERVICE_ROLE_KEY",
    )


class EvaluationSettings(BaseSettings):
    """Evaluation targets and thresholds."""

    consensus_threshold: float = 0.7
    auc_target: float = 0.94
    consensus_target: float = 0.57


class Settings(BaseSettings):
    """Top-level application settings."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        env_nested_delimiter="__",
        case_sensitive=False,
        extra="ignore",
    )

    project_root: Path = PROJECT_ROOT
    data_dir: Path = PROJECT_ROOT / "data"
    models_dir: Path = PROJECT_ROOT / "models"
    log_level: Literal["DEBUG", "INFO", "WARNING", "ERROR"] = "INFO"

    openai_api_key: SecretStr | None = Field(default=None, validation_alias="OPENAI_API_KEY")
    anthropic_api_key: SecretStr | None = Field(default=None, validation_alias="ANTHROPIC_API_KEY")

    models: ModelSettings = Field(default_factory=ModelSettings)
    rag: RAGSettings = Field(default_factory=RAGSettings)
    database: DatabaseSettings = Field(default_factory=DatabaseSettings)
    evaluation: EvaluationSettings = Field(default_factory=EvaluationSettings)


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Return cached application settings."""
    return Settings()
