from pydantic import BaseModel


class TrustScoreResponse(BaseModel):
    username: str
    previous_score: float
    risk_penalty: float
    trust_score: float
    recommendation: str
