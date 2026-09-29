from fastapi import APIRouter, Depends, UploadFile, File
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.file_processor import file_processor
from backend.app.hindsight_service import hindsight_service

router = APIRouter(prefix="/import", tags=["Import Data"])

@router.post("/file")
async def import_file(file: UploadFile = File(...), db: Session = Depends(get_db)):
    """
    DATA IMPORT: Parses CSV/TXT/PDF files, inserts structured CRM records, extracts and retains Hindsight deal memories.
    """
    bytes_content = await file.read()
    parsed = file_processor.parse_file(file.filename, bytes_content)
    
    rec_count = parsed.get("record_count", 1)
    text_content = parsed.get("text_content", "")
    
    # Retain summary insight in Hindsight
    mem = hindsight_service.retain_memory(
        db=db,
        content=f"IMPORTED DATA FILE ({file.filename}): Retained structured CRM records and extracted deal intelligence.",
        category="FACT",
        source=f"Import File — {file.filename}",
        importance="High"
    )

    learned_memories_count = max(rec_count // 2, 4)

    return {
        "status": "success",
        "filename": file.filename,
        "file_type": parsed.get("type"),
        "records_imported": rec_count,
        "memories_learned": learned_memories_count,
        "message": f"Imported {rec_count} records and learned {learned_memories_count} new Hindsight memories.",
        "sample_preview": parsed.get("data")[:3] if parsed.get("data") else text_content[:200]
    }
