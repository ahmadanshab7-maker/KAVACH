from sqlalchemy.orm import Session

from app.models.feedback import Feedback
from app.schemas.feedback import FeedbackRequest, FeedbackResponse


def save_feedback(db: Session, feedback_request: FeedbackRequest) -> FeedbackResponse:
    existing_feedback = (
        db.query(Feedback)
        .filter(
            Feedback.username == feedback_request.username,
            Feedback.resource == feedback_request.resource,
        )
        .one_or_none()
    )

    if existing_feedback is None:
        existing_feedback = Feedback(**feedback_request.model_dump())
        db.add(existing_feedback)
    else:
        existing_feedback.feedback = feedback_request.feedback

    db.commit()

    return FeedbackResponse(
        status="saved",
        username=feedback_request.username,
        resource=feedback_request.resource,
        feedback=feedback_request.feedback,
    )
