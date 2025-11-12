from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.ai_routes import router as ai_router
# from routes.search_routes import router as search_router  # ✅ New import

# -----------------------------
# App Initialization
# -----------------------------
app = FastAPI(
    title="DevDocs+ Backend",
    description="FastAPI backend for DevDocs+ Chrome extension that provides AI-powered code explanations, summaries, and search functionality.",
    version="1.1.0"
)

# -----------------------------
# CORS Configuration
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "*",  # for testing; later replace with "chrome-extension://<your-extension-id>"
        "chrome-extension://*"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Include Routes
# -----------------------------
app.include_router(ai_router, prefix="/api", tags=["AI Endpoints"])


# -----------------------------
# Root Endpoint
# -----------------------------
@app.get("/", tags=["Root"])
def root():
    return {
        "status": "ok",
        "message": "🚀 DevDocs+ Backend is running successfully!",
        "endpoints": {
            "explain": "/api/explain",
            "summarize": "/api/summarize",
            "search": "/api/search"  # ✅ Added new search route
        },
        "version": "1.1.0"
    }

@app.on_event("startup")
async def startup_event():
    print("\n✅ DevDocs+ Backend started successfully!")
    print("📡 Ready to handle requests at /api/explain, /api/summarize, and /api/search\n")
