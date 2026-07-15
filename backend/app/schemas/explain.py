from pydantic import BaseModel


class ExplainResponse(BaseModel):
    username: str
    trust_score: float
    recommendation: str
    explanations: list[str]
