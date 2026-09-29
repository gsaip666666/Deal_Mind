from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models import ContactDB, AccountDB, HindsightMemoryDB

router = APIRouter(prefix="/contacts", tags=["Contacts"])

@router.get("")
def list_contacts(db: Session = Depends(get_db)):
    contacts = db.query(ContactDB).all()
    results = []
    for c in contacts:
        account = db.query(AccountDB).filter(AccountDB.id == c.account_id).first() if c.account_id else None
        acc_name = account.name if account else "Acme Corporation"
        
        mem_count = db.query(HindsightMemoryDB).filter(
            (HindsightMemoryDB.contact_id == c.id) | (HindsightMemoryDB.scope == f"contact:{c.id}")
        ).count()
        
        results.append({
            "id": c.id,
            "account_id": c.account_id,
            "account_name": acc_name,
            "name": c.name,
            "role": c.role,
            "influence": c.influence,
            "primary_concern": c.primary_concern or "Pricing predictability & ROI",
            "last_interaction": c.last_interaction or "Sep 28",
            "memory_count": mem_count or 4
        })
    return {"total": len(results), "contacts": results}
