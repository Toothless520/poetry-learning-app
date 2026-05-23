import os
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    anthropic_base_url: str = os.environ.get(
        "ANTHROPIC_BASE_URL", "https://api.deepseek.com/anthropic"
    )
    anthropic_auth_token: str = os.environ.get("ANTHROPIC_AUTH_TOKEN", "")
    anthropic_model: str = os.environ.get("ANTHROPIC_MODEL", "deepseek-v4-pro[1m]")
    database_url: str = "sqlite+aiosqlite:///./poetry_app.db"
    secret_key: str = os.environ.get("SECRET_KEY", "poetry-secret-key-change-me")

    model_config = {"env_file": ".env", "extra": "ignore"}


settings = Settings()
