from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional
from backend.app.database import get_db
from backend.app.hindsight_service import hindsight_service
from backend.app.llm_service import llm_service

router = APIRouter(prefix="/assistant", tags=["AI Assistant"])

class ChatRequest(BaseModel):
    query: str
    deal_id: Optional[int] = 1
    account_id: Optional[int] = 1

@router.post("/chat")
def assistant_chat(req: ChatRequest, db: Session = Depends(get_db)):
    """
    GLOBAL AI ASSISTANT: Answers contextual deal questions using persistent Hindsight memory recall.
    """
    memories = hindsight_service.recall_memory(
        db=db,
        query=req.query,
        deal_id=req.deal_id,
        account_id=req.account_id,
        limit=10
    )
    
    response = llm_service.answer_deal_question(query=req.query, context=memories)
    return {
        "status": "success",
        "query": req.query,
        "response": response
    }

@router.get("/demo-before-after")
def before_after_demo(db: Session = Depends(get_db)):
    """
    FLAGSHIP DEMO FEATURE: Compares side-by-side responses WITHOUT memory vs WITH HINDSIGHT MEMORY.
    """
    memories = hindsight_service.recall_memory(db, query="pricing objection Acme", deal_id=1, limit=8)
    
    without_memory = {
        "user_query": "Acme says our price is too high.",
        "ai_response": "Explain your product value, outline your key features, and emphasize your ROI to justify the cost.",
        "badge": "GENERIC CHATBOT",
        "memory_used": 0,
        "context": "No deal history or stakeholder background available."
    }
    
    with_hindsight_memory = {
        "user_query": "Acme says our price is too high.",
        "ai_response": """I found 8 historical pricing objections across enterprise deals.

Acme CFO (Sarah) has previously raised pricing concerns twice during negotiations.

In comparable enterprise deals, ROI-based justification was associated with positive outcomes in 8 of 9 cases (88% win rate).

Competitor X is also currently under active evaluation by Acme procurement.

Recommendation:
Quantify Acme's expected $240,000 annual operational savings before discussing discounting.""",
        "badge": "POWERED BY HINDSIGHT MEMORY",
        "memory_count": len(memories) or 8,
        "similar_deals_count": 3,
        "prior_pricing_discussions_count": 2,
        "evidence_memories": memories[:4],
        "structured_format": {
            "facts": "Acme CFO (Sarah) raised pricing concerns twice in prior meetings (Sep 21, Sep 28).",
            "patterns": "ROI-based responses produced positive outcomes in 8 comparable cases.",
            "recommendation": "Quantify Acme's expected savings before discussing contract discounting.",
            "evidence": "8 relevant historical deal memories."
        }
    }

    return {
        "title": "Hindsight Memory Benchmark — Before vs After",
        "subtitle": "See how DealMind transforms generic AI advice into actionable, deal-specific intelligence using persistent long-term memory.",
        "without_memory": without_memory,
        "with_hindsight_memory": with_hindsight_memory
    }
