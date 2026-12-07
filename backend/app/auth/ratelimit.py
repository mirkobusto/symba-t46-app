"""A small in-memory rate limiter for sign-in and registration.

Sliding window per client address, kept in the memory of the process (the tool runs as one
uvicorn process; a restart forgets the counts, which is acceptable for a brake on guessing
passwords and on mass sign-ups). No dependency.

Configuration, read at every request so a test or an operator can change it without a restart:

* ``SYMBA_RATE_LIMIT``                  ``false`` / ``0`` / ``no`` / ``off`` turns the limiter off (default: on)
* ``SYMBA_LOGIN_RATE_ATTEMPTS``         attempts allowed per window on ``POST /api/auth/login`` (default 10)
* ``SYMBA_LOGIN_RATE_WINDOW_SECONDS``   length of that window (default 300, five minutes)
* ``SYMBA_REGISTER_RATE_ATTEMPTS``      attempts allowed per window on ``POST /api/auth/register`` (default 5)
* ``SYMBA_REGISTER_RATE_WINDOW_SECONDS`` length of that window (default 3600, one hour)

Every attempt counts, whatever its outcome (a wrong password, an already registered address, a
refused form). A value that is not a positive integer falls back to the default.

The client is the first address of ``X-Forwarded-For`` when the header is present (the Caddy proxy
of the public deployment sets it and replaces any value a visitor sends), else the address of the
connection. Exposed directly, without a proxy that overwrites the header, a visitor could choose
the header and so choose the key: keep the proxy in front, or turn the limiter off.
"""
from __future__ import annotations

import math
import os
import threading
import time
from collections import deque
from dataclasses import dataclass

from fastapi import HTTPException, Request, status

# Past this many tracked addresses a sweep drops the ones whose window has expired.
_SWEEP_ABOVE = 2048


@dataclass(frozen=True)
class Rule:
    """``attempts`` allowed in a sliding window of ``window_seconds``."""

    name: str
    attempts: int
    window_seconds: int


class SlidingWindowLimiter:
    """Thread-safe sliding-window counter keyed by (rule name, client address)."""

    def __init__(self) -> None:
        self._lock = threading.Lock()
        # key -> (window length in seconds, times of the attempts still inside the window)
        self._hits: dict[tuple[str, str], tuple[int, deque[float]]] = {}

    def reset(self) -> None:
        with self._lock:
            self._hits.clear()

    def hit(self, rule: Rule, client: str, now: float | None = None) -> int | None:
        """Record one attempt. Return None when it is allowed, or the number of seconds to wait
        (at least 1) when the client has used up the window. A refused attempt is not recorded,
        so waiting out the window is enough."""
        t = time.monotonic() if now is None else now
        key = (rule.name, client)
        with self._lock:
            if len(self._hits) > _SWEEP_ABOVE:
                self._sweep(t)
            _, window = self._hits.setdefault(key, (rule.window_seconds, deque()))
            self._hits[key] = (rule.window_seconds, window)
            while window and window[0] <= t - rule.window_seconds:
                window.popleft()
            if len(window) >= rule.attempts:
                return max(1, math.ceil(window[0] + rule.window_seconds - t))
            window.append(t)
            return None

    def tracked(self) -> int:
        """How many (rule, address) pairs are held in memory."""
        with self._lock:
            return len(self._hits)

    def _sweep(self, now: float) -> None:
        for key in [k for k, (length, w) in self._hits.items() if not w or w[-1] <= now - length]:
            del self._hits[key]


limiter = SlidingWindowLimiter()


def rate_limit_enabled() -> bool:
    return (os.environ.get("SYMBA_RATE_LIMIT") or "true").strip().lower() not in {"false", "0", "no", "off"}


def _positive_int(env_name: str, default: int) -> int:
    raw = (os.environ.get(env_name) or "").strip()
    try:
        value = int(raw)
    except ValueError:
        return default
    return value if value > 0 else default


def login_rule() -> Rule:
    return Rule(
        "login",
        _positive_int("SYMBA_LOGIN_RATE_ATTEMPTS", 10),
        _positive_int("SYMBA_LOGIN_RATE_WINDOW_SECONDS", 300),
    )


def register_rule() -> Rule:
    return Rule(
        "register",
        _positive_int("SYMBA_REGISTER_RATE_ATTEMPTS", 5),
        _positive_int("SYMBA_REGISTER_RATE_WINDOW_SECONDS", 3600),
    )


def client_address(request: Request) -> str:
    """The visitor's address: first hop of X-Forwarded-For, else the connection's."""
    forwarded = request.headers.get("x-forwarded-for", "")
    first = forwarded.split(",")[0].strip()
    if first:
        return first
    return request.client.host if request.client else "unknown"


def _retry_text(seconds: int) -> str:
    if seconds >= 3600:
        hours = math.ceil(seconds / 3600)
        return f"{hours} hour{'s' if hours != 1 else ''}"
    if seconds >= 120:
        return f"{math.ceil(seconds / 60)} minutes"
    return f"{seconds} second{'s' if seconds != 1 else ''}" if seconds < 60 else "1 minute"


def _enforce(request: Request, rule: Rule, what: str) -> None:
    if not rate_limit_enabled():
        return
    wait = limiter.hit(rule, client_address(request))
    if wait is not None:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=f"Too many {what} attempts. Try again in {_retry_text(wait)}.",
            headers={"Retry-After": str(wait)},
        )


def limit_login(request: Request) -> None:
    """FastAPI dependency for ``POST /api/auth/login``."""
    _enforce(request, login_rule(), "sign-in")


def limit_register(request: Request) -> None:
    """FastAPI dependency for ``POST /api/auth/register``."""
    _enforce(request, register_rule(), "registration")
