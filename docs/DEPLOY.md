# Deployment guide — SYMBA T4.6

This document describes how to deploy the SYMBA T4.6 web application as a
single Docker container exposing the React/Vite frontend + the FastAPI
backend on the same port.

The deployment target for **D4.6** (Public dissemination level per the
Grant Agreement) is a publicly reachable URL; see `docs/implementation/
DATA_COLLECTION_FILE_v1.md` and the consortium internal docs for
hosting details.

---

## Prerequisites

- Docker ≥ 24.0 and Docker Compose v2 (the `docker compose` plugin).
- ~2 GB of free disk for the build (multi-stage discards Node deps
  after the frontend bundle).
- A persistent location for the SQLite database (a Docker volume by
  default; can be a host bind-mount).

## Quick start

```bash
# 1. Copy the example env file and adjust if needed
cp .env.example .env

# 2. Build + run
docker compose -f docker-compose.prod.yml up -d --build

# 3. Verify
curl http://localhost:8088/health
# -> {"status":"ok","version":"0.0.1"}

# 4. Open in browser
open http://localhost:8088
```

The application is now reachable on `http://localhost:8088`. The
SQLite database persists in the named volume `symba-data`.

## Behind a reverse proxy (recommended for public deployment)

The container does not terminate TLS: front it with a reverse proxy
(Caddy / Traefik / nginx). Example Caddy config:

```caddyfile
biobasedisadvisor.symbaproject.eu {
    reverse_proxy symba:8088
}
```

The frontend is built to call the API on **the same origin** it was loaded from (an empty
`VITE_BACKEND_URL` in a production build), so behind any domain no CORS configuration is
needed. Set `BACKEND_CORS_ORIGINS` only if the page is served from a different origin than the API.

## The public domain: biobasedisadvisor.symbaproject.eu

The tool is to live on a subdomain of the project website. **Step by step, for non-specialists:
`docs/GUIDA_DEPLOY_PASSO_PASSO.md`** (in Italian). In short:

```bash
cp .env.example .env     # set SYMBA_DOMAIN, SYMBA_JWT_SECRET, SYMBA_ADMIN_EMAIL
docker compose -f docker-compose.prod.yml -f docker-compose.public.yml up -d --build
```

`docker-compose.public.yml` adds Caddy (`deploy/Caddyfile`: automatic HTTPS, security headers, `noindex` on
`/r/*`, a 20 MB request limit) in front of the app and makes the three secrets mandatory: the command stops
and says which one is missing. The overlay publishes the app's own port on 127.0.0.1 only (`ports: !override`, needs
Docker Compose 2.24+), so it is not reachable on port 8088 from outside: Docker publishes ports through its own firewall
rules, which bypass `ufw`, so this must not depend on a setting that may be forgotten.

What has to exist before it works, and who does it:

1. **DNS** (whoever manages `symbaproject.eu`, the website's administrator): an `A` record for
   `biobasedisadvisor` pointing at the server's public address. Add an `AAAA` record only if the server's IPv6 is
   known to work: Let's Encrypt validates over IPv6 first and fails if it is broken. Host names are case-insensitive: lowercase in
   every configuration. A `CAA` record on `symbaproject.eu`, if any, must allow `letsencrypt.org`.
2. **A server with a public address** where ports 80 and 443 reach Caddy. A machine reachable only through
   Tailscale (as the development one) cannot serve a custom domain; Tailscale Funnel serves `*.ts.net` names only.
3. **Secrets** in `.env`: `SYMBA_JWT_SECRET` (`openssl rand -hex 32`), `SYMBA_ADMIN_EMAIL` (the only address that
   becomes administrator; without it the first person to register would be admin) and, if the instance is
   invite-only, `SYMBA_REGISTRATION_OPEN=false` (only the admin email can still register).
4. **Privacy**: the notice at `/privacy` (draft 3, 2026-12-03) is a draft for legal review. It names the controller
   (ENCO S.r.l.), the contact for privacy requests and the supervisory authority (the Garante), and proposes the legal
   basis (GDPR art. 6(1)(b) and 6(1)(f)) marked "to be confirmed by the controller". Its placeholders are what only the
   controller knows: whether a Data Protection Officer is appointed, data centre country and processing agreement with
   the hosting provider, retention period of the data and of the backup copy pulled off the server, whether the proxy
   keeps access logs. The rest it states as facts of this repository and of the live server (Contabo hosting, nightly
   backups with 14 copies, uvicorn access log rotated 5 x 10 MB, Caddy without an access log, 12-hour tokens, HSTS): if a
   deployment differs, edit the `privacy` block of the locale files to match. It also describes the Terms of use
   (`/terms`, accepted at registration) and the My account page (`/account`: "Download my data" and "Delete my account";
   the admin account cannot be deleted there). Complete and review it before announcing the address.
5. **After the first start**, check from outside with GET requests (the app answers 405 to `HEAD`, so `curl -I` reports a
   failure on a healthy instance): `curl -s -o /dev/null -w "%{http_code} %{content_type}\n" <url>` for
   `/health`, `/brand/logo.png` (200 image/png), `/fonts/pt-sans-latin-400.woff2` (200 font/woff2), `/privacy` and `/terms` (200 text/html),
   then register with the admin email.
6. **Existing saved cases**: after an upgrade run `scripts/rerun_saved_cases.py` (dry run first, then `--apply`).
   A database created before 2026-10-18 needs `scripts/migrate_remove_pathway.py` once, before the first request
   (dry run, then `--apply`): it renames `case_records.pathway_id` to `ilcd_situation` and drops the legacy tables.
   A database created before 2026-11-03 needs `scripts/migrate_add_case_sharing.py` once, before the first request:
   it adds `shared_at`, `prepared_by` and `case_contact` to `case_records` (idempotent; existing cases stay unshared).
   A database created before 2026-12-03 needs `scripts/migrate_add_user_terms.py` once, before the first request (dry run,
   then `--apply`): it adds `terms_accepted_at` and `terms_version` to `users` (idempotent; existing accounts stay without an
   acceptance and are asked to accept the terms of use at their next visit).

Known limits of a public instance, to decide as owner: the report links
`/r/...` are unlisted, not private (a case is public only after its owner shares it). Saving without signing in is off by
default (`SYMBA_ANON_SAVE`, see "Authorization model"): with it on, cases saved without signing in are readable and
writable by anyone who can reach the tool.

## Rate limiting of sign-in and registration

`POST /api/auth/login` and `POST /api/auth/register` are limited per client address by a small in-memory limiter
(`backend/app/auth/ratelimit.py`, no dependency): by default 10 sign-in attempts per 5 minutes and 5 registrations per
hour. Over the limit the answer is `429` with a `Retry-After` header (seconds) and the login page tells the visitor to wait,
in the interface language. Every attempt counts, whatever its outcome; a refused one is not counted, so waiting out the
window is enough. The limiter keeps the address and the time of the attempts in the memory of the process for the length
of the window: nothing is written to disk, and a restart forgets the counts. The privacy notice says so (section 3).

The client is the first address of `X-Forwarded-For` when the header is present, else the address of the connection.
Caddy replaces any `X-Forwarded-For` a visitor sends with the real address, which is what makes the first hop reliable:
**keep the proxy in front**. Reached directly, without a proxy that overwrites the header, a visitor could pick the
address and so get a fresh count for every request. The limiter is per process: it assumes the single uvicorn process
the tool runs as; with several workers each one counts on its own. Visitors behind one shared address (an office, a
university) share one count.

| Variable | Default | Purpose |
|---|---|---|
| `SYMBA_RATE_LIMIT` | `true` | `false` / `0` / `no` / `off` turns the limiter off (the tests do) |
| `SYMBA_LOGIN_RATE_ATTEMPTS` / `SYMBA_LOGIN_RATE_WINDOW_SECONDS` | `10` / `300` | Sign-in attempts allowed per window, and the window |
| `SYMBA_REGISTER_RATE_ATTEMPTS` / `SYMBA_REGISTER_RATE_WINDOW_SECONDS` | `5` / `3600` | Registrations allowed per window, and the window |

A value that is not a positive integer falls back to the default. The variables are read at every request, but a
container only sees a new value after `docker compose up -d` recreates it.

## Environment variables

| Variable | Default | Purpose |
|---|---|---|
| `SYMBA_PUBLIC_PORT` | 8088 | Host port to publish |
| `BACKEND_CORS_ORIGINS` | (defaults to localhost ports) | Comma-separated allowed CORS origins; only needed when the page and the API are on different origins |
| `SYMBA_JWT_SECRET` | (random per process) | Signing secret of the sign-in tokens. **Set it** (for instance `openssl rand -hex 32`) for any public deployment: without it every restart signs everybody out and the secret is not under your control |
| `SYMBA_DB_URL` | `sqlite:////app/backend/data/app.db` | SQLAlchemy URL for the database (production = SQLite; can point to PostgreSQL once auth + multi-tenant land in Phase D) |

## Data backup

The application writes to a single SQLite file. Backup is a file copy:

```bash
docker exec symba-t46 python -c "import sqlite3; s=sqlite3.connect('/app/backend/data/app.db'); d=sqlite3.connect('/tmp/backup.db'); s.backup(d)"
docker cp symba-t46:/tmp/backup.db ./symba-backup-$(date +%F).db
```

(The image has no `sqlite3` command-line tool; the Python backup API used here is safe on a live database.)

**Never run `docker compose down -v`**: it deletes the `symba-data` volume (every saved case) and `caddy-data`
(the HTTPS certificate, which Let's Encrypt will not reissue more than 5 times a week).

## Upgrades

```bash
git pull
docker compose -f docker-compose.prod.yml up -d --build
# The container restarts; the SQLite volume is preserved.
```

If the data model changes (new ORM tables / columns), the app currently
uses `Base.metadata.create_all` on startup: new tables are added
automatically, **but new columns on existing tables are NOT**. A
proper Alembic migration setup is on the Phase D / post-MVP roadmap
(see `CLAUDE.md` § Lavoro deferito noto).

## Logs & monitoring

```bash
docker compose -f docker-compose.prod.yml logs -f
```

Built-in health check: the container declares a `HEALTHCHECK` hitting
`/health` every 30s. `docker ps` shows `(healthy)` once it passes.

External monitoring / telemetry: out-of-scope for the MVP (see
CLAUDE.md). For a production deployment add an APM (e.g. Sentry)
behind a feature-flag.

## What the container bundles

- **Backend**: FastAPI + SQLAlchemy + 5 JSON schema files + DCF schema
  + procedural-mandate census + scripts.
- **Frontend**: pre-built static bundle served by FastAPI via
  `StaticFiles` mount (no Node runtime in the production image).
- **Database**: SQLite at `/app/backend/data/app.db`, persisted in a
  Docker volume.

## Production hardening checklist (Phase D / post-MVP)

- [x] Auth + role-based access control (Phase D: JWT + bcrypt; the admin is
      the address in `SYMBA_ADMIN_EMAIL`, mandatory in the public overlay; the
      first-registered-user rule applies only when it is not set)
- [x] `/api/scoring/*` restricted to the owner of the scored case (admins
      included); see "Authorization model" below
- [ ] Switch to PostgreSQL via `SYMBA_DB_URL` (Phase D)
- [ ] Alembic migrations (post-MVP)
- [ ] Sentry / APM (post-MVP)
- [x] Rate limiting on sign-in and registration (per client address, in memory); see "Rate limiting of sign-in and registration"
- [ ] Rate limiting on `/api/scoring` ingest endpoint (post-MVP)
- [x] Backup automation: on the live server a nightly cron job (03:30) keeps the
      last 14 copies, and a copy is pulled daily to the operator's computer (the
      scripts are not in this repository); see "Data backup" above
- [ ] HTTPS via reverse proxy (Caddy / Traefik / nginx); see above

## Authorization model (what is open, what is not)

| Surface | Anonymous | Authenticated analyst | Admin |
|---|---|---|---|
| `/api/pipeline/*`, `/api/dcf/*` | open | open | open |
| `/api/cases` save | refused (401) | yes, owned by the user | yes |
| `/api/cases` list | empty | own rows only | all rows |
| `/api/cases/{id}` without an owner (`owner_id IS NULL`) | read only | read only | read + write |
| `/api/cases` (owned rows) | hidden (404) | own rows only | all rows |
| `/api/scoring/{case_id}` | follows the owning case | follows the owning case | all |
| `/api/cases/{id}/share` | refused | own rows only | all rows |
| `/api/public/report/*` (share links) | shared cases only (404 otherwise) | same | same |
| `/api/cases/aggregate/breakdown` (cases dashboard) | counts of **all** saved cases, shared or not (total; by ILCD situation, costing type, sector and concentration of the interactions); never content or owner | same | same |
| `/api/public/countries`, `/api/public/region/*` (country pages) | count and list shared cases only | same | same |
| `/api/auth/me/export`, `/api/auth/me/summary` | refused (401) | own account and own cases only | same (never other users' cases) |
| `DELETE /api/auth/me` (password required) | refused (401) | deletes own account, cases, DCF content and scores | refused (409) for `SYMBA_ADMIN_EMAIL` |

The table is the default. `SYMBA_ANON_SAVE=true` restores the pre-2026-11-02
flow: visitors save without signing in, cases without an owner are listed to
and writable by everyone. Leave it off on a public deployment: with it on, any
visitor can delete or overwrite another visitor's study.

Two deliberate gaps to keep in mind before announcing a public URL:

1. **Share links are unlisted, not private.** Since 2026-11-03 a saved case
   is public only once its owner shares it from the share dialog (and stops
   being public when sharing is turned off); then `/r/:slug/:audience` and
   `/api/public/report/:slug` resolve for anyone who has the URL. Slugs end in
   8 hex digits and the public payload leaves out flow notes, quantities,
   sites, scenarios and diagnostics, but the answers and the flow names are
   readable: do not share a case with confidential data. The name and contact
   written in "Prepared by" are published by the owner's choice; the privacy
   notice says so (section 5).

2. **The cases dashboard counts every saved case.** `GET /api/cases/aggregate/breakdown` needs no sign-in and counts all
   saved cases, shared or not. It returns only the total and four tables of counts (ILCD situation, costing type,
   sector, concentration of the interactions: the fields `ilcd_situation`, `lcc_type`, Q6a and the sector declared on
   each flow, Q7), with no case name, content or owner. The country pages (`/api/public/countries`,
   `/api/public/region/*`) count and list shared cases only. The privacy notice says so (section 5, "Who can see it").

The pipeline and DCF endpoints are stateless computations over the body
the caller posts, so they carry no data of other users; they are left
open on purpose.

---

This Project has received funding from the European Union's Horizon
Europe Research and Innovation Programme under Grant Agreement N.
101135562 (www.symbaproject.eu).
