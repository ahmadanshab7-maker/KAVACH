from sqlalchemy.orm import Session

from app.models.trust_score import TrustScore
from app.schemas.deviation import DeviationResponse
from app.schemas.telemetry_event import TelemetryEventCreate
from app.schemas.trust_score import TrustScoreResponse
from app.services.deviation_service import calculate_deviation


RECOVERY_RATE = 2


def calculate_trust_score(
    db: Session,
    telemetry_event: TelemetryEventCreate,
) -> TrustScoreResponse | None:
    deviation = calculate_deviation(db, telemetry_event)

    if deviation is None:
        return None

    existing_score = _get_existing_score(db, telemetry_event.username)
    previous_score, risk_penalty, trust_score = _calculate_trust_score_values(
        existing_score=existing_score,
        deviation=deviation,
    )

    if existing_score is None:
        existing_score = TrustScore(
            username=telemetry_event.username,
            trust_score=trust_score,
        )
        db.add(existing_score)
    else:
        existing_score.trust_score = trust_score

    db.commit()

    return _build_trust_score_response(
        username=telemetry_event.username,
        previous_score=previous_score,
        risk_penalty=risk_penalty,
        trust_score=trust_score,
    )


def calculate_trust_score_from_deviation(
    db: Session,
    username: str,
    deviation: DeviationResponse,
) -> TrustScoreResponse:
    existing_score = _get_existing_score(db, username)
    previous_score, risk_penalty, trust_score = _calculate_trust_score_values(
        existing_score=existing_score,
        deviation=deviation,
    )

    return _build_trust_score_response(
        username=username,
        previous_score=previous_score,
        risk_penalty=risk_penalty,
        trust_score=trust_score,
    )


def _calculate_trust_score_values(
    existing_score: TrustScore | None,
    deviation: DeviationResponse,
) -> tuple[float, float, float]:
    previous_score = existing_score.trust_score if existing_score else 100
    risk_penalty = _calculate_risk_penalty(deviation)
    trust_score = _clamp_trust_score(previous_score - risk_penalty + RECOVERY_RATE)

    return previous_score, risk_penalty, trust_score


def _build_trust_score_response(
    username: str,
    previous_score: float,
    risk_penalty: float,
    trust_score: float,
) -> TrustScoreResponse:
    return TrustScoreResponse(
        username=username,
        previous_score=previous_score,
        risk_penalty=round(risk_penalty, 2),
        trust_score=round(trust_score, 2),
        recommendation=_get_recommendation(trust_score),
    )


def _get_existing_score(db: Session, username: str) -> TrustScore | None:
    return db.query(TrustScore).filter(TrustScore.username == username).one_or_none()


def _calculate_risk_penalty(deviation: DeviationResponse) -> float:
    normalized_records = min(abs(deviation.records_z_score), 5) / 5
    normalized_session = min(abs(deviation.session_duration_z_score), 5) / 5

    raw_risk_delta = (
        0.35 * normalized_records
        + 0.20 * (1 if deviation.off_hours else 0)
        + 0.25 * (1 if deviation.new_resource else 0)
        + 0.20 * normalized_session
    )

    return raw_risk_delta * 100


def _clamp_trust_score(trust_score: float) -> float:
    if trust_score < 0:
        return 0

    if trust_score > 100:
        return 100

    return trust_score


def _get_recommendation(trust_score: float) -> str:
    if trust_score >= 80:
        return "Allow"

    if trust_score >= 50:
        return "Step-up verification"

    if trust_score >= 25:
        return "Restrict to view-only, notify SOC"

    return "Immediate escalation, notify SOC"
