import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from backend.app.database import get_db
from backend.app.models import DealDB, AccountDB, MeetingDB, ObjectionDB, CommitmentDB, ContactDB, OutcomeDB, HindsightMemoryDB, OutcomeRecordRequest
from backend.app.hindsight_service import hindsight_service
from backend.app.llm_service import llm_service

router = APIRouter(prefix="/deals", tags=["Deals"])

class DealAutopsyRequest(BaseModel):
    main_objection: str = "Pricing"
    strategy_used: str = "ROI justification"
    outcome: str = "Won" # Won or Lost
    influencing_factors: str = "Quantified annual ROI and multi-year price lock"
    remember: str = "ROI-based explanation was effective for enterprise pricing objection"

@router.get("")
def list_deals(db: Session = Depends(get_db)):
    deals = db.query(DealDB).all()
    
    stages = ["Lead", "Qualified", "Discovery", "Proposal", "Negotiation", "Closed Won", "Closed Lost"]
    kanban = {stage: [] for stage in stages}
    
    total_pipeline = 0.0
    active_count = 0
    at_risk_count = 0
    deal_list = []

    for d in deals:
        account = db.query(AccountDB).filter(AccountDB.id == d.account_id).first()
        deal_dict = {
            "id": d.id,
            "name": d.name,
            "value": d.value,
            "currency": d.currency,
            "stage": d.stage,
            "probability": d.probability,
            "expected_close_date": d.expected_close_date,
            "owner_name": d.owner_name,
            "health": d.health,
            "signals": json.loads(d.signals) if d.signals else [],
            "account_id": d.account_id,
            "account_name": account.name if account else "Acme Corporation",
            "last_activity": d.last_activity
        }
        
        if d.stage in kanban:
            kanban[d.stage].append(deal_dict)
            
        if d.stage not in ["Closed Won", "Closed Lost"]:
            active_count += 1
            total_pipeline += (d.value or 0)
            if d.health == "At Risk":
                at_risk_count += 1
                
        deal_list.append(deal_dict)

    return {
        "total_deals": len(deals),
        "active_deals": active_count,
        "total_pipeline": total_pipeline,
        "at_risk_count": at_risk_count,
        "kanban": kanban,
        "deals": deal_list
    }

@router.get("/{deal_id}")
def get_deal_detail(deal_id: int, db: Session = Depends(get_db)):
    deal = db.query(DealDB).filter(DealDB.id == deal_id).first()
    if not deal:
        raise HTTPException(status_code=404, detail="Deal not found")
        
    account = db.query(AccountDB).filter(AccountDB.id == deal.account_id).first()
    meetings = db.query(MeetingDB).filter(MeetingDB.deal_id == deal_id).all()
    objections = db.query(ObjectionDB).filter(ObjectionDB.deal_id == deal_id).all()
    commitments = db.query(CommitmentDB).filter(CommitmentDB.deal_id == deal_id).all()
    contacts = db.query(ContactDB).filter(ContactDB.account_id == deal.account_id).all()
    
    memories = hindsight_service.recall_memory(db, deal_id=deal_id, account_id=deal.account_id, limit=20)
    
    # Generate Timeline events
    timeline = hindsight_service.get_deal_learning_timeline(db, deal_id)
    
    # Learned lessons for this deal
    learned_mems = [m for m in memories if m["category"] in ["LESSON", "OUTCOME", "STRATEGY"]]

    # Deal risks
    risks = []
    if objections:
        risks.append({"level": "High", "text": f"{len(objections)} objection(s) noted during discussions"})
    if any("competitor" in m["category"].lower() for m in memories):
        risks.append({"level": "High", "text": "Competitor mentioned in recent technical evaluation"})
    if commitments:
        risks.append({"level": "Medium", "text": f"{len(commitments)} open commitment(s) pending"})
    if not risks:
        risks.append({"level": "Low", "text": "Deal proceeding according to schedule"})

    return {
        "deal": {
            "id": deal.id,
            "name": deal.name,
            "value": deal.value,
            "currency": deal.currency,
            "stage": deal.stage,
            "probability": deal.probability,
            "expected_close_date": deal.expected_close_date,
            "owner_name": deal.owner_name,
            "health": deal.health,
            "signals": json.loads(deal.signals) if deal.signals else [],
            "account_id": deal.account_id,
            "account_name": account.name if account else "Acme Corporation"
        },
        "stakeholders": [
            {
                "id": c.id,
                "name": c.name,
                "role": c.role,
                "influence": c.influence,
                "primary_concern": c.primary_concern
            } for c in contacts
        ],
        "meetings": [
            {
                "id": m.id,
                "title": m.title,
                "date": m.date,
                "summary": m.summary,
                "outcome": m.outcome
            } for m in meetings
        ],
        "objections": [
            {
                "id": o.id,
                "type": o.type,
                "description": o.description,
                "response_strategy": o.response_strategy,
                "outcome": o.outcome
            } for o in objections
        ],
        "commitments": [
            {
                "id": c.id,
                "title": c.title,
                "owner": c.owner,
                "due_date": c.due_date,
                "status": c.status
            } for c in commitments
        ],
        "memories": memories,
        "timeline": timeline,
        "risks": risks,
        "learned_lessons": learned_mems
    }

@router.get("/{deal_id}/similar")
def get_similar_deals(deal_id: int, db: Session = Depends(get_db)):
    """
    SIMILAR DEALS: Uses Hindsight memory & deal parameters to find historically similar deals.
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

@router.get("/{deal_id}/pulse")
def get_deal_pulse(deal_id: int, db: Session = Depends(get_db)):
    """
    DEAL PULSE: Computes positive signals, risks, momentum, and transparent AI assessment with evidence.
    """
    deal = db.query(DealDB).filter(DealDB.id == deal_id).first()
    if not deal:
        raise HTTPException(status_code=404, detail="Deal not found")

    context = hindsight_service.get_relevant_meeting_context(db, deal_id)
    pulse = llm_service.generate_deal_pulse(deal, context)
    return pulse

@router.get("/{deal_id}/learning-timeline")
def get_deal_learning_timeline(deal_id: int, db: Session = Depends(get_db)):
    """
    DEAL LEARNING TIMELINE: Chronological event milestones derived from real meetings and memories.
    """
    timeline = hindsight_service.get_deal_learning_timeline(db, deal_id)
    return {"deal_id": deal_id, "timeline": timeline}

@router.post("/{deal_id}/autopsy")
def perform_deal_autopsy(deal_id: int, req: DealAutopsyRequest, db: Session = Depends(get_db)):
    """
    DEAL AUTOPSY: Completes the 5 questions, records outcome, and retains the lesson into Hindsight memory.
    """
    deal = db.query(DealDB).filter(DealDB.id == deal_id).first()
    if not deal:
        raise HTTPException(status_code=404, detail="Deal not found")

    lesson = llm_service.generate_autopsy_lesson(deal.name, req.dict())
    
    result_data = hindsight_service.store_deal_outcome(
        db=db,
        deal_id=deal_id,
        result=req.outcome,
        strategy_used=req.strategy_used,
        description=f"Autopsy completed. Main objection: {req.main_objection}. Factors: {req.influencing_factors}.",
        lessons_learned=lesson
    )

    return {
        "status": "success",
        "message": "Deal closed and autopsy lesson retained in persistent Hindsight memory.",
        "deal_id": deal_id,
        "outcome": req.outcome,
        "synthesized_lesson": lesson,
        "retained_memory": result_data["retained_memory"]
    }

@router.post("/{deal_id}/prepare-meeting")
def prepare_meeting(deal_id: int, db: Session = Depends(get_db)):
    """
    FLAGSHIP FEATURE: Uses Hindsight RECALL & REFLECT to build a complete 16-section AI Meeting Brief.
    """
    context = hindsight_service.get_relevant_meeting_context(db, deal_id)
    brief = llm_service.generate_meeting_brief(context)
    return {
        "status": "success",
        "deal_id": deal_id,
        "brief": brief
    }

@router.post("/{deal_id}/followup")
def generate_followup_email(deal_id: int, db: Session = Depends(get_db)):
    deal = db.query(DealDB).filter(DealDB.id == deal_id).first()
    account_name = deal.account.name if deal and deal.account else "Acme"
    followup = llm_service.generate_followup(meeting_title=f"Sync with {account_name}", recipient="Sarah", deal_name=account_name)
    return followup

@router.post("/{deal_id}/outcome")
def record_deal_outcome(deal_id: int, req: OutcomeRecordRequest, db: Session = Depends(get_db)):
    """
    Legacy outcome endpoint mapped to Hindsight store_deal_outcome.
    """
    try:
        res = hindsight_service.store_deal_outcome(
            db=db,
            deal_id=deal_id,
            result=req.result,
            strategy_used=req.strategy_used,
            description=req.description,
            lessons_learned=req.lessons_learned
        )
        return {
            "status": "success",
            "message": "Deal outcome recorded and retained in persistent memory.",
            "outcome_id": res["outcome_id"],
            "retained_memory": res["retained_memory"]
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
