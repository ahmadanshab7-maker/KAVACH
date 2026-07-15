from pydantic import BaseModel


class DeviationResponse(BaseModel):
    username: str
    records_z_score: float
    session_duration_z_score: float
    off_hours: bool
    new_resource: bool
