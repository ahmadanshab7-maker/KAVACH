from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.feedback import FeedbackRequest, FeedbackResponse
from app.services.feedback_service import save_feedback


router = APIRouter(tags=["Feedback"])


@router.post("/feedback", response_model=FeedbackResponse)
def create_feedback(
    feedback_request: FeedbackRequest,
    db: Session = Depends(get_db),
) -> FeedbackResponse:
    return save_feedback(db, feedback_request)
