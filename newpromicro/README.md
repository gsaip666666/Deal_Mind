# DealMind — Self-Learning Deal Intelligence Agent

> **"Your deals have a memory."**  
> *Remember every interaction. Learn from every outcome. Win the next conversation with context.*

---

## 1. Product Vision & Overview

Sales representatives and account executives waste significant time reviewing scattered CRM notes, past meeting logs, objection history, competitor mentions, pricing discussions, stakeholder concerns, and commitments before every customer interaction.

**DealMind** solves this problem by providing a persistent, long-term **Hindsight memory layer** for every deal.

DealMind is:
- **NOT simply a CRM**
- **NOT simply a chatbot**
- **NOT simply a meeting summarizer**

It is a **self-learning deal intelligence system** powered by persistent **Hindsight memory**.

---

## 2. Core Differentiator: Hindsight Memory

DealMind implements the complete **Hindsight** memory paradigm:

```
                  CUSTOMER INTERACTION
                           │
                           ▼
             AI EXTRACTS IMPORTANT INTELLIGENCE
                           │
                           ▼
                   STRUCTURED CRM DATA
                           │
                           ▼
                   HINDSIGHT RETAIN
             (Scopes, Categories, Importance)
                           │
                           ▼
                FUTURE DEAL INTERACTION
                           │
                           ▼
                   HINDSIGHT RECALL
             (Semantic & Scoped Retrieval)
                           │
                           ▼
                   HINDSIGHT REFLECT
          (Cross-deal outcome & strategy analysis)
                           │
                           ▼
              PERSONALIZED RECOMMENDATION
                           │
                           ▼
                 SALESPERSON TAKES ACTION
                           │
                           ▼
                     OUTCOME RECORDED
                           │
                           ▼
                   HINDSIGHT RETAIN
                           │
                           ▼
              BETTER FUTURE RECOMMENDATION
```

### Hindsight Operations
- **RETAIN**: Stores meaningful facts, objections, requirements, competitors, commitments, and outcome lessons tagged with scopes (`deal:{id}`, `account:{id}`, `contact:{id}`, `meeting:{id}`) and categories (`FACT`, `OBJECTION`, `REQUIREMENT`, `STAKEHOLDER`, `COMPETITOR`, `PRICING`, `COMMITMENT`, `FOLLOW_UP`, `BUYING_SIGNAL`, `RISK`, `STRATEGY`, `OUTCOME`, `LESSON`, `PREFERENCE`).
- **RECALL**: Surfaces the exact historical memories needed for upcoming meetings or customer inquiries, scoring by relevance and importance.
- **REFLECT**: Performs deep synthesis across accumulated experiences (e.g., determining that ROI-based pricing justification yields an 88% win rate across enterprise pricing objections compared to immediate discounting).

---

## 3. System Architecture

```
USER INTERACTION (AE / Sales Rep / Manager)
       │
       ▼
MODERN ENTERPRISE SAAS UI (HTML5 / CSS3 / JavaScript / Lucide / Chart.js)
       │
       ▼
FASTAPI BACKEND (Python 3.13 / Uvicorn / REST APIs)
       │
   ┌───┴─────────────────────────────┐
   ▼                                 ▼
POSTGRESQL / SQLITE               AI AGENT ENGINE
Structured Business Records:      - GROQ LLM (openai/gpt-oss-120b, qwen/qwen3-32b)
- Accounts (20)                   - Intelligent Fallback Synthesis Engine
- Deals (30)                      - Persistent Hindsight Memory Layer:
- Contacts & Stakeholders (50)        * RETAIN
- Meetings (100)                      * RECALL
- Objections & Competitors (50+)      * REFLECT
- Commitments (100+)              - 200+ Seeded Historical Memories
- Deal Outcomes (100+)
```

---

## 4. Key Application Features

1. **Executive Sales Dashboard**: Top KPIs (Active Deals, Pipeline $2.4M+, Meetings Today, At-Risk Deals, Open Commitments), "Today's Priorities" cards with 1-click meeting prep, and pipeline health distribution chart.
2. **Deal Pipeline (Kanban & List)**: Tracks deal stages (`Lead`, `Qualified`, `Discovery`, `Proposal`, `Negotiation`, `Closed Won`, `Closed Lost`), deal health indicators (`Healthy`, `Neutral`, `At Risk`), and active risk signals.
3. **Comprehensive Deal Detail View**: 9 detailed tabs:
   - *Overview*, *Timeline*, *Meetings*, *Stakeholders*, *Objections*, *Competitors*, *Commitments*, *Memory*, *Insights*.
4. **Flagship Feature — AI Meeting Brief Modal**:
   - Header & Meeting Objective
   - Customer Snapshot & Key Stakeholders
   - What Happened Before & Open Commitments
   - Competitive Context & Historical Strategy
   - AI Strategic Recommendation
   - Recommended Questions to Ask & Risks
   - **Expandable Memory Sources Accordion**: Shows citation cards for all Hindsight memories used.
   - Buttons: `[Generate Talking Points]` and `[Generate Follow-up Strategy]`.
5. **AI Meeting Note Extraction**: Upload or paste raw meeting notes; AI extracts Stakeholders, Objections, Competitors, Concerns, Requirements, Positive Signals, and Commitments, prompting with `[Save to Memory]` to retain into Hindsight.
6. **Objection Intelligence**: Tracks historical win rates for objection types (Pricing, Security, Reliability, Competitors, Integration, ROI) comparing strategy performance (e.g. ROI explanation vs discounting).
7. **Competitor Intelligence**: Competitive cards with pricing, positioning, strengths, counter-strategies, and deal mention tracking.
8. **Stakeholder Intelligence**: Decision-maker influence rating, primary concerns, interaction recency, and memory counts.
9. **What DealMind Has Learned (Insights)**: Cross-deal strategic patterns discovered from accumulated deal history.
10. **Hindsight Memory Explorer**: Live keyword search and category filtering across all 200+ retained deal memories.
11. **Before vs After Hindsight Memory Demo**: Side-by-side visual comparison demonstrating why generic AI fails and how Hindsight memory delivers context-aware, evidence-backed recommendations.
12. **Data Import**: Drag-and-drop file upload for CSV, TXT, PDF, and DOCX files.
13. **System Settings**: Configuration for Groq API keys, LLM model selection, Hindsight Cloud / Local toggle, and database re-seeding.

---

## 5. Technology Stack

- **Frontend**: Clean HTML5, CSS3, JavaScript Single-Page Application (SPA), Lucide Icons, Chart.js.
- **Backend**: Python 3.13, FastAPI, Uvicorn, Pydantic, SQLAlchemy.
- **Database**: SQLite (built-in default zero-config) / PostgreSQL (compatible with Supabase).
- **AI & LLM**: Groq API (`openai/gpt-oss-120b`, `qwen/qwen3-32b`) + Built-in Fallback Synthesis Engine.
- **Memory**: Persistent Hindsight Memory Layer (`hindsight_service.py`) supporting local SQLite vector/semantic storage and Hindsight Cloud REST API.
- **File Processing**: CSV, TXT, PDF parsing support.

---

## 6. Installation & Quick Start

### Prerequisites
- Python 3.10+ (tested on Python 3.13)
- Node.js (optional, frontend is bundled directly with FastAPI)

### 1. Clone & Setup Environment
```bash
git clone <repository_url>
cd newpromicro

# Install dependencies
pip install -r backend/requirements.txt
```

### 2. Configure Environment Variables (Optional)
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Configuration variables:
```env
# Database (Default: SQLite local, or enter Supabase PostgreSQL URL)
DATABASE_URL=sqlite:///./dealmind.db

# Groq API Key (Optional: App includes intelligent built-in fallback engine)
GROQ_API_KEY=your_groq_api_key_here
LLM_MODEL=openai/gpt-oss-120b

# Hindsight Memory Engine
HINDSIGHT_API_KEY=your_hindsight_api_key_here
USE_LOCAL_HINDSIGHT=true
```

### 3. Run the Application
```bash
python start.py
```
Or with Uvicorn directly:
```bash
uvicorn backend.app.main:app --host 0.0.0.0 --port 8000 --reload
```

Open your browser and navigate to:
**`http://localhost:8000`**

Login with default demo credentials:
- **Email**: `alex.morgan@dealmind.io`
- **Password**: `demo1234` (or any password in demo mode)

---

## 7. Demo Guide for Hackathon Judges

### Step 1: Dashboard & Priorities
1. Log in as **Alex Morgan** (Account Executive).
2. Review the top KPI cards: 24 Active Deals, $2.4M+ Pipeline, 5 Meetings Today, 3 At-Risk Deals.
3. In "Today's Priorities", observe **Acme Corporation** flagged as **AT RISK** with pending commitments and pricing objections.

### Step 2: Flagship Feature — Prepare for Meeting
1. Click **"PREPARE FOR MEETING"** on the Acme Corporation card.
2. Observe the full **AI Meeting Brief**:
   - Customer Snapshot & Key Stakeholders (Sarah - CFO, David - CTO)
   - What Happened Before & Open Commitments
   - Competitive Context (Competitor X)
   - Historical Strategy (ROI justification win rates)
   - AI Strategic Recommendation
   - Questions to Ask & Risks
3. Scroll down and expand **"Generated using 8 relevant Hindsight memories"** to inspect the cited memory sources.
4. Click **"Generate Follow-up Strategy"** to see an auto-drafted personalized follow-up email.

### Step 3: Flagship Demo — Before vs After Memory
1. Navigate to **"Hindsight Demo"** in the left sidebar.
2. Compare the two panels:
   - **WITHOUT MEMORY**: A generic response advising generic feature slides.
   - **WITH HINDSIGHT MEMORY**: A contextual, evidence-backed recommendation identifying Acme's specific pricing objections, Competitor X involvement, and 88% win rate with quantified ROI.

### Step 4: AI Meeting Note Extraction & Hindsight Retain
1. Navigate to **"Meetings"** -> Click **"AI Note Extraction"**.
2. Click **"Extract Deal Intelligence"**.
3. Watch the AI parse Customer, Stakeholders, Objections, Competitors, Concerns, Requirements, and Commitments.
4. Click **"[Save to Memory]"** to retain the memories into persistent Hindsight storage.

### Step 5: Objection Intelligence & Outcomes Learning
1. Navigate to **"Objections"** to view win rates across Pricing, Security, and Competition.
2. In Deal Detail, click **"Record Outcome & Retain"** to demonstrate how DealMind learns from Won/Lost deals.

---

## 8. Verification & Test Suite

Run the automated test suite verifying all 7 core endpoints:
```bash
python -m backend.verify
```
All tests verify health, pipeline data, Hindsight recall, note extraction, memory explorer, and the before/after benchmark.

---

## 9. Deployment

- **Backend**: Ready to deploy on Render / Railway / Fly.io / Docker.
- **Database**: Connect to Supabase PostgreSQL simply by setting `DATABASE_URL=postgresql://...`.
- **Frontend**: Served automatically by FastAPI, or can be deployed to Vercel/Netlify as static assets pointing to the API.

---

## 10. License
MIT License. Built for the Hackathon.
