from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.models import Evidence, Feedback, TelemetryEvent, TrustScore
from app.routers import (
    baseline,
    dashboard,
    deviation,
    evidence,
    explain,
    feedback,
    health,
    seed,
    telemetry,
    trust_score,
)


_ = (Evidence, Feedback, TelemetryEvent, TrustScore)


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    Base.metadata.create_all(bind=engine)
    yield

app = FastAPI(
    title="Kavach Backend",
    description="Backend foundation for the Kavach cybersecurity hackathon project.",
    version="0.1",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(telemetry.router)
app.include_router(baseline.router)
app.include_router(seed.router)
app.include_router(deviation.router)
app.include_router(trust_score.router)
app.include_router(explain.router)
app.include_router(feedback.router)
app.include_router(dashboard.router)
app.include_router(evidence.router)
