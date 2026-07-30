from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.api.routes.analyze import router as analyze_router
from app.api.routes.health import router as health_router

app = FastAPI(
    title="AI Recruitment API",
    version="1.0.0"
)

# -----------------------------
# CORS
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Serve Generated Reports
# -----------------------------
# Serve reports folder
app.mount("/reports", StaticFiles(directory="reports"), name="reports")


# Routes
# -----------------------------
app.include_router(health_router)
app.include_router(analyze_router)