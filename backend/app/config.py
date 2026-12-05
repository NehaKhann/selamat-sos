import secrets
from functools import lru_cache
from typing import Literal

from pydantic import Field, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore", hide_input_in_errors=True)
    app_env: Literal["development", "production"] = "development"
    database_url: str = "sqlite:///./selamat.db"
    groq_api_key: str = ""
    groq_chat_model: str = "openai/gpt-oss-20b"
    groq_whisper_model: str = "whisper-large-v3-turbo"
    mock_ai: bool = True
    jwt_secret: str = ""
    jwt_expiry_minutes: int = Field(60, ge=5, le=240)
    demo_dispatcher_username: str = "dispatcher"
    demo_dispatcher_password: str = ""
    cors_allowed_origins: str = "http://127.0.0.1:5173,http://localhost:5173"
    max_audio_size_mb: int = Field(2, ge=1, le=2)
    max_photo_size_mb: int = Field(5, ge=1, le=10)
    photo_retention_hours: int = Field(24, ge=1, le=168)
    weather_api_base_url: str = "https://api.data.gov.my"
    weather_timeout_seconds: float = Field(5.0, ge=1, le=15)
    weather_forecast_cache_seconds: int = Field(900, ge=30, le=3600)
    weather_warning_cache_seconds: int = Field(120, ge=15, le=900)
    data_retention_hours: int = Field(24, ge=1, le=168)
    demo_mode: bool = True

    @model_validator(mode="after")
    def validate_production(self):
        if not self.demo_mode:
            raise ValueError("This prototype only supports fictional demonstration data.")
        if self.database_url.startswith("postgresql://"):
            self.database_url = self.database_url.replace("postgresql://", "postgresql+psycopg://", 1)
        if self.app_env == "production":
            if len(self.jwt_secret) < 32 or len(self.demo_dispatcher_password) < 16:
                raise ValueError("Production needs an explicit JWT secret and dispatcher password.")
            if not self.database_url.startswith("postgresql+psycopg://"):
                raise ValueError("Production needs PostgreSQL.")
            if not self.origins or not all(origin.startswith("https://") and "*" not in origin for origin in self.origins):
                raise ValueError("Production needs explicit HTTPS frontend origins.")
        elif not self.jwt_secret:
            self.jwt_secret = secrets.token_urlsafe(48)
        return self

    @property
    def origins(self):
        return [origin.strip() for origin in self.cors_allowed_origins.split(",") if origin.strip()]


@lru_cache
def settings():
    return Settings()
