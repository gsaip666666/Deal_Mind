from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from backend.app.database import get_db
from backend.app.models import MeetingDB, DealDB, AccountDB, MeetingNotesExtractRequest
from backend.app.hindsight_service import hindsight_service
from backend.app.llm_service import llm_service
from backend.app.file_processor import file_processor

router = APIRouter(prefix="/meetings", tags=["Meetings"])

class SaveMemoriesRequest(BaseModel):
    deal_id: Optional[int] = 1
    account_id: Optional[int] = 1
    meeting_id: Optional[int] = 1
    memories: List[Dict[str, str]] # list of objects with category, content, importance, source

@router.get("")
def list_meetings(db: Session = Depends(get_db)):
    meetings = db.query(MeetingDB).order_by(MeetingDB.created_at.desc()).all()
    results = []
    for m in meetings:
        deal = db.query(DealDB).filter(DealDB.id == m.deal_id).first() if m.deal_id else None
        account = db.query(AccountDB).filter(AccountDB.id == m.account_id).first() if m.account_id else None
        results.append({
            "id": m.id,
            "title": m.title,
            "date": m.date,
            "time": m.time or "10:00 AM",
            "deal_id": m.deal_id,
            "deal_name": deal.name if deal else "Enterprise Deal",
            "account_name": account.name if account else "Acme Corporation",
            "participants": m.participants,
            "notes": m.notes,
            "summary": m.summary,
            "outcome": m.outcome
        })
    return {"total": len(results), "meetings": results}

@router.post("/extract-notes")
def extract_meeting_notes(req: MeetingNotesExtractRequest, db: Session = Depends(get_db)):
    """
    AI MEETING NOTE EXTRACTION: Extracts structured entities (Stakeholders, Objections, Competitors, Concerns, Requirements, Commitments) and prepares Hindsight memory items.
    """
    deal = db.query(DealDB).filter(DealDB.id == req.deal_id).first() if req.deal_id else None
    company_name = deal.account.name if deal and deal.account else "Acme Corporation"
    
    extracted = llm_service.extract_meeting_information(notes=req.notes, company_name=company_name)
    return {
        "status": "success",
        "deal_id": req.deal_id,
        "company_name": company_name,
        "extracted": extracted
    }

@router.post("/upload-notes")
async def upload_meeting_notes_file(file: UploadFile = File(...), deal_id: Optional[int] = Form(1), db: Session = Depends(get_db)):
    """
    Processes uploaded meeting notes file (TXT, PDF, DOCX, CSV) and extracts deal memory insights.
    """
    content = await file.read()
    parsed = file_processor.parse_file(file.filename, content)
    notes_text = parsed.get("text_content", "")
    
    deal = db.query(DealDB).filter(DealDB.id == deal_id).first() if deal_id else None
    company_name = deal.account.name if deal and deal.account else "Acme Corporation"
    
    extracted = llm_service.extract_meeting_information(notes=notes_text, company_name=company_name)
    return {
        "status": "success",
        "filename": file.filename,
        "parsed_type": parsed.get("type"),
        "notes_preview": notes_text[:300],
        "extracted": extracted
    }

@router.post("/save-to-memory")
def save_insights_to_memory(req: SaveMemoriesRequest, db: Session = Depends(get_db)):
    """
    HINDSIGHT RETAIN: Confirms extracted insights and retains them in persistent Hindsight memory.
    """
    retained_list = []
    scope_str = f"deal:{req.deal_id}" if req.deal_id else f"account:{req.account_id}"
    
    for item in req.memories:
        cat = item.get("category", "FACT")
        content = item.get("content", "")
        src = item.get("source", "Meeting Notes Extraction")
        imp = item.get("importance", "High")
        
        mem = hindsight_service.retain_memory(
            db=db,
            content=content,
            category=cat,
            source=src,
            scope=scope_str,
            account_id=req.account_id,
            deal_id=req.deal_id,
            meeting_id=req.meeting_id,
            importance=imp
        )
        retained_list.append(mem)

    return {
        "status": "success",
        "message": f"Retained {len(retained_list)} new deal memories in Hindsight.",
        "retained_memories": retained_list
    }
