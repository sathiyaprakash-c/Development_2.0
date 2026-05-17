from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.schemas.bug import BugCreate, BugUpdate, BugOut
from app.services.bug_service import BugService
from app.api.deps import get_current_user

router = APIRouter(prefix="/bugs", tags=["bugs"])
service = BugService()

def notify_bug_created(title: str):
    print(f"Background notification: new bug created - {title}")

@router.get("", response_model=list[BugOut])
def list_bugs(q: str = "", status: str = "", skip: int = 0, limit: int = 50, db: Session = Depends(get_db)):
    return service.list(db, q=q, status=status, skip=skip, limit=limit)

@router.post("", response_model=BugOut)
def create_bug(data: BugCreate, background_tasks: BackgroundTasks, db: Session = Depends(get_db), user=Depends(get_current_user)):
    bug = service.create(db, data, actor=user.get("sub", "demo"))
    background_tasks.add_task(notify_bug_created, bug.title)
    return bug

@router.patch("/{bug_id}", response_model=BugOut)
def update_bug(bug_id: int, data: BugUpdate, db: Session = Depends(get_db), user=Depends(get_current_user)):
    bug = service.update(db, bug_id, data, actor=user.get("sub", "demo"))
    if not bug:
        raise HTTPException(status_code=404, detail="Bug not found")
    return bug

@router.delete("/{bug_id}")
def delete_bug(bug_id: int, db: Session = Depends(get_db), user=Depends(get_current_user)):
    ok = service.soft_delete(db, bug_id, actor=user.get("sub", "demo"))
    if not ok:
        raise HTTPException(status_code=404, detail="Bug not found")
    return {"deleted": True}
