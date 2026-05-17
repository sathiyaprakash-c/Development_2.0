from fastapi import APIRouter
from app.schemas.auth import LoginRequest, TokenResponse
from app.core.security import create_access_token

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/login", response_model=TokenResponse)
def login(data: LoginRequest):
    # Learning mode: any valid email/password works. Replace with DB user check later.
    role = "admin" if data.email.startswith("admin") else "user"
    return TokenResponse(access_token=create_access_token(data.email, role), role=role)
