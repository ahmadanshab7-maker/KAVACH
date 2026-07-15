from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.baseline import BaselineResponse
from app.services.baseline_service import compute_user_baseline


router = APIRouter(prefix="/baseline", tags=["Baseline"])


@router.get("/{username}", response_model=BaselineResponse)
def get_user_baseline(
    username: str,
    db: Session = Depends(get_db),
) -> BaselineResponse:
    baseline = compute_user_baseline(db, username)

    if baseline is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No telemetry found for user.",
        )

    return baseline
