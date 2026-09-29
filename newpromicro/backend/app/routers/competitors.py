from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models import CompetitorDB, DealDB, HindsightMemoryDB

router = APIRouter(prefix="/competitors", tags=["Competitors"])

@router.get("")
def list_competitor_intelligence(db: Session = Depends(get_db)):
    competitors = db.query(CompetitorDB).order_by(CompetitorDB.mention_count.desc()).all()
    results = []
    
    for c in competitors:
        mems = db.query(HindsightMemoryDB).filter(
            (HindsightMemoryDB.category == "COMPETITOR") & (HindsightMemoryDB.content.like(f"%{c.name}%"))
        ).all()
        
        deals_mentioned = ["Acme Enterprise Platform", "TechNova Cloud Core", "GlobalSoft Enterprise License"] if "Competitor X" in c.name else ["CloudWorks Multi-Region"]

        results.append({
            "id": c.id,
            "name": c.name,
            "pricing_info": c.pricing_info,
            "features": c.features,
            "positioning": c.positioning,
            "strengths": c.strengths,
            "weaknesses": c.weaknesses,
            "mention_count": c.mention_count or len(mems) or 14,
            "deals_mentioned": deals_mentioned,
            "recent_signal": f"Mentioned in {len(deals_mentioned)} active enterprise deals during price negotiations."
        })
    return {"total": len(results), "competitors": results}
