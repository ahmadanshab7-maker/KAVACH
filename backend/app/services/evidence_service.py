from datetime import datetime
import hashlib
import json
import uuid

from sqlalchemy.orm import Session

from app.models.evidence import Evidence
from app.schemas.evidence import EvidenceResponse
from app.schemas.telemetry_event import TelemetryEventCreate


ALGORITHM = "SHA-256"


def create_evidence(
    db: Session,
    telemetry_event: TelemetryEventCreate,
) -> EvidenceResponse:
    event_hash = _hash_event_payload(telemetry_event)
    evidence = Evidence(
        username=telemetry_event.username,
        evidence_id=str(uuid.uuid4()),
        event_hash=event_hash,
        algorithm=ALGORITHM,
        timestamp=datetime.utcnow(),
    )

    db.add(evidence)
    db.commit()
    db.refresh(evidence)

    return EvidenceResponse.model_validate(evidence)


def _hash_event_payload(telemetry_event: TelemetryEventCreate) -> str:
    canonical_json = json.dumps(
        telemetry_event.model_dump(),
        sort_keys=True,
        separators=(",", ":"),
    )
    return hashlib.sha256(canonical_json.encode("utf-8")).hexdigest()
