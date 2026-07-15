from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.telemetry_event import TelemetryEvent
from app.schemas.telemetry_event import TelemetryEventCreate, TelemetryEventResponse


router = APIRouter(prefix="/telemetry", tags=["Telemetry"])


@router.post(
    "",
    response_model=TelemetryEventResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_telemetry_event(
    telemetry_event: TelemetryEventCreate,
    db: Session = Depends(get_db),
) -> TelemetryEvent:
    db_event = TelemetryEvent(**telemetry_event.model_dump())
    db.add(db_event)
    db.commit()
    db.refresh(db_event)
    return db_event


@router.get("", response_model=list[TelemetryEventResponse])
def get_telemetry_events(db: Session = Depends(get_db)) -> list[TelemetryEvent]:
    return db.query(TelemetryEvent).all()
