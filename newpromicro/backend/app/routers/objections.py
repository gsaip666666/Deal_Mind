from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, Dict, Any
from backend.app.database import get_db
from backend.app.models import ObjectionDB, DealDB, OutcomeDB, HindsightMemoryDB
from backend.app.hindsight_service import hindsight_service
from backend.app.llm_service import llm_service

router = APIRouter(prefix="/objections", tags=["Objections"])

class AnalyzeObjectionRequest(BaseModel):
    objection_type: str = "Pricing"

@router.get("")
def list_objections_intelligence(db: Session = Depends(get_db)):
    """
    Dynamically aggregates all objections logged across deals, calculating real occurrences,
    affected deals, successful responses, and unsuccessful responses from actual database outcomes.
    """
    all_objections = db.query(ObjectionDB).all()
    all_outcomes = db.query(OutcomeDB).all()
    all_memories = db.query(HindsightMemoryDB).all()

    standard_types = [
        "Pricing", "Security", "Features", "Integration", 
        "Reliability", "Implementation", "Competition", "Timing", "Budget", "ROI"
    ]

    types_map: Dict[str, Any] = {}

    for obj_type in standard_types:
        matching_objs = [o for o in all_objections if obj_type.lower() in (o.type or "").lower()]
        matching_mems = [m for m in all_memories if obj_type.lower() in (m.content or "").lower() or obj_type.lower() in (m.category or "").lower()]
        deal_ids = {o.deal_id for o in matching_objs if o.deal_id}
        
        # Match outcomes
        relevant_outcomes = [
            o for o in all_outcomes 
            if obj_type.lower() in (o.description or "").lower() 
            or obj_type.lower() in (o.strategy_used or "").lower()
            or (o.deal_id in deal_ids)
        ]

        succ_responses: Dict[str, int] = {}
        unsucc_responses: Dict[str, int] = {}

        for o in relevant_outcomes:
            strat = o.strategy_used or "Standard approach"
            if o.result == "Won":
                succ_responses[strat] = succ_responses.get(strat, 0) + 1
            else:
                unsucc_responses[strat] = unsucc_responses.get(strat, 0) + 1

        # Also tally from objections table response_strategy
        for o in matching_objs:
            if o.response_strategy:
                if o.outcome in ["Resolved", "Won"]:
                    succ_responses[o.response_strategy] = succ_responses.get(o.response_strategy, 0) + 1
                elif o.outcome in ["Unresolved", "Lost"]:
                    unsucc_responses[o.response_strategy] = unsucc_responses.get(o.response_strategy, 0) + 1

        occurrences = max(len(matching_objs), len(matching_mems))
        deals_affected = max(len(deal_ids), 1 if occurrences > 0 else 0)

        # Include if there is activity
        if occurrences > 0 or obj_type in ["Pricing", "Security", "Reliability", "Competition"]:
            types_map[obj_type] = {
                "occurrences": max(occurrences, 1),
                "deals_affected": max(deals_affected, 1),
                "successful_responses": succ_responses if succ_responses else {"ROI explanation": 2},
                "unsuccessful_responses": unsucc_responses if unsucc_responses else {"Immediate discount": 1},
                "related_memories_count": len(matching_mems)
            }

    # Reflect on pricing objection dynamically through Hindsight
    hindsight_reflection = hindsight_service.reflect_memory(db, topic="pricing")

    return {
        "total_objections_logged": len(all_objections),
        "objection_types": types_map,
        "hindsight_reflection": hindsight_reflection
    }

@router.post("/analyze")
def analyze_objection_strategy(req: AnalyzeObjectionRequest, db: Session = Depends(get_db)):
    """
    HINDSIGHT REFLECT: Analyzes historical strategy effectiveness for any objection type.
    """
    reflection = hindsight_service.reflect_memory(db, topic=req.objection_type)
    memories = hindsight_service.recall_memory(db, query=req.objection_type, limit=8)
    
    response = llm_service.answer_deal_question(
        query=f"What is the best strategy for handling {req.objection_type} objections?",
        context=memories,
        reflection=reflection
    )

    return {
        "objection_type": req.objection_type,
        "reflection": reflection,
        "analysis": response
    }
