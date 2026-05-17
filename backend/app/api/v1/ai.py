from fastapi import APIRouter
from pydantic import BaseModel
from app.services.ai_service import summarize_bug

router = APIRouter(prefix="/ai", tags=["ai"])

class AISummaryRequest(BaseModel):
    title: str
    description: str = ""

@router.post("/summarize-bug")
def ai_summary(data: AISummaryRequest):
    return summarize_bug(data.title, data.description)
