from typing import Literal

from pydantic import BaseModel


class FeedbackRequest(BaseModel):
    username: str
    resource: str
    feedback: Literal["false_positive", "confirmed_threat"]


class FeedbackResponse(BaseModel):
    status: str
    username: str
    resource: str
    feedback: str
