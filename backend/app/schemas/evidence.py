from datetime import datetime

from pydantic import BaseModel


class EvidenceResponse(BaseModel):
    username: str
    evidence_id: str
    algorithm: str
    event_hash: str
    timestamp: datetime

    model_config = {
        "from_attributes": True,
    }
