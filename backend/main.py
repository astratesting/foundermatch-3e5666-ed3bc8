from datetime import datetime
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import DATABASE_URL, seed_demo_data
from models import HealthResponse
from routers import api, auth

app = FastAPI(title="FounderMatch API", version="0.1.0")

allowed_origins = [origin.strip() for origin in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",") if origin.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(api.router)


@app.on_event("startup")
def startup() -> None:
    seed_demo_data()


@app.get("/", response_model=HealthResponse)
def root() -> HealthResponse:
    return HealthResponse(status="ok", service="FounderMatch API", timestamp=datetime.utcnow(), data={"database": DATABASE_URL})


@app.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(status="ok", service="FounderMatch API", timestamp=datetime.utcnow())
