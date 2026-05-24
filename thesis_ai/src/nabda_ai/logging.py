"""Structured logging setup using Loguru."""

from __future__ import annotations

import sys
from typing import TYPE_CHECKING

from loguru import logger

from .config import get_settings

if TYPE_CHECKING:
    from pathlib import Path


def setup_logging(log_file: Path | None = None) -> None:
    """Configure global logger with console and optional file sink."""
    settings = get_settings()
    logger.remove()

    logger.add(
        sys.stderr,
        level=settings.log_level,
        format=(
            "<green>{time:YYYY-MM-DD HH:mm:ss}</green> | "
            "<level>{level: <8}</level> | "
            "<cyan>{name}</cyan>:<cyan>{function}</cyan>:<cyan>{line}</cyan> - "
            "<level>{message}</level>"
        ),
        colorize=True,
    )

    if log_file:
        logger.add(
            log_file,
            level=settings.log_level,
            rotation="10 MB",
            retention="30 days",
            compression="zip",
        )


__all__ = ["logger", "setup_logging"]
