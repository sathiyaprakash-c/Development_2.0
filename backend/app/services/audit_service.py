import json
from sqlalchemy.orm import Session
from app.models.audit_log import AuditLog

def log_action(db: Session, actor: str, action: str, entity: str, entity_id: str = "", metadata: dict | None = None):
    item = AuditLog(actor=actor, action=action, entity=entity, entity_id=entity_id, metadata_json=json.dumps(metadata or {}))
    db.add(item)
    db.commit()
    return item
