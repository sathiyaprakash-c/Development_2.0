from fastapi import FastAPI, Request, Depends
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import get_settings
from app.core.rate_limit import simple_rate_limit
from app.db.base import Base
from app.db.session import engine
from app.models import User, Bug, Comment, AuditLog
from app.api.v1.auth import router as auth_router
from app.api.v1.bugs import router as bugs_router
from app.api.v1.comments import router as comments_router
from app.api.v1.dashboard import router as dashboard_router
from app.api.v1.ai import router as ai_router
from app.api.v1.ws import router as ws_router

settings = get_settings()
Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.app_name, version="2.0.0", docs_url="/docs")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in settings.cors_origins.split(",")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def security_headers(request: Request, call_next):
    await simple_rate_limit(request)
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    return response

@app.get("/health")
def health():
    return {"status": "ok", "app": settings.app_name, "environment": settings.environment}

app.include_router(auth_router, prefix="/api/v1")
app.include_router(bugs_router, prefix="/api/v1")
app.include_router(comments_router, prefix="/api/v1")
app.include_router(dashboard_router, prefix="/api/v1")
app.include_router(ai_router, prefix="/api/v1")
app.include_router(ws_router)
