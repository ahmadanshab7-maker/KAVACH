from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.telemetry_event import TelemetryEventCreate
from app.schemas.trust_score import TrustScoreResponse
from app.services.trust_score_service import calculate_trust_score


router = APIRouter(tags=["Trust Score"])


@router.post("/trust-score", response_model=TrustScoreResponse)
def get_trust_score(
    telemetry_event: TelemetryEventCreate,
    db: Session = Depends(get_db),
) -> TrustScoreResponse:
    trust_score = calculate_trust_score(db, telemetry_event)

    if trust_score is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No deviation baseline found for user.",
        )

    return trust_score
