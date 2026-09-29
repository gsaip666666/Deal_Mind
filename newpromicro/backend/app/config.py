import os

try:
    from pydantic_settings import BaseSettings
except ImportError:
    class BaseSettings:
        pass

class Settings:
    PROJECT_NAME: str = "DealMind — Self-Learning Deal Intelligence Agent"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Database (Default: SQLite local, PostgreSQL / Supabase supported)
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./dealmind.db")
    
    # AI & LLM Provider (Groq)
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")
    GROQ_BASE_URL: str = os.getenv("GROQ_BASE_URL", "https://api.groq.com/openai/v1")
    DEFAULT_LLM_MODEL: str = os.getenv("LLM_MODEL", "openai/gpt-oss-120b")
    FALLBACK_LLM_MODEL: str = os.getenv("FALLBACK_LLM_MODEL", "qwen/qwen3-32b")
    
    # Hindsight Memory Engine
    HINDSIGHT_API_URL: str = os.getenv("HINDSIGHT_API_URL", os.getenv("HINDSIGHT_BASE_URL", "https://api.hindsight.ai/v1"))
    HINDSIGHT_BASE_URL: str = HINDSIGHT_API_URL
    HINDSIGHT_API_KEY: str = os.getenv("HINDSIGHT_API_KEY", "")
    HINDSIGHT_BANK_ID: str = os.getenv("HINDSIGHT_BANK_ID", "dealmind_bank")
    USE_LOCAL_HINDSIGHT: bool = os.getenv("USE_LOCAL_HINDSIGHT", "false").lower() == "true"
    
    # Security
    SECRET_KEY: str = os.getenv("SECRET_KEY", "dealmind_super_secret_key_2026")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7 # 7 days

settings = Settings()
