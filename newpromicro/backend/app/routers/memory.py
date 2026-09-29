from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional
from backend.app.database import get_db
from backend.app.models import HindsightMemoryDB, AccountDB, DealDB, ContactDB
from backend.app.hindsight_service import hindsight_service

router = APIRouter(prefix="/memory", tags=["Memory"])

@router.get("")
def search_deal_memories(
    query: Optional[str] = None,
    deal_id: Optional[int] = None,
    account_id: Optional[int] = None,
    category: Optional[str] = None,
    importance: Optional[str] = None,
    limit: int = 50,
    db: Session = Depends(get_db)
):
    """
    HINDSIGHT MEMORY EXPLORER: Search and inspect long-term agent deal memories with source attribution.
    """
    memories = hindsight_service.recall_memory(
        db=db,
        query=query,
        deal_id=deal_id,
        account_id=account_id,
        category=category,
        limit=limit
    )

    if importance:
        memories = [m for m in memories if m.get("importance") == importance]

    # Enrich with details
    enriched = []
    for m in memories:
        acc = db.query(AccountDB).filter(AccountDB.id == m.get("account_id")).first() if m.get("account_id") else None
        deal = db.query(DealDB).filter(DealDB.id == m.get("deal_id")).first() if m.get("deal_id") else None
        
        enriched.append({
            "id": m["id"],
            "scope": m["scope"],
            "category": m["category"],
            "content": m["content"],
            "source": m["source"],
            "importance": m["importance"],
            "created_at": m["created_at"],
            "account_name": acc.name if acc else "Acme Corporation",
            "deal_name": deal.name if deal else "Enterprise Platform Deal",
            "how_used": f"Used in AI Meeting Brief & Strategy Recommendation for {deal.name if deal else 'Acme Corporation'}."
        })

    return {
        "total": len(enriched),
        "query": query,
        "filters": {"deal_id": deal_id, "account_id": account_id, "category": category, "importance": importance},
        "memories": enriched
    }
