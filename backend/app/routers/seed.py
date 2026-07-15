from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.services.seed_service import seed_telemetry_events


router = APIRouter(tags=["Seed"])


@router.post("/seed")
def seed_telemetry(db: Session = Depends(get_db)) -> dict[str, int | str]:
    return seed_telemetry_events(db)
