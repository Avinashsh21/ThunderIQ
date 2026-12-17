import time
from collections import defaultdict, deque
from functools import wraps
from flask import jsonify, request

def err(msg, code=400): return jsonify(error=msg), code

_hits = defaultdict(deque)
def rate_limit(n=10, per=60):
    """Simple in-memory limiter (per client IP). Use Redis-backed limits in production."""
    def deco(fn):
        @wraps(fn)
        def w(*a, **k):
            q = _hits[(fn.__name__, request.remote_addr)]; t = time.time()
            while q and t - q[0] > per: q.popleft()
            if len(q) >= n: return err("too many requests, try again shortly", 429)
            q.append(t); return fn(*a, **k)
        return w
    return deco
