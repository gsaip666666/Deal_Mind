from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional
from backend.app.database import get_db
from backend.app.config import settings
from backend.app.seed_data import seed_database

router = APIRouter(prefix="/settings", tags=["Settings"])

class ConfigUpdateRequest(BaseModel):
    groq_api_key: Optional[str] = None
    hindsight_api_key: Optional[str] = None
    llm_model: Optional[str] = None

@router.get("")
def get_system_settings(db: Session = Depends(get_db)):
    return {
        "project_name": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "llm_model": settings.DEFAULT_LLM_MODEL,
        "fallback_llm_model": settings.FALLBACK_LLM_MODEL,
        "groq_configured": bool(settings.GROQ_API_KEY),
        "hindsight_configured": bool(settings.HINDSIGHT_API_KEY),
        "use_local_hindsight": settings.USE_LOCAL_HINDSIGHT,
        "database_type": "PostgreSQL / SQLite",
        "database_url": settings.DATABASE_URL.split("@")[-1] if "@" in settings.DATABASE_URL else "Local SQLite Engine"
    }

@router.post("/config")
def update_system_config(req: ConfigUpdateRequest):
    if req.groq_api_key is not None:
        settings.GROQ_API_KEY = req.groq_api_key
    if req.hindsight_api_key is not None:
        settings.HINDSIGHT_API_KEY = req.hindsight_api_key
    if req.llm_model is not None:
        settings.DEFAULT_LLM_MODEL = req.llm_model

    return {
        "status": "success",
        "message": "Configuration updated successfully.",
        "groq_configured": bool(settings.GROQ_API_KEY),
        "hindsight_configured": bool(settings.HINDSIGHT_API_KEY),
        "llm_model": settings.DEFAULT_LLM_MODEL
    }

@router.post("/seed-reset")
def reset_and_seed_data(db: Session = Depends(get_db)):
    """
    Resets and seeds database with 200+ memories, 20 accounts, 30 deals, etc.
    """
    res = seed_database(db, force_reset=True)
    return {
        "status": "success",
        "message": "Database reset and seeded with full dataset & persistent Hindsight memories.",
        "details": res
    }
