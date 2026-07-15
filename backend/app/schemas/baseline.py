from datetime import datetime

from pydantic import BaseModel


class BaselineResponse(BaseModel):
    username: str
    total_sessions: int
    average_records_accessed: float
    average_session_duration: float
    typical_start_hour: int
    typical_end_hour: int
    first_seen: datetime
    last_seen: datetime
