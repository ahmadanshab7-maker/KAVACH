from dataclasses import dataclass
from datetime import date, datetime, time, timedelta
from random import Random

from sqlalchemy.orm import Session

from app.models.telemetry_event import TelemetryEvent


@dataclass(frozen=True)
class UserTelemetryProfile:
    username: str
    role: str
    start_hour: int
    end_hour: int
    records_range: tuple[int, int]
    duration_range: tuple[int, int]
    resources: tuple[str, ...]
    ip_addresses: tuple[str, ...]
    event_types: tuple[str, ...]


USER_PROFILES = (
    UserTelemetryProfile(
        username="Rajesh",
        role="Database Administrator",
        start_hour=9,
        end_hour=18,
        records_range=(80, 220),
        duration_range=(900, 3600),
        resources=("Customer_PII_Master", "Accounts", "Loans", "Transactions"),
        ip_addresses=("10.10.12.21", "10.10.12.22", "10.10.12.23"),
        event_types=("LOGIN", "QUERY", "QUERY", "UPDATE", "LOGOUT"),
    ),
    UserTelemetryProfile(
        username="Priya",
        role="System Administrator",
        start_hour=8,
        end_hour=17,
        records_range=(20, 90),
        duration_range=(600, 3000),
        resources=("Employee_DB", "Audit_Logs", "Accounts"),
        ip_addresses=("10.10.20.31", "10.10.20.32", "10.10.20.33"),
        event_types=("LOGIN", "QUERY", "UPDATE", "LOGOUT"),
    ),
    UserTelemetryProfile(
        username="Amit",
        role="Vendor Engineer",
        start_hour=10,
        end_hour=17,
        records_range=(10, 55),
        duration_range=(600, 2400),
        resources=("Audit_Logs", "Transactions", "Loans"),
        ip_addresses=("172.16.30.41", "172.16.30.42", "172.16.30.43"),
        event_types=("LOGIN", "QUERY", "UPDATE", "LOGOUT"),
    ),
    UserTelemetryProfile(
        username="Neha",
        role="Security Analyst",
        start_hour=7,
        end_hour=16,
        records_range=(30, 130),
        duration_range=(900, 3300),
        resources=("Audit_Logs", "Employee_DB", "Transactions"),
        ip_addresses=("10.10.40.51", "10.10.40.52", "10.10.40.53"),
        event_types=("LOGIN", "QUERY", "DATA_EXPORT", "LOGOUT"),
    ),
    UserTelemetryProfile(
        username="Karan",
        role="Network Administrator",
        start_hour=8,
        end_hour=18,
        records_range=(15, 75),
        duration_range=(600, 2700),
        resources=("Audit_Logs", "Accounts", "Transactions"),
        ip_addresses=("10.10.50.61", "10.10.50.62", "10.10.50.63"),
        event_types=("LOGIN", "QUERY", "UPDATE", "LOGOUT"),
    ),
)


def seed_telemetry_events(db: Session) -> dict[str, int | str]:
    random = Random(42)
    today = date.today()
    telemetry_events: list[TelemetryEvent] = []

    db.query(TelemetryEvent).delete()

    for profile in USER_PROFILES:
        for days_ago in range(30, 0, -1):
            event_date = today - timedelta(days=days_ago)
            sessions_for_day = random.randint(2, 8)

            for _ in range(sessions_for_day):
                event_hour = random.randint(profile.start_hour, profile.end_hour)
                event_timestamp = datetime.combine(
                    event_date,
                    time(
                        hour=event_hour,
                        minute=random.randint(0, 59),
                        second=random.randint(0, 59),
                    ),
                )

                telemetry_events.append(
                    TelemetryEvent(
                        username=profile.username,
                        timestamp=event_timestamp,
                        event_type=random.choice(profile.event_types),
                        resource=random.choice(profile.resources),
                        records_accessed=random.randint(*profile.records_range),
                        ip_address=random.choice(profile.ip_addresses),
                        session_duration=random.randint(*profile.duration_range),
                    )
                )

    db.add_all(telemetry_events)
    db.commit()

    return {
        "status": "success",
        "users_created": len(USER_PROFILES),
        "events_created": len(telemetry_events),
    }
