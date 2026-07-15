from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.explain import ExplainResponse
from app.schemas.telemetry_event import TelemetryEventCreate
from app.services.explain_service import explain_trust_decision


router = APIRouter(tags=["Explainability"])


@router.post("/explain", response_model=ExplainResponse)
def explain(
    telemetry_event: TelemetryEventCreate,
    db: Session = Depends(get_db),
) -> ExplainResponse:
    explanation = explain_trust_decision(db, telemetry_event)

    if explanation is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No deviation baseline found for user.",
        )

    return explanation
