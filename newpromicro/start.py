import uvicorn
import os

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    print("============================================================")
    print("Starting DealMind - Self-Learning Deal Intelligence Agent")
    print("  'Your deals have a memory.'")
    print(f"  Open in browser: http://localhost:{port}")
    print("============================================================")
    uvicorn.run("backend.app.main:app", host="127.0.0.1", port=port, reload=False)
