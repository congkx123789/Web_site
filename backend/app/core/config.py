from pydantic_settings import BaseSettings
from typing import Optional
import os
from dotenv import load_dotenv

load_dotenv()

class Settings(BaseSettings):
    PROJECT_NAME: str = os.getenv("PROJECT_NAME", "ClassicModels Pro")
    API_V1_STR: str = "/api/v1"
    DATABASE_URL: Optional[str] = os.getenv("DATABASE_URL")
    GOOGLE_API_KEY: Optional[str] = os.getenv("GOOGLE_API_KEY")

    class Config:
        case_sensitive = True

settings = Settings()
