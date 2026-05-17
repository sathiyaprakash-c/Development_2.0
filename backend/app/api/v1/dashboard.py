from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.db.session import get_db
from app.models.bug import Bug

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

@router.get("/stats")
def stats(db: Session = Depends(get_db)):
    total = db.query(Bug).filter(Bug.is_deleted == False).count()
    by_status = dict(db.query(Bug.status, func.count(Bug.id)).filter(Bug.is_deleted == False).group_by(Bug.status).all())
    by_priority = dict(db.query(Bug.priority, func.count(Bug.id)).filter(Bug.is_deleted == False).group_by(Bug.priority).all())
    return {"total": total, "by_status": by_status, "by_priority": by_priority}
