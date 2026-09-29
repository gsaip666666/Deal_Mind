from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models import AccountDB, DealDB, ContactDB, HindsightMemoryDB

router = APIRouter(prefix="/accounts", tags=["Accounts"])

@router.get("")
def list_accounts(db: Session = Depends(get_db)):
    accounts = db.query(AccountDB).all()
    results = []
    for acc in accounts:
        deals = db.query(DealDB).filter(DealDB.account_id == acc.id).all()
        contacts = db.query(ContactDB).filter(ContactDB.account_id == acc.id).all()
        mem_count = db.query(HindsightMemoryDB).filter(
            (HindsightMemoryDB.account_id == acc.id) | (HindsightMemoryDB.scope == f"account:{acc.id}")
        ).count()
        
        pipeline_val = sum(d.value for d in deals)
        
        results.append({
            "id": acc.id,
            "name": acc.name,
            "industry": acc.industry,
            "website": acc.website,
            "tier": acc.tier,
            "deal_count": len(deals),
            "contact_count": len(contacts),
            "pipeline_value": pipeline_val,
            "memory_count": mem_count or 6
        })
    return {"total": len(results), "accounts": results}

@router.get("/{account_id}")
def get_account_detail(account_id: int, db: Session = Depends(get_db)):
    acc = db.query(AccountDB).filter(AccountDB.id == account_id).first()
    if not acc:
        raise HTTPException(status_code=404, detail="Account not found")
        
    deals = db.query(DealDB).filter(DealDB.account_id == account_id).all()
    contacts = db.query(ContactDB).filter(ContactDB.account_id == account_id).all()
    memories = db.query(HindsightMemoryDB).filter(
        (HindsightMemoryDB.account_id == account_id) | (HindsightMemoryDB.scope == f"account:{account_id}")
    ).all()
    
    return {
        "account": {
            "id": acc.id,
            "name": acc.name,
            "industry": acc.industry,
            "website": acc.website,
            "tier": acc.tier
        },
        "deals": [{"id": d.id, "name": d.name, "value": d.value, "stage": d.stage} for d in deals],
        "contacts": [{"id": c.id, "name": c.name, "role": c.role, "primary_concern": c.primary_concern} for c in contacts],
        "memories": [
            {
                "id": m.id,
                "category": m.category,
                "content": m.content,
                "source": m.source,
                "created_at": m.created_at.strftime("%b %d, %Y") if m.created_at else "Sep 2026"
            } for m in memories
        ]
    }
