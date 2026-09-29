from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, Dict, Any, List
from backend.app.database import get_db
from backend.app.hindsight_service import hindsight_service
from backend.app.llm_service import llm_service
from backend.app.models import DealDB, ObjectionDB

router = APIRouter(tags=["Hindsight & AI Engine"])

class ObjectionStrategyRequest(BaseModel):
    objection_type: str = "Pricing"
    deal_id: Optional[int] = 1

@router.get("/hindsight/status")
@router.get("/api/hindsight/status")
def get_hindsight_status(db: Session = Depends(get_db)):
    """
    Returns live Hindsight connection status (connected vs offline).
    Displays memories count, last retained timestamp, and connection health.
    """
    return hindsight_service.get_status(db)

@router.get("/memory-activity")
@router.get("/api/memory-activity")
def get_memory_activity(db: Session = Depends(get_db)):
    """
    Dynamically computes real memory metrics for the dashboard activity panel.
    """
    return hindsight_service.get_memory_activity(db)

@router.post("/ai/objection-strategy")
@router.post("/api/ai/objection-strategy")
def get_objection_strategy(req: ObjectionStrategyRequest, db: Session = Depends(get_db)):
    """
    Synthesizes real objection handling strategy from Hindsight reflection and recalled memories.
    """
    reflection = hindsight_service.reflect_memory(db, topic=req.objection_type, deal_id=req.deal_id)
    memories = hindsight_service.recall_memory(db, query=req.objection_type, limit=8)
    response = llm_service.answer_deal_question(
        query=f"How should I handle this {req.objection_type} objection?",
        context=memories,
        reflection=reflection
    )
    return {
        "status": "success",
        "objection_type": req.objection_type,
        "reflection": reflection,
        "strategy_response": response
    }

@router.get("/ai/similar-deals/{deal_id}")
@router.get("/api/ai/similar-deals/{deal_id}")
def get_ai_similar_deals(deal_id: int, db: Session = Depends(get_db)):
    """
    Finds historically similar deals using Hindsight memory & multi-factor scoring.
    """
    deal = db.query(DealDB).filter(DealDB.id == deal_id).first()
    if not deal:
        raise HTTPException(status_code=404, detail="Deal not found")

    similar = hindsight_service.get_similar_deals(db, deal_id)
    reflection = hindsight_service.reflect_memory(db, topic="pricing", deal_id=deal_id)

    return {
        "deal_id": deal_id,
        "deal_name": deal.name,
        "similar_deals": similar,
        "reflection": reflection
    }
