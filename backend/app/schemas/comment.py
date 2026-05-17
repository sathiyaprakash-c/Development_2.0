from pydantic import BaseModel
from datetime import datetime

class CommentCreate(BaseModel):
    body: str

class CommentOut(BaseModel):
    id: int
    bug_id: int
    body: str
    created_at: datetime | None = None

    class Config:
        from_attributes = True
