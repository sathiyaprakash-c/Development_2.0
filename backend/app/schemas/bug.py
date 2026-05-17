from pydantic import BaseModel, Field
from datetime import datetime

class BugBase(BaseModel):
    title: str = Field(min_length=3, max_length=255)
    description: str = ""
    status: str = "todo"
    priority: str = "medium"
    severity: str = "minor"
    tags: str = ""

class BugCreate(BugBase):
    pass

class BugUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    status: str | None = None
    priority: str | None = None
    severity: str | None = None
    tags: str | None = None

class BugOut(BugBase):
    id: int
    created_at: datetime | None = None
    updated_at: datetime | None = None

    class Config:
        from_attributes = True
