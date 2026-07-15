from sqlalchemy.orm import Session

from app.schemas.deviation import DeviationResponse
from app.schemas.explain import ExplainResponse
from app.schemas.telemetry_event import TelemetryEventCreate
from app.services.baseline_service import compute_user_baseline
from app.services.deviation_service import calculate_deviation
from app.services.trust_score_service import calculate_trust_score_from_deviation


def explain_trust_decision(
    db: Session,
    telemetry_event: TelemetryEventCreate,
) -> ExplainResponse | None:
    deviation = calculate_deviation(db, telemetry_event)

    if deviation is None:
        return None

    baseline = compute_user_baseline(db, telemetry_event.username)
    trust_score = calculate_trust_score_from_deviation(
        db=db,
        username=telemetry_event.username,
        deviation=deviation,
    )

    return ExplainResponse(
        username=telemetry_event.username,
        trust_score=trust_score.trust_score,
        recommendation=trust_score.recommendation,
        explanations=_generate_explanations(
            telemetry_event=telemetry_event,
            deviation=deviation,
            average_records_accessed=baseline.average_records_accessed,
            average_session_duration=baseline.average_session_duration,
        ),
    )


def _generate_explanations(
    telemetry_event: TelemetryEventCreate,
    deviation: DeviationResponse,
    average_records_accessed: float,
    average_session_duration: float,
) -> list[str]:
    explanations: list[str] = []

    if deviation.new_resource:
        explanations.append(
            "User accessed a resource not previously seen in historical activity."
        )

    if deviation.off_hours:
        explanations.append(
            "Activity occurred outside the user's normal working hours."
        )

    if deviation.records_z_score >= 2:
        explanations.append(
            f"{telemetry_event.records_accessed} records were accessed compared to "
            f"the user's normal average of {average_records_accessed:.0f}."
        )

    if deviation.session_duration_z_score >= 2:
        explanations.append(
            f"Session lasted {telemetry_event.session_duration} seconds compared to "
            f"the user's normal average of {average_session_duration:.0f} seconds."
        )

    if not explanations:
        return ["Activity is consistent with the user's historical behavior."]

    return explanations
