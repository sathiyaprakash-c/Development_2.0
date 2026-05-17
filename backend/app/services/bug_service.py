from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.models.bug import Bug
from app.schemas.bug import BugCreate, BugUpdate
from app.services.audit_service import log_action

class BugService:
    def list(self, db: Session, q: str = "", status: str = "", skip: int = 0, limit: int = 50):
        query = db.query(Bug).filter(Bug.is_deleted == False)
        if q:
            like = f"%{q}%"
            query = query.filter(or_(Bug.title.ilike(like), Bug.description.ilike(like), Bug.tags.ilike(like)))
        if status:
            query = query.filter(Bug.status == status)
        return query.order_by(Bug.created_at.desc()).offset(skip).limit(limit).all()

    def create(self, db: Session, data: BugCreate, actor: str = "demo"):
        bug = Bug(**data.model_dump())
        db.add(bug)
        db.commit()
        db.refresh(bug)
        log_action(db, actor, "created", "bug", str(bug.id), {"title": bug.title})
        return bug

    def update(self, db: Session, bug_id: int, data: BugUpdate, actor: str = "demo"):
        bug = db.get(Bug, bug_id)
        if not bug or bug.is_deleted:
            return None
        for key, value in data.model_dump(exclude_unset=True).items():
            setattr(bug, key, value)
        db.commit()
        db.refresh(bug)
        log_action(db, actor, "updated", "bug", str(bug.id), data.model_dump(exclude_unset=True))
        return bug

    def soft_delete(self, db: Session, bug_id: int, actor: str = "demo"):
        bug = db.get(Bug, bug_id)
        if not bug:
            return False
        bug.is_deleted = True
        db.commit()
        log_action(db, actor, "deleted", "bug", str(bug.id))
        return True
