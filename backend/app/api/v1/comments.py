from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.comment import Comment
from app.schemas.comment import CommentCreate, CommentOut
from app.api.deps import get_current_user

router = APIRouter(prefix="/bugs/{bug_id}/comments", tags=["comments"])

@router.get("", response_model=list[CommentOut])
def list_comments(bug_id: int, db: Session = Depends(get_db)):
    return db.query(Comment).filter(Comment.bug_id == bug_id).order_by(Comment.created_at.desc()).all()

@router.post("", response_model=CommentOut)
def add_comment(bug_id: int, data: CommentCreate, db: Session = Depends(get_db), user=Depends(get_current_user)):
    comment = Comment(bug_id=bug_id, body=data.body)
    db.add(comment)
    db.commit()
    db.refresh(comment)
    return comment
