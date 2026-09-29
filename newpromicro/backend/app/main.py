import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from backend.app.config import settings
from backend.app.database import engine, Base, SessionLocal
from backend.app.seed_data import seed_database
from backend.app.routers import (
    auth, deals, accounts, contacts, meetings,
    objections, competitors, memory, insights, assistant, import_export, 
    settings as settings_router, hindsight_api
)

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Self-Learning Deal Intelligence Agent powered by persistent Hindsight Memory."
)

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize DB & Seed Data
Base.metadata.create_all(bind=engine)
db = SessionLocal()
try:
    seed_database(db, force_reset=False)
finally:
    db.close()

# Register Routers under /api/v1
app.include_router(auth.router, prefix="/api/v1")
app.include_router(deals.router, prefix="/api/v1")
app.include_router(accounts.router, prefix="/api/v1")
app.include_router(contacts.router, prefix="/api/v1")
app.include_router(meetings.router, prefix="/api/v1")
app.include_router(objections.router, prefix="/api/v1")
app.include_router(competitors.router, prefix="/api/v1")
app.include_router(memory.router, prefix="/api/v1")
app.include_router(insights.router, prefix="/api/v1")
app.include_router(assistant.router, prefix="/api/v1")
app.include_router(import_export.router, prefix="/api/v1")
app.include_router(settings_router.router, prefix="/api/v1")
app.include_router(hindsight_api.router, prefix="/api/v1")

# Also register under clean /api prefix for Section 31 requirement
app.include_router(auth.router, prefix="/api")
app.include_router(deals.router, prefix="/api")
app.include_router(accounts.router, prefix="/api")
app.include_router(contacts.router, prefix="/api")
app.include_router(meetings.router, prefix="/api")
app.include_router(objections.router, prefix="/api")
app.include_router(competitors.router, prefix="/api")
app.include_router(memory.router, prefix="/api")
app.include_router(insights.router, prefix="/api")
app.include_router(assistant.router, prefix="/api")
app.include_router(import_export.router, prefix="/api")
app.include_router(settings_router.router, prefix="/api")
app.include_router(hindsight_api.router, prefix="/api")

# Direct Hindsight router
app.include_router(hindsight_api.router)

# Serve Frontend Static Files
frontend_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "frontend")
if os.path.exists(frontend_dir):
    app.mount("/static", StaticFiles(directory=frontend_dir), name="static")
    
    css_dir = os.path.join(frontend_dir, "css")
    if os.path.exists(css_dir):
        app.mount("/css", StaticFiles(directory=css_dir), name="css")
        
    js_dir = os.path.join(frontend_dir, "js")
    if os.path.exists(js_dir):
        app.mount("/js", StaticFiles(directory=js_dir), name="js")

    @app.get("/")
    def read_root():
        return FileResponse(os.path.join(frontend_dir, "index.html"))

@app.get("/health")
@app.get("/api/health")
@app.get("/api/v1/health")
def health_check():
    return {"status": "ok", "service": "DealMind AI Backend", "version": settings.VERSION}
