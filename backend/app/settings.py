from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_name: str = "level-quiz-game-api"
    env: str = "dev"

    cors_allow_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    bank_source: str = "local"

    sheets_csv_url: str | None = None

    local_csv_path: str | None = None

    initial_lives: int = 3


def get_settings() -> Settings:
    return Settings()
