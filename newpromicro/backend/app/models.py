from sqlalchemy import Column, Integer, String, Float, DateTime, Text, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from pydantic import BaseModel, Field
from typing import Optional, List
from backend.app.database import Base

# =========================================================
# SQLALCHEMY DB MODELS
# =========================================================

class UserDB(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    name = Column(String)
    role = Column(String, default="Account Executive")
    password_hash = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class AccountDB(Base):
    __tablename__ = "accounts"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    industry = Column(String, nullable=True)
    website = Column(String, nullable=True)
    tier = Column(String, default="Enterprise")
    created_at = Column(DateTime, default=datetime.utcnow)
    
    deals = relationship("DealDB", back_populates="account")
    contacts = relationship("ContactDB", back_populates="account")

class ContactDB(Base):
    __tablename__ = "contacts"
    id = Column(Integer, primary_key=True, index=True)
    account_id = Column(Integer, ForeignKey("accounts.id"), nullable=True)
    name = Column(String, index=True)
    role = Column(String) # e.g. CFO, CTO, VP Sales
    email = Column(String, nullable=True)
    phone = Column(String, nullable=True)
    influence = Column(String, default="High") # High, Medium, Low
    primary_concern = Column(String, nullable=True)
    last_interaction = Column(String, nullable=True)
    memory_count = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    account = relationship("AccountDB", back_populates="contacts")

class DealDB(Base):
    __tablename__ = "deals"
    id = Column(Integer, primary_key=True, index=True)
    account_id = Column(Integer, ForeignKey("accounts.id"))
    name = Column(String, index=True)
    value = Column(Float, default=0.0)
    currency = Column(String, default="USD")
    stage = Column(String, default="Discovery") # Lead, Qualified, Discovery, Proposal, Negotiation, Closed Won, Closed Lost
    probability = Column(Integer, default=50)
    expected_close_date = Column(String, nullable=True)
    owner_name = Column(String, default="Alex Morgan")
    health = Column(String, default="Healthy") # Healthy, Neutral, At Risk
    signals = Column(Text, nullable=True) # JSON array string of tags like ["Pricing", "Competitor"]
    last_activity = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    account = relationship("AccountDB", back_populates="deals")
    meetings = relationship("MeetingDB", back_populates="deal")
    objections = relationship("ObjectionDB", back_populates="deal")

class MeetingDB(Base):
    __tablename__ = "meetings"
    id = Column(Integer, primary_key=True, index=True)
    deal_id = Column(Integer, ForeignKey("deals.id"), nullable=True)
    account_id = Column(Integer, ForeignKey("accounts.id"), nullable=True)
    title = Column(String, index=True)
    date = Column(String)
    time = Column(String, nullable=True)
    participants = Column(Text, nullable=True) # JSON array or comma separated
    agenda = Column(Text, nullable=True)
    notes = Column(Text, nullable=True)
    summary = Column(Text, nullable=True)
    decisions = Column(Text, nullable=True)
    objections_raised = Column(Text, nullable=True)
    commitments_made = Column(Text, nullable=True)
    next_steps = Column(Text, nullable=True)
    outcome = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    deal = relationship("DealDB", back_populates="meetings")

class ObjectionDB(Base):
    __tablename__ = "objections"
    id = Column(Integer, primary_key=True, index=True)
    deal_id = Column(Integer, ForeignKey("deals.id"), nullable=True)
    account_id = Column(Integer, ForeignKey("accounts.id"), nullable=True)
    type = Column(String, index=True) # Pricing, Security, Features, Integration, Reliability, Implementation, Competition, Timing, Budget, ROI
    description = Column(Text)
    response_strategy = Column(Text, nullable=True)
    outcome = Column(String, default="Unresolved") # Resolved, Unresolved, Won, Lost
    created_at = Column(DateTime, default=datetime.utcnow)
    
    deal = relationship("DealDB", back_populates="objections")

class CompetitorDB(Base):
    __tablename__ = "competitors"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    pricing_info = Column(Text, nullable=True)
    features = Column(Text, nullable=True)
    positioning = Column(Text, nullable=True)
    strengths = Column(Text, nullable=True)
    weaknesses = Column(Text, nullable=True)
    mention_count = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)

class CommitmentDB(Base):
    __tablename__ = "commitments"
    id = Column(Integer, primary_key=True, index=True)
    deal_id = Column(Integer, ForeignKey("deals.id"), nullable=True)
    meeting_id = Column(Integer, ForeignKey("meetings.id"), nullable=True)
    title = Column(String, index=True)
    owner = Column(String, default="Alex Morgan")
    due_date = Column(String)
    status = Column(String, default="Open") # Open, In Progress, Completed, Overdue
    created_at = Column(DateTime, default=datetime.utcnow)

class OutcomeDB(Base):
    __tablename__ = "outcomes"
    id = Column(Integer, primary_key=True, index=True)
    deal_id = Column(Integer, ForeignKey("deals.id"))
    type = Column(String) # Closed Won / Closed Lost
    description = Column(Text)
    strategy_used = Column(Text)
    result = Column(String) # Won / Lost
    lessons_learned = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

class HindsightMemoryDB(Base):
    __tablename__ = "hindsight_memories"
    id = Column(Integer, primary_key=True, index=True)
    scope = Column(String, index=True) # e.g. deal:101, account:5, contact:12, meeting:44
    account_id = Column(Integer, nullable=True, index=True)
    deal_id = Column(Integer, nullable=True, index=True)
    contact_id = Column(Integer, nullable=True, index=True)
    meeting_id = Column(Integer, nullable=True, index=True)
    category = Column(String, index=True) # FACT, OBJECTION, REQUIREMENT, STAKEHOLDER, COMPETITOR, PRICING, COMMITMENT, FOLLOW_UP, BUYING_SIGNAL, RISK, STRATEGY, OUTCOME, LESSON, PREFERENCE
    content = Column(Text)
    source = Column(String) # e.g., "Meeting - Sep 21", "Deal #102 - Sep 15"
    importance = Column(String, default="High") # High, Medium, Low
    created_at = Column(DateTime, default=datetime.utcnow)

# =========================================================
# PYDANTIC SCHEMAS
# =========================================================

class MemoryCreate(BaseModel):
    scope: str
    category: str
    content: str
    source: str
    importance: Optional[str] = "High"
    account_id: Optional[int] = None
    deal_id: Optional[int] = None
    contact_id: Optional[int] = None
    meeting_id: Optional[int] = None

class MeetingNotesExtractRequest(BaseModel):
    deal_id: Optional[int] = None
    account_id: Optional[int] = None
    notes: str

class AssistantChatRequest(BaseModel):
    query: str
    deal_id: Optional[int] = None
    account_id: Optional[int] = None

class OutcomeRecordRequest(BaseModel):
    deal_id: int
    result: str # Won or Lost
    strategy_used: str
    description: str
    lessons_learned: str
