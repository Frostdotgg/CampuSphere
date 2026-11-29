## Current authority — November 27, 2026

Start with [current authority](docs/current-authority.md) and the [November 27 handoff](docs/session-handoff-2026-11-27.md).
Use the current [grounding prompts](docs/new-session-grounding-prompts.md) for a new session.

The owner reported that the team passed the Final Defence. The next work is
the final RSC system changes. Ground, report and wait for the owner’s final RSC list.

## Historical source archive

The material below retains earlier evidence, instructions, and approvals as
dated history. Use the November 27 authority and prompts for new sessions.

<!-- NOVEMBER 27 ARCHIVED SOURCE START -->
<!-- NOVEMBER 7 AUTHORITY START -->
## Current handoff authority — November 7, 2026

Read docs/current-authority.md and docs/session-handoff-2026-11-07.md first;
copy the current role prompt from docs/new-session-grounding-prompts.md.
Accepted runtime source 02e1431; November 7 focused Production acceptance passed.
This documentation publication is separately authorized: one scoped commit,
one normal main push and its automatic unpromoted build. Final identities and
actual outcomes belong in an external receipt; this notice does not presume success.
No promotion or settings change is authorized. Older approvals are dated history
and grant no future authority. New sessions ground read-only, report and wait.
<!-- NOVEMBER 7 AUTHORITY END -->

Last updated: 2026-11-07 (Asia/Manila)

## November 7 reading route and historical status

Use docs/current-authority.md and docs/session-handoff-2026-11-07.md for the
accepted Node 24 release and current source map. This entry is a documentation-only
closeout; it does not renew the archived application evidence or release authority.
The complete previous document follows as dated history.

## Historical source archive — November 4 and earlier

Everything below the marker preserves the prior document unchanged. Its old
"current", candidate, pending-work and permission statements describe their original
dates. They are superseded by the November 7 authority and grant no future approval.

<!-- NOVEMBER 7 ARCHIVED SOURCE START -->
<!-- NOVEMBER 4 AUTHORITY START -->
## Current handoff authority — November 4, 2026

Read docs/current-authority.md and docs/session-handoff-2026-11-04.md first;
copy the current role prompt from docs/new-session-grounding-prompts.md.
Runtime source 59aaf6b; October 27 Production acceptance is dated evidence,
not fresh November 4 application verification. Documentation publication is
a separately authorized scoped task; final identity/outcome is external.
Older sections below are historical and grant no current or future approval.
New sessions ground read-only, report and wait for a focused owner request.
<!-- NOVEMBER 4 AUTHORITY END -->

Last updated: 2026-11-04 (Asia/Manila)

Current runtime is 217 files / 8,670,034 bytes, stylesheet v14 and shell v61
with 21 assets. Read the current authority for the complete fingerprint, dated
release, four editable instruction lists, Guest restrictions and safe workflow.
This entry point is updated; the original body below is historical.

## Historical source archive — through October 24, 2026

The following archive preserves the prior source record. Its old "current",
candidate, permission and pending-work statements describe their original dates.
They do not override the November 4 authority or authorize repeating completed work.

<!-- NOVEMBER 4 ARCHIVED SOURCE START -->
<!-- OCTOBER 24 AUTHORITY START -->
## Historical handoff authority — October 24, 2026 (superseded)

Read `docs/current-authority.md` and `docs/session-handoff-2026-10-24.md`
first; copy the current role prompt from `docs/new-session-grounding-prompts.md`.
Reviewed documentation publication: one scoped commit and normal push to main.
Automatic unpromoted builds are allowed; Production promotion is not authorized.
Released runtime source is `2c0a1bf`; final deployment
`dpl_Dkjck5qX73P1jpZryiP7iT3hGkk4` is dated October 23 evidence.
Campus-wide is Events-only; cache v56, stylesheet v13, migration sources through
0029. Older releases, candidates and instructions below are historical when
they conflict with current authority. A new session grounds read-only, reports
and stops; editable Walking Steps is discussed, not approved.
<!-- OCTOBER 24 AUTHORITY END -->

<!-- DEPARTMENT NEWS RELEASE START -->
## Historical Department News product release (October 21, 2026; verified)

Read `docs/department-news-release-2026-10-21.md` first. Product source
`0968b5d107b69166301e9c80350d3f7c6a7ffcbb`, deployment
`dpl_7wPtbzKtFUuGAENtYWHHxGz4DJZJ`, was verified Ready / Production /
Current on https://campusphere-cspc.vercel.app. The documentation successor
uses the same runtime; its final identity and closing watch belong in the
external receipt. Recompute live Git/deployment truth before future work.

The owner completed additive Supabase migration 0029 after a validated external
backup; read-only checks preserved original data and verified constraints,
defaults and server-only RPCs. Cache v54 and stylesheet v13 are current source.
Department Administrators use only /admin/news and its required operations;
editing is shared across departments, with audience and draft privacy retained.
The three tracked test records were removed and both former sessions denied.
Seven permanent accounts remain owner-created after release closure.

The earlier local-only candidate notices and grounding prompts below are
historical implementation instructions, superseded for this explicit release.
Preserve the later session fixes and dated warning/monitoring limitations.
No shared MySQL migration, schedule cleanup or ICTU deployment is authorized.
This completed release grants no future data, account or deployment permission.
<!-- DEPARTMENT NEWS RELEASE END -->

# CampuSphere

<!-- DEPARTMENT NEWS CANDIDATE START -->
## Historical Local Department News candidate (2026-10-21; not deployed) — superseded; do not execute

Read `docs/department-news-admin.md` first for the current local work on
`codex/department-news-admin`, based on `71946ab`. Department Administrators
are editor-only accounts, with shared editing across all seven departments and
University-wide posts. The candidate prepares migration 0029 and cache v54;
the published application below remains source 38fd296, cache v53 and prior
owner-applied migrations through 0028. This task authorizes local implementation
and isolated tests only: no commit, push, deployment, shared-database migration
or live account creation. Preserve protected files and dated release evidence.
<!-- DEPARTMENT NEWS CANDIDATE END -->


October 20 release: room scheduling is retired; floor/room descriptions and
73 private Info room markers remain. See docs/room-scheduling-release-2026-10-20.md
for the verified product release, tests and limits. Remaining schedule-data
cleanup and ICTU deployment are separate owner tasks.

CampuSphere is an Express 5 + EJS server-rendered web app that delivers a virtual campus map tour for **Camarines Sur Polytechnic Colleges (CSPC)**. It provides authenticated access for students, instructors, guests, and admins, with role-aware navigation, profile management, an interactive campus map, and an admin CRUD dashboard for users, news, events, and buildings.

## Features

- Server-rendered EJS views with shared partials (`head`, `navbar`, `dash-navbar`, `footer`).
- Session-based authentication (`express-session` + `bcrypt`) with Google OAuth as a second sign-in path.
- Role-based access control (`student-cspc`, `instructor`, `admin`, `department-admin`, `guest`) via `middleware/roleAuth.js`.
- Signed-in guests can browse every building and 360 scene; VR information hotspots require explicit guest approval. Room scheduling is retired in the published release.
- Department Administrators use only `/admin/news` and required operations;
  the main Administrator manages these accounts through User Management.
- News offers seven departments; Events also offers Campus-wide (stored as
  `university-wide`). Content labels never override audience or draft privacy.
- Events are filtered server-side by the administrator-selected audience:
  everyone, guest, CSPC student, instructor, or admin.
- Domain-to-role mapping at OAuth registration (`@my.cspc.edu.ph` → student, `@cspc.edu.ph` → instructor, `@gmail.com` → guest).
- Admin namespace at `/admin` with JSON CRUD endpoints under `/admin/api/*` for users, news, events, and buildings.
- Administrator-drawn directional edge geometry automatically supplies rounded
  Haversine distance and 1.2 m/s walk-time metrics without deleting/recreating
  existing routes.
- Vehicle/Walking 2D selection online and offline, with independently drawn
  walking paths, dashed blue entrance/red return, and an Administrator editor.
  Walking return reverses its saved path; Vehicle return stays independently drawn.
- Building and 360-scene media may reference approved
  Cloudinary or Google Drive files; Drive images use an authenticated
  same-origin proxy.
- Dual-backend repository persistence: Supabase/PostgreSQL in Production and a
  shared `mysql2/promise` pool (`config/db.js`) for local/fallback work.
- Idempotent seed script that creates the database, applies the schema, and inserts default content.

## Historical source and handoff (2026-10-24; superseded)

Read docs/current-authority.md and docs/session-handoff-2026-10-24.md first.
The released runtime baseline is 2c0a1bf; final October 23 deployment is
dpl_Dkjck5qX73P1jpZryiP7iT3hGkk4. The owner authorized this documentation
publication as one reviewed commit and normal push; the resulting SHA and
push/build outcome belong in the external publication receipt. Recompute live
Git truth. Automatic unpromoted builds are allowed; Production promotion and
cleanup are not authorized. Campus-wide is Events-only; News/accounts retain
seven departments. New sessions ground, report and wait for a focused task.

## Tech Stack

- **Runtime:** Node.js
- **Server:** Express 5
- **Views:** EJS
- **Database:** Supabase/PostgreSQL in Production; MySQL
  (`mysql2/promise`) for local development, fallback, and rehearsal
- **Auth:** `express-session`, `bcrypt`, Google OAuth 2.0
- **Maps/VR:** Leaflet, MapLibre GL JS, OpenStreetMap/PMTiles, Pannellum
- **Media delivery:** validated Cloudinary or Google Drive references
- **Security:** role authorization, CSRF, rate limiting, Supabase RLS/server-only
  grants, nonce-based CSP, and Helmet security headers
- **Offline:** service worker, IndexedDB package management, and PMTiles
- **Deployment:** Vercel demo/UAT and Docker Compose/ICTU arrangements
- **Config:** `dotenv`

## Project Structure

```
.
├── config/              # DB pool and other config
├── controllers/         # Feature controllers (auth, profile, map, admin*)
├── database/            # schema.sql + seed.js
├── docs/                # current authority, handoff, deployment, evidence
├── middleware/          # login/role, CSRF, rate limits, security headers
├── models/              # Static data used by the seed script
├── public/              # Static assets (css, js, images)
├── routes/              # Route modules mounted in server.js
├── views/               # EJS templates (admin/, partials/)
└── server.js            # App entrypoint
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- MySQL for local/fallback work and/or an owner-configured Supabase project

### Installation

```bash
git clone <repo-url>
cd "CampuSphere v1"
npm ci
```

### Environment Variables

Create a `.env` file in the project root:

```
SESSION_SECRET=replace-with-a-long-random-string
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=campusphere_db
PORT=3000

# Optional — required for Google sign-in
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=http://localhost:3000/auth/callback
```

If `GOOGLE_CLIENT_ID` or `GOOGLE_CLIENT_SECRET` is missing, the OAuth flow is silently disabled and `/auth/google` redirects back to `/auth?error=oauth_failed`.

#### Supabase (cloud data target)

#### Admin-managed instructor profiles (pushed source release, 2026-09-07)

Admin user creation and editing now preserve the one-to-one role-profile
invariant for instructors on both MySQL and Supabase. Creating an instructor,
or promoting an existing account to instructor, creates exactly one minimal
`instructor_profiles` row with blank legacy fields and `Active` status when one
does not already exist. Existing profile values are preserved, and changing a
role away from instructor does not delete the profile. Supabase migration
`0026_admin_instructor_profile_integrity.sql` contains the conflict-safe
backfill and server-only RPCs. The owner has applied it; Codex did not apply or
reapply it. This auth/profile change does not alter campus, route, VR, event, or
selected-freeze data.

The selected Supabase project has owner-applied migrations `0001`-`0029` (dated owner-applied evidence).
Codex did not apply or reapply them. Do not reapply an owner-applied migration
without fresh explicit database authorization.

The schedule history includes `0012_room_schedules` and
`0013_vr_hotspot_schedule_metadata`; the historical semester-image workflow was
`0020_room_schedule_documents`, followed by the owner-applied presence,
directional-route, visibility, audience, instructor-profile, and route-metric
migrations through `0028`.

The migration summary in the next paragraph is retained as historical setup
context; the owner-applied status above is the current authority.

CampuSphere runs against **MySQL** (default and fallback) and/or **Supabase/PostgreSQL**, selected per domain at runtime by the `*_DATA_SOURCE` switches (read by `config/authDataSource.js`, `config/contentDataSource.js`, `config/vrDataSource.js`, and `config/mapRuntime.js`). When a switch is set to `supabase`, the matching controllers read through the **server-only** Supabase client (`config/supabase.js`) and the `repositories/` layer; otherwise the MySQL path runs unchanged. The schema + migration sources under `database/supabase/` are contiguous from `0001` through `0028`, and all are owner-applied on the selected project. Historical migration `0020_room_schedule_documents.sql` retains empty-compatible schedule storage and nullable hotspot fields; its feature is retired. Auth-only migration `0021_minimal_instructor_oauth_registration.sql` preserves the OAuth-profile RPC while removing the old instructor-field guard. Presence migration `0022_user_presence.sql` adds one server-controlled, admin-only last-seen timestamp. Directional migration `0023` provides independent reverse-geometry saves; `0024` adds explicit guest-visible hotspot policy; `0025` adds role-targeted event audiences; and `0026` preserves instructor-profile integrity. Migration `0027` adds the service-role-only atomic directed-edge geometry and geometry-derived metric save. Owner-applied `0028` adds independently authored Walking 2D paths, separate from vehicle edges and Walking VR. See **[docs/deployment.md](docs/deployment.md)** for environment names and the fresh-project apply order. The 13-building `models/data.js` roster remains the reproducible seed baseline, not the complete live catalog. `config/selectedDemoFreeze.js` is a QA record rather than a runtime/admin write lock. A separately authorized SELECT-only double-read on 2026-09-10 verified the updated Guided-VR catalog while preserving the current Supabase route fingerprint SHA-256 `a59b44716e67260b1be1ed398039784a576d42802e3db2ac5d8291f88c0700d1`; the refreshed expanded-freeze manifest SHA-256 is `c1f81799a164cb843cedddb52c25652662988506b2dee842e3f07ada5ce5c20c`. No 2D route or migration changed.

Historical selected-freeze note: a reverse pair is a pair of directed edges,
while an exact reverse geometry is a byte-equivalent mirrored drawing. The
2026-09-06 record measured MySQL at 34 buildings, 44 route nodes, 100 directed
edges, 50 reverse pairs, 50 exact reverse geometries, and 100 valid geometries;
Supabase at 25 buildings, 26 route nodes, 50 directed edges, 25 reverse pairs,
0 exact reverse geometries, and 50 valid geometries. Intentional later
Supabase route/metric edits mean those Supabase values and fingerprint are not
claimed as a current live freeze.

The recorded shared Guided-VR catalog baseline is 25 active destinations, 484
configured steps, and 100 unique scene keys; this is source/QA evidence rather
than a live-data guarantee.

Destination routes are computed from CampuSphere's own campus graph and drawn from owner-managed road geometry. Google Maps, Google Earth, Strava, SIS, and external routing engines are not integrated. Guided VR reports arrival only after the configured natural destination node, stored start/arrival scene mappings, approved Cloudinary or Google Drive media metadata, and exact forward/reverse adjacent-scene links all validate; incomplete coverage fails closed with an explicit notice. Room scheduling is retired in the published release; floor/room descriptions remain. Owner-controlled cleanup converts placed schedule markers to private Info hotspots, retaining room names and positions, before deleting saved schedule entries. See `docs/room-scheduling-removal.md`. Offline-guide downloads include separately authored Main Gate entry routes and building-to-Main-Gate exit routes when the reverse geometry is reachable, explicitly drawn, valid, and distinct from the entry path.

```
# Supabase (server-only; enable per-domain via *_DATA_SOURCE switches)
SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
SUPABASE_SERVICE_ROLE_KEY=replace-with-server-only-service-role-key

# Optional - only if a future browser-safe read path is explicitly approved
# SUPABASE_ANON_KEY=replace-with-anon-key
```

Rules:

- MySQL is the default and fallback. Supabase is enabled **per domain at runtime** via the `*_DATA_SOURCE` switches; the `supabase` modes require `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`.
- Supabase access is **server-side only**. Express code may read these via `process.env`; browser code must never see them.
- The **value** of `SUPABASE_SERVICE_ROLE_KEY` must never appear in EJS templates, anything under `public/`, a `window` global, screenshots, or any committed file. The variable name itself can appear in docs (including this README) and in `.env.example` with a placeholder; the real key value belongs only in an untracked local `.env` and in the deployment environment. Treat the value like a database root password.
- **Supabase Auth is not used.** CampuSphere keeps Express session auth and the existing Google OAuth flow (see `controllers/authController.js`).
- **Cloudinary** and **Google Drive** delivery URLs are administrator-supplied metadata and documented in the media subsection below.

Connectivity smoke check (read-only, safe to run repeatedly):

```bash
node scripts/supabase-smoke.js
```

The script SKIPs cleanly and exits 0 if the Supabase env vars are unset **and** Supabase is not the selected session store, so it is also safe to run on a developer machine that has not yet configured Supabase. When the env vars are set, it issues a single `system_settings.select('setting_key').limit(1)` query and prints PASS or FAIL. When `SESSION_STORE=supabase` is selected, missing Supabase env makes it **fail closed** (not skip) and it additionally checks that the `app_sessions` table (migration `0011`) is reachable. It never logs the service role key or the project URL.

#### Media delivery (Cloudinary or Google Drive)

CampuSphere delivers building pictures and 360-degree VR panoramas through either **Cloudinary** or **Google Drive**. Administrators paste a validated delivery link into `image_url`; `cloudinary_public_id` is optional metadata for Cloudinary only. Cloudinary media remains on `https://res.cloudinary.com`. Drive media is rendered through the authenticated same-origin `/api/media/google-drive/:fileId` proxy, so browser pages never load an arbitrary Drive URL directly. The application does not upload, delete, or manage vendor assets. Google-managed profile photos remain read-only and manual profile-photo upload is deferred. When no remote asset is configured the app falls back to local `/img/*` and `/img/vr/*` placeholders.

Rules:

- Cloudinary delivery URLs and exact Google Drive single-file share URLs are validated server-side by `utils/mediaUrl.js`; only the approved provider forms or local placeholders are accepted.
- A Drive file must be shared as **Anyone with the link · Viewer**. Folder links, fragments, unsupported query parameters, and look-alike hosts are rejected. The proxy follows only approved Google HTTPS redirects, enforces image signature/MIME checks and a 50 MiB limit, and sends private/no-store or short private caching headers.
- `cloudinary_public_id` is administrator/server metadata only, applies only to a Cloudinary URL, and never appears in public/runtime responses. Selecting Drive clears stale Cloudinary metadata.
- Campus/VR asset upload, sharing, and credential entry are owner-controlled outside the app. Cloudinary delivery remains owner-controlled; CampuSphere has no browser direct-upload, Drive OAuth, unsigned-upload preset, SDK write, Cloudinary Admin API, vendor management API, or asset-delete flow.
- Drive-backed media is online-only and are not copied into offline-guide IndexedDB packages.
- Uploading final 360 panoramas is owner-controlled asset work; manual profile-photo upload is deferred and excluded from this candidate.

### Database Setup

The seed script creates `campusphere_db`, applies `database/schema.sql`, and inserts default users and content. Run only in an explicitly approved disposable/local database after verifying the target; never run it automatically against shared data.

```bash
node database/seed.js
```

Default accounts after seeding (**local MySQL development only**): the seed
creates a deterministic admin and sample-student fixture whose local-only
values live in `database/seed.js` and the shared test-only loader
(`scripts/regressionCredentials.js`). They are deliberately **not** listed in
documentation and are **not** valid live credentials — the live regression
accounts use private owner-managed replacement passwords.

Live/Supabase regression sign-ins never use documented or hardcoded values.
Authorized probes read the test-only variables
`SUPABASE_REGRESSION_ADMIN_EMAIL` / `SUPABASE_REGRESSION_ADMIN_PASSWORD`,
`SUPABASE_REGRESSION_STUDENT_EMAIL` / `SUPABASE_REGRESSION_STUDENT_PASSWORD`,
`SUPABASE_REGRESSION_INSTRUCTOR_EMAIL` /
`SUPABASE_REGRESSION_INSTRUCTOR_PASSWORD`, and
`SUPABASE_REGRESSION_GUEST_EMAIL` / `SUPABASE_REGRESSION_GUEST_PASSWORD` from
the ignored local `.env` (names documented in `.env.example`; values are never
committed, printed, or recorded anywhere in the repository). Missing or blank
values make Supabase-mode probes fail closed instead of falling back.

#### Deployment: identity-constraint checks (R8)

The seed adds MySQL UNIQUE keys for one role-profile row per user and for unique
non-null `(oauth_provider, oauth_subject)` pairs, matching the Supabase schema.
On a database that already holds duplicate identity rows, the seed normally
skips the affected key with a warning so local seeding stays non-destructive.

For deployment, run the seed in **strict mode** so a duplicate that would block a
constraint fails the seed instead of skipping (strict mode is also implied when
`NODE_ENV=production`):

```bash
SEED_STRICT_CONSTRAINTS=true node database/seed.js
```

Then run the read-only verifier as a deployment gate. It confirms the four
MySQL unique indexes exist with zero duplicate groups and that Supabase enforces
the equivalent constraints. It exits `0` only when every check passes:

```bash
node scripts/verify-identity-constraints.js
```

### Running

```bash
npm start        # Production-style run
npm run dev      # node --watch for auto-restart
```

The server listens on `PORT` (default `3000`).

## Deployment

Guest visibility, event-audience, and instructor-profile note: migrations
`0023_directional_route_edge_geometry.sql`,
`0024_vr_hotspot_guest_visibility.sql`, `0025_event_audience.sql`, and
`0026_admin_instructor_profile_integrity.sql` are owner-applied. Codex did not
apply or reapply 0026. Do not reapply any owner-applied migration without
fresh explicit authorization.

See **[docs/deployment.md](docs/deployment.md)** for the full deployment and
environment guide: every required env var, server-only secret handling, the
Supabase SQL apply order (`0001`–`0026`; all listed migrations are owner-applied
and must not be reapplied without fresh authorization),
MySQL fallback seed steps,
production
session/cookie/proxy policy, CSRF/rate-limit/Helmet/PWA boundaries, OAuth
redirect-URI variants, the QA gates, and troubleshooting. Container packaging is
provided by `Dockerfile`, `.dockerignore`, the ICTU production
`docker-compose.yml` (app + external Supabase), and the opt-in local
`docker-compose.testing.yml` (app + MySQL); secrets are supplied at **runtime
only** and are never baked into the image.

Defense/test artifacts live in `docs/`: [test evidence checklist](docs/test-evidence.md),
[demo script](docs/demo-script.md), [security checklist](docs/security-checklist.md),
[usability survey](docs/usability-survey.md), and [reset notes](docs/reset-demo.md).
These files are templates only; do not commit real screenshots, cookies, session
IDs, service-role keys, OAuth secrets, database passwords, raw logs, or private
production data.

## Authentication

Sign-in and registration live on a single combined page at `/auth`. The standalone `/login` and `/register` URLs are legacy and `302` redirect to `/auth` (and `/auth#register`).

Administrator and Department Administrator accounts cannot be created through public registration or OAuth. The main Administrator creates and manages department accounts through User Management. Seeds are disposable/local setup tools; do not insert live accounts directly as a routine setup step.

### Registration trust policy (Milestone 8, Section 8.6)

- **Local email/password sign-up (`POST /register`) is guest-only.** A requested
  `student-cspc`, `instructor`, `admin`, unknown, or blank role is rejected — never
  silently downgraded to guest.
- **`student-cspc` and `instructor` roles require verified Google OAuth** domain
  mapping (`@my.cspc.edu.ph` → student, `@cspc.edu.ph` → instructor, `@gmail.com`
  → guest), seed data, or admin-managed user creation.
- **Admin creation remains seed/admin-only** and is never self-registerable via
  local sign-up or OAuth.
- Defense in depth: in Supabase mode the SQL function `app_create_local_user`
  (migration `0009`) also rejects any non-guest role.

## Production session, cookies & secret rotation (Milestone 8)

Sessions use `express-session`. The runtime policy is resolved and validated at
startup by `config/sessionConfig.js`, which **fails closed in production**:

- **Store** — `SESSION_STORE` defaults to `supabase` in production (the preferred
  persistent store in `services/supabaseSessionStore.js`, table
  `public.app_sessions`, created by migration `0011_supabase_session_store.sql`)
  and `memory` outside production. `mysql` (`services/mysqlSessionStore.js`, table
  `app_sessions`, created at startup if missing) remains the explicit
  fallback / local-rehearsal persistent store. `SESSION_STORE=memory` in
  production refuses to start (as does any unknown value); the in-memory store is a
  documented local-dev fallback only (single-process, lost on restart). The
  Supabase session store is **server-only** (`SUPABASE_URL` +
  `SUPABASE_SERVICE_ROLE_KEY`); **Supabase Auth is still not used** — only the
  `app_sessions` table backs Express sessions.
- **Secret** — production requires `SESSION_SECRET` to be set, ≥32 chars, and not
  a known placeholder, or the server exits. Rotate by moving the old value into
  `SESSION_SECRET_PREVIOUS` (comma-separated) and setting a new `SESSION_SECRET`:
  the current secret signs new cookies; previous values only verify old ones. In
  production every `SESSION_SECRET_PREVIOUS` value must also be non-placeholder and
  ≥32 chars, or the server exits.
- **Cookie** — `httpOnly`, `SameSite=Lax`, `Path=/`, no `Domain`; name/secure by
  environment: production `__Host-campusphere.sid` + `Secure`, development
  `campusphere.sid` (not secure). Lifetime defaults to 24h
  (`SESSION_COOKIE_MAX_AGE_MS` to override).
- **Proxy** — `TRUST_PROXY` (non-negative integer; production default 1). Behind
  TLS termination, the proxy must forward `X-Forwarded-Proto=https` so the Secure
  `__Host-` cookie is issued. An invalid value fails production startup.

The Supabase session store lives in Postgres, so it is shared across instances and
supports multi-instance / serverless hosting (e.g. the Vercel demo/UAT target); the
MySQL store is single-process oriented and is the fallback / local-rehearsal path.
See `.env.example` and `docs/deployment.md` for every variable and the apply order.

## Admin

Full Administrator access uses the admin role. Department Administrators can access only `/admin/news` and its required news/event operations, enforced by `middleware/departmentAccess.js` and role checks. Other application pages and unrelated APIs are denied before protected reads. JSON endpoints retain authentication/role/CSRF checks; HTML authentication redirects to `/auth`.

## License

ISC — see `package.json`.

## Author

Team Dutchess
