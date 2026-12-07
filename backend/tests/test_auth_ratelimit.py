"""Rate limiting of sign-in and registration (app.auth.ratelimit)."""
from __future__ import annotations

import threading
from types import SimpleNamespace

import pytest

from app.auth import ratelimit
from app.auth.ratelimit import Rule, SlidingWindowLimiter, client_address

PASSWORD = "hunter2-strong"


@pytest.fixture()
def limiter_on(monkeypatch):
    """The tests run with the limiter off (conftest); these turn it on."""
    monkeypatch.setenv("SYMBA_RATE_LIMIT", "true")


def _register(client, email: str, headers: dict | None = None):
    return client.post(
        "/api/auth/register",
        json={"email": email, "password": PASSWORD, "accept_terms": True},
        headers=headers or {},
    )


def _login(client, email: str = "nobody@example.eu", password: str = "wrong-password", headers: dict | None = None):
    return client.post("/api/auth/login", json={"email": email, "password": password}, headers=headers or {})


# ---------------------------------------------------------------------------
# The window itself
# ---------------------------------------------------------------------------


def test_window_allows_up_to_the_limit_then_refuses_with_the_seconds_to_wait():
    lim = SlidingWindowLimiter()
    rule = Rule("login", attempts=3, window_seconds=60)
    assert [lim.hit(rule, "1.2.3.4", now=t) for t in (0.0, 1.0, 2.0)] == [None, None, None]
    # the oldest attempt (t=0) leaves the window at t=60
    assert lim.hit(rule, "1.2.3.4", now=10.0) == 50
    assert lim.hit(rule, "1.2.3.4", now=59.5) == 1  # never 0


def test_refused_attempts_do_not_extend_the_wait():
    lim = SlidingWindowLimiter()
    rule = Rule("login", attempts=1, window_seconds=60)
    assert lim.hit(rule, "a", now=0.0) is None
    for t in (1.0, 5.0, 30.0):
        assert lim.hit(rule, "a", now=t) is not None
    assert lim.hit(rule, "a", now=60.0) is None  # one window after the first attempt, not the last refusal


def test_window_slides_instead_of_resetting_all_at_once():
    lim = SlidingWindowLimiter()
    rule = Rule("login", attempts=2, window_seconds=100)
    assert lim.hit(rule, "a", now=0.0) is None
    assert lim.hit(rule, "a", now=50.0) is None
    assert lim.hit(rule, "a", now=60.0) == 40
    assert lim.hit(rule, "a", now=100.0) is None  # the attempt at 0 is out, the one at 50 still counts
    assert lim.hit(rule, "a", now=101.0) is not None


def test_clients_and_rules_are_counted_apart():
    lim = SlidingWindowLimiter()
    login = Rule("login", attempts=1, window_seconds=60)
    register = Rule("register", attempts=1, window_seconds=60)
    assert lim.hit(login, "a", now=0.0) is None
    assert lim.hit(login, "a", now=1.0) is not None
    assert lim.hit(login, "b", now=1.0) is None
    assert lim.hit(register, "a", now=1.0) is None


def test_expired_addresses_are_swept_so_memory_does_not_grow(monkeypatch):
    monkeypatch.setattr(ratelimit, "_SWEEP_ABOVE", 10)
    lim = SlidingWindowLimiter()
    rule = Rule("login", attempts=5, window_seconds=60)
    for i in range(50):
        lim.hit(rule, f"10.0.0.{i}", now=0.0)
    lim.hit(rule, "late", now=1000.0)
    assert lim.tracked() <= 2


def test_concurrent_attempts_never_exceed_the_limit():
    lim = SlidingWindowLimiter()
    rule = Rule("login", attempts=20, window_seconds=600)
    allowed: list[int | None] = []
    guard = threading.Lock()

    def worker() -> None:
        for _ in range(25):
            result = lim.hit(rule, "same", now=1.0)
            with guard:
                allowed.append(result)

    threads = [threading.Thread(target=worker) for _ in range(8)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    assert len(allowed) == 200
    assert sum(1 for r in allowed if r is None) == 20


# ---------------------------------------------------------------------------
# Who the client is
# ---------------------------------------------------------------------------


def _request(headers: dict[str, str], host: str | None = "10.0.0.7"):
    return SimpleNamespace(headers={k.lower(): v for k, v in headers.items()}, client=SimpleNamespace(host=host) if host else None)


def test_client_is_the_first_forwarded_address():
    assert client_address(_request({"X-Forwarded-For": "203.0.113.9, 10.1.1.1, 10.2.2.2"})) == "203.0.113.9"
    assert client_address(_request({"X-Forwarded-For": "  203.0.113.9  "})) == "203.0.113.9"


def test_client_falls_back_to_the_connection_address():
    assert client_address(_request({})) == "10.0.0.7"
    assert client_address(_request({"X-Forwarded-For": ""})) == "10.0.0.7"
    assert client_address(_request({"X-Forwarded-For": " , "})) == "10.0.0.7"
    assert client_address(_request({}, host=None)) == "unknown"


# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------


def test_defaults_are_ten_logins_in_five_minutes_and_five_registrations_in_an_hour(monkeypatch):
    for name in (
        "SYMBA_LOGIN_RATE_ATTEMPTS",
        "SYMBA_LOGIN_RATE_WINDOW_SECONDS",
        "SYMBA_REGISTER_RATE_ATTEMPTS",
        "SYMBA_REGISTER_RATE_WINDOW_SECONDS",
    ):
        monkeypatch.delenv(name, raising=False)
    assert (ratelimit.login_rule().attempts, ratelimit.login_rule().window_seconds) == (10, 300)
    assert (ratelimit.register_rule().attempts, ratelimit.register_rule().window_seconds) == (5, 3600)


def test_environment_overrides_and_bad_values_fall_back(monkeypatch):
    monkeypatch.setenv("SYMBA_LOGIN_RATE_ATTEMPTS", "3")
    monkeypatch.setenv("SYMBA_LOGIN_RATE_WINDOW_SECONDS", "60")
    assert (ratelimit.login_rule().attempts, ratelimit.login_rule().window_seconds) == (3, 60)
    for bad in ("", "abc", "0", "-4", "2.5"):
        monkeypatch.setenv("SYMBA_REGISTER_RATE_ATTEMPTS", bad)
        assert ratelimit.register_rule().attempts == 5


@pytest.mark.parametrize("value", ["false", "0", "no", "off", "FALSE"])
def test_the_limiter_can_be_turned_off(monkeypatch, value):
    monkeypatch.setenv("SYMBA_RATE_LIMIT", value)
    assert not ratelimit.rate_limit_enabled()


def test_the_limiter_is_on_unless_turned_off(monkeypatch):
    monkeypatch.delenv("SYMBA_RATE_LIMIT", raising=False)
    assert ratelimit.rate_limit_enabled()


# ---------------------------------------------------------------------------
# The endpoints
# ---------------------------------------------------------------------------


def test_login_is_refused_with_429_and_retry_after_after_ten_attempts(client, limiter_on):
    for _ in range(10):
        assert _login(client).status_code == 401
    r = _login(client)
    assert r.status_code == 429
    assert "Too many sign-in attempts" in r.json()["detail"]
    assert 1 <= int(r.headers["Retry-After"]) <= 300


def test_a_blocked_client_cannot_sign_in_even_with_the_right_password(client, limiter_on, monkeypatch):
    monkeypatch.setenv("SYMBA_LOGIN_RATE_ATTEMPTS", "2")
    assert _register(client, "alice@example.eu").status_code == 201
    assert _login(client, "alice@example.eu", "wrong-password").status_code == 401
    assert _login(client, "alice@example.eu", "wrong-password").status_code == 401
    assert _login(client, "alice@example.eu", PASSWORD).status_code == 429


def test_registration_is_refused_with_429_after_five_attempts_in_an_hour(client, limiter_on):
    for i in range(5):
        assert _register(client, f"user{i}@example.eu").status_code == 201
    r = _register(client, "user5@example.eu")
    assert r.status_code == 429
    assert "Too many registration attempts" in r.json()["detail"]
    assert 1 <= int(r.headers["Retry-After"]) <= 3600


def test_refused_registrations_count_too(client, limiter_on, monkeypatch):
    monkeypatch.setenv("SYMBA_REGISTER_RATE_ATTEMPTS", "2")
    first = _register(client, "alice@example.eu")
    assert first.status_code == 201
    assert _register(client, "alice@example.eu").status_code == 400  # already registered, still an attempt
    assert _register(client, "bob@example.eu").status_code == 429


def test_login_and_registration_have_separate_counts(client, limiter_on, monkeypatch):
    monkeypatch.setenv("SYMBA_LOGIN_RATE_ATTEMPTS", "1")
    assert _login(client).status_code == 401
    assert _login(client).status_code == 429
    assert _register(client, "alice@example.eu").status_code == 201


def test_clients_behind_the_proxy_are_told_apart_by_the_forwarded_address(client, limiter_on, monkeypatch):
    monkeypatch.setenv("SYMBA_LOGIN_RATE_ATTEMPTS", "2")
    one = {"X-Forwarded-For": "203.0.113.1"}
    two = {"X-Forwarded-For": "203.0.113.2, 10.0.0.9"}
    assert _login(client, headers=one).status_code == 401
    assert _login(client, headers=one).status_code == 401
    assert _login(client, headers=one).status_code == 429
    # a second visitor behind the same proxy is not blocked by the first
    assert _login(client, headers=two).status_code == 401
    # the proxy's own hops after the first address do not matter
    assert _login(client, headers={"X-Forwarded-For": "203.0.113.1, 10.0.0.5"}).status_code == 429


def test_the_limit_is_off_in_the_tests_unless_a_test_turns_it_on(client):
    for _ in range(15):
        assert _login(client).status_code == 401
    for i in range(7):
        assert _register(client, f"user{i}@example.eu").status_code == 201


def test_other_endpoints_are_not_limited(client, limiter_on, monkeypatch):
    monkeypatch.setenv("SYMBA_LOGIN_RATE_ATTEMPTS", "1")
    assert _login(client).status_code == 401
    assert _login(client).status_code == 429
    assert client.get("/api/health").status_code == 200
    assert client.get("/api/auth/me").status_code == 401
