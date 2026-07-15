from datetime import datetime

from sqlalchemy.orm import Session

from app.models.telemetry_event import TelemetryEvent
from app.schemas.deviation import DeviationResponse
from app.schemas.telemetry_event import TelemetryEventCreate
from app.services.baseline_service import compute_user_baseline


def calculate_deviation(
    db: Session,
    telemetry_event: TelemetryEventCreate,
) -> DeviationResponse | None:
    baseline = compute_user_baseline(db, telemetry_event.username)

    if baseline is None:
        return None

    historical_events = (
        db.query(TelemetryEvent)
        .filter(TelemetryEvent.username == telemetry_event.username)
        .all()
    )

    records_values = [event.records_accessed for event in historical_events]
    session_duration_values = [event.session_duration for event in historical_events]
    historical_resources = {event.resource for event in historical_events}
    event_hour = datetime.utcnow().hour

    return DeviationResponse(
        username=telemetry_event.username,
        records_z_score=_calculate_z_score(
            observed=telemetry_event.records_accessed,
            mean=baseline.average_records_accessed,
            values=records_values,
        ),
        session_duration_z_score=_calculate_z_score(
            observed=telemetry_event.session_duration,
            mean=baseline.average_session_duration,
            values=session_duration_values,
        ),
        off_hours=(
            event_hour < baseline.typical_start_hour
            or event_hour > baseline.typical_end_hour
        ),
        new_resource=telemetry_event.resource not in historical_resources,
    )


def _calculate_z_score(observed: int, mean: float, values: list[int]) -> float:
    standard_deviation = _calculate_standard_deviation(values, mean)

    if standard_deviation == 0:
        return 0

    z_score = (observed - mean) / standard_deviation
    return _cap_z_score(z_score)


def _calculate_standard_deviation(values: list[int], mean: float) -> float:
    variance = sum((value - mean) ** 2 for value in values) / len(values)
    return variance**0.5


def _cap_z_score(z_score: float) -> float:
    if z_score > 5:
        return 5

    if z_score < -5:
        return -5

    return z_score
