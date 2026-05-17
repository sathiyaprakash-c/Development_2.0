import time
from collections import defaultdict
from fastapi import Request, HTTPException

_bucket = defaultdict(list)

async def simple_rate_limit(request: Request, max_requests: int = 100, window_seconds: int = 60):
    ip = request.client.host if request.client else "unknown"
    now = time.time()
    _bucket[ip] = [t for t in _bucket[ip] if now - t < window_seconds]
    if len(_bucket[ip]) >= max_requests:
        raise HTTPException(status_code=429, detail="Too many requests")
    _bucket[ip].append(now)
