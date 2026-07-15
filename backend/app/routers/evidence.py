from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.evidence import EvidenceResponse
from app.schemas.telemetry_event import TelemetryEventCreate
from app.services.evidence_service import create_evidence


router = APIRouter(tags=["Evidence"])


@router.post("/evidence", response_model=EvidenceResponse)
def create_event_evidence(
    telemetry_event: TelemetryEventCreate,
    db: Session = Depends(get_db),
) -> EvidenceResponse:
    return create_evidence(db, telemetry_event)
