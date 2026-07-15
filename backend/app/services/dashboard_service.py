from sqlalchemy import distinct, func
from sqlalchemy.orm import Session

from app.models.telemetry_event import TelemetryEvent
from app.models.trust_score import TrustScore
from app.schemas.dashboard import DashboardAlert, DashboardResponse
from app.services.trust_score_service import _get_recommendation


def get_dashboard_summary(db: Session) -> DashboardResponse:
    total_users = db.query(func.count(distinct(TelemetryEvent.username))).scalar() or 0
    total_events = db.query(func.count(TelemetryEvent.id)).scalar() or 0
    high_risk_users = (
        db.query(func.count(TrustScore.id))
        .filter(TrustScore.trust_score < 50)
        .scalar()
        or 0
    )
    average_trust_score = db.query(func.avg(TrustScore.trust_score)).scalar()
    latest_trust_scores = (
        db.query(TrustScore)
        .order_by(TrustScore.trust_score.asc())
        .limit(10)
        .all()
    )

    return DashboardResponse(
        total_users=total_users,
        total_events=total_events,
        high_risk_users=high_risk_users,
        average_trust_score=round(average_trust_score, 2)
        if average_trust_score is not None
        else 100,
        latest_alerts=[
            DashboardAlert(
                username=trust_score.username,
                trust_score=round(trust_score.trust_score, 2),
                recommendation=_get_recommendation(trust_score.trust_score),
            )
            for trust_score in latest_trust_scores
        ],
    )
