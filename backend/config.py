import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):

    DATABASE_URL: str = os.getenv(
        "DATABASE_URL",
        "postgresql://postgres:Anwesha%40123@localhost:5432/Klaus"
    )

    GEMINI_API_KEY: str = os.getenv(
        "GEMINI_API_KEY",
        ""
    )

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        extra = "ignore"

settings = Settings()