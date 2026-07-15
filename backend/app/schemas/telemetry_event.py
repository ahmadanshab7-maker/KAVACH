from datetime import datetime

from pydantic import BaseModel


class TelemetryEventCreate(BaseModel):
    username: str
    event_type: str
    resource: str
    records_accessed: int
    ip_address: str
    session_duration: int


class TelemetryEventResponse(BaseModel):
    id: int
    username: str
    timestamp: datetime
    event_type: str
    resource: str
    records_accessed: int
    ip_address: str
    session_duration: int

    model_config = {
        "from_attributes": True,
    }
