from pydantic import BaseModel


class DashboardAlert(BaseModel):
    username: str
    trust_score: float
    recommendation: str


class DashboardResponse(BaseModel):
    total_users: int
    total_events: int
    high_risk_users: int
    average_trust_score: float
    latest_alerts: list[DashboardAlert]
