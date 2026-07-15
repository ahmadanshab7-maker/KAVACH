from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.deviation import DeviationResponse
from app.schemas.telemetry_event import TelemetryEventCreate
from app.services.deviation_service import calculate_deviation


router = APIRouter(tags=["Deviation"])


@router.post("/deviation", response_model=DeviationResponse)
def analyze_deviation(
    telemetry_event: TelemetryEventCreate,
    db: Session = Depends(get_db),
) -> DeviationResponse:
    deviation = calculate_deviation(db, telemetry_event)

    if deviation is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No baseline found for user.",
        )

    return deviation
