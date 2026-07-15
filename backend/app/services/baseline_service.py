from sqlalchemy.orm import Session

from app.models.telemetry_event import TelemetryEvent
from app.schemas.baseline import BaselineResponse


def compute_user_baseline(db: Session, username: str) -> BaselineResponse | None:
    telemetry_events = (
        db.query(TelemetryEvent)
        .filter(TelemetryEvent.username == username)
        .order_by(TelemetryEvent.timestamp.asc())
        .all()
    )

    if not telemetry_events:
        return None

    total_sessions = len(telemetry_events)
    timestamps = [event.timestamp for event in telemetry_events]
    observed_hours = [timestamp.hour for timestamp in timestamps]

    average_records_accessed = (
        sum(event.records_accessed for event in telemetry_events) / total_sessions
    )
    average_session_duration = (
        sum(event.session_duration for event in telemetry_events) / total_sessions
    )

    return BaselineResponse(
        username=username,
        total_sessions=total_sessions,
        average_records_accessed=average_records_accessed,
        average_session_duration=average_session_duration,
        typical_start_hour=min(observed_hours),
        typical_end_hour=max(observed_hours),
        first_seen=min(timestamps),
        last_seen=max(timestamps),
    )
