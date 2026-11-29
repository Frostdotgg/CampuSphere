## Current authority — November 27, 2026

Start with [current authority](current-authority.md) and the [November 27 handoff](session-handoff-2026-11-27.md).
Use the current [grounding prompts](new-session-grounding-prompts.md) for a new session.

The owner reported that the team passed the Final Defence. The next work is
the final RSC system changes. Ground, report and wait for the owner’s final RSC list.

The checker was published in 5affcc4 on November 16. The previous local-only and pending-publication sections below are dated history. The normal Student logout and guide-removal follow-up passed on the laptop. ICTU server acceptance and institutional handover remain unverified.

## Historical source archive

The material below retains earlier evidence, instructions, and approvals as
dated history. Use the November 27 authority and prompts for new sessions.

<!-- NOVEMBER 27 ARCHIVED SOURCE START -->
# ICTU Docker check refresh — November 16, 2026

## Authorized GitHub publication — November 16

After the local closeout, the owner authorized publishing this reviewed two-file
update to GitHub: one scoped commit and one normal push to `main`, subject to
unchanged references and a read-only GitHub/Vercel preflight. This supersedes the
local-only stopping point below for this publication task; it does not grant
future release or server-installation authority.

The application runtime is unchanged, and both changed paths are excluded from
the Vercel runtime package. No manual Vercel deployment, Production promotion,
settings change or ICTU-server operation is included. Observe the normal Git
integration's automatic unpromoted build if it runs. Final commit, push/build
outcome and closing Production assignment belong in the external publication
receipt; this note does not presume success or create a new application release.

## Status and scope

Local candidate on `codex/ictu-docker-check-refresh`, based on
`6949c0e4f2768199530f5f11cc852e8a7ca4b7f4`. No commit, push, deployment,
migration, seed, dependency change or campus-content write belongs to this task.
This is laptop evidence, not acceptance of an ICTU server installation.

**Current closeout: Local Docker verification completed** for the bounded main
features and normal logout cycle described here. The follow-up recovered the
original task context, verified protected access was denied and its saved guide /
basemap were absent, then passed a fresh normal download → open → logout cycle.
The earlier interrupted result and the old context's malformed empty-database
observation are retained below; they are not silently converted into a past pass.

### Earlier status, before the follow-up

The Docker build and the main observed Student/Guest flows passed. Final Student
post-logout guide-removal and protected-route checks remain **unverified**: an
additional browser inspection hung, and the native fallback stopped because it
could not determine the active browser URL confidently. No alternative browser
control was used after that safety stop. Do not present this as complete browser
closeout or an unrestricted whole-codebase QA pass.

Changed files:

- `scripts/ictuDockerDeployment-probe.js`
- `docs/ictu-docker-local-check-2026-11-16.md`

The probe now checks the five active Supabase data sources and rejects a restored
`SCHEDULE_DATA_SOURCE` entry. It no longer requires the retired scheduling
setting or supplies it to the health fixture. Independent positive/rejection
fixtures guard missing/wrong active settings and unsafe/missing template fields.
`--exclude-environment-template` permits verification without reading a real
environment file or template. The default template-validation behavior remains.

## Follow-up closeout — November 16, 09:04–09:09 Manila

The original isolated Student context was recovered at `/auth`. Opening
`/dashboard` returned to Sign In; `/api/notifications` returned **401**. A bounded,
read-only storage inspection found an empty guide database with **no package
store**, no saved guide/basemap and no pending-deletion marker. Shell v61 caches
and the light theme remained. This closes the original access/data-removal gap,
but does not prove the database name itself had remained absent after logout.

The original context's offline page displayed a missing-object-store error,
also present after one ordinary reload. Its empty version-1 database is consistent
with the earlier inspection having recreated the database after logout; that is
an inference, not a proven cause. No database was manually deleted or repaired.
Handling an already malformed guide database remains an observed robustness
limitation; this task does not claim it was fixed.

A **separate fresh isolated Student context** started with no guide database.
Using only the normal UI, sign-in, guide download and opening the stored map
passed. The new download had the same schema/fingerprint and **614,046-byte**
basemap as the earlier guide; its timestamp was `2026-11-16T01:07:16.845Z`.

After one normal Logout click:

- Sign In appeared with no logout alert.
- At `2026-11-16T01:08:45.505Z`, the guide database was **absent** and the
  pending-deletion marker was clear. Inspection did not open/recreate a database.
- Both v61 shell/static caches remained and the unset theme preference stayed
  unset. No browser settings or network overrides were changed in this follow-up.
- `/dashboard` returned to Sign In and `/api/notifications` returned **401**.
- Opening the offline page showed its normal download screen, no map and no
  visible storage error. The before/after screenshots were reviewed.

Both task tabs were closed after verification. No owner profile, guide or session
was used. This fresh normal cycle passed; it does not erase the earlier interrupted
observation or establish malformed-database recovery.

Fresh guarded follow-up results: ICTU **62/62**, synthetic-template mode **71/71**,
offline navigation **49/49**, package boundary **79/79**, plus the expected
missing-template-field rejection (**1/71 failed intentionally**). Every guarded
run recorded **zero attempted blocked operations**. These overlap the earlier
880 assertions and are not added to them as new unique coverage.

The existing running Docker image matched all **216 canonical runtime files
included by Docker**, with zero mismatches. `vercel.json` is deliberately absent
from the Dockerfile's explicit copy list; all **217** remain in the canonical
source-package comparison. Application Node remained **v24.22.3**, UID **1000**;
no rebuild or additional container set was needed.

The complete two-file candidate was reviewed for security, correctness and
preserved checks. No new blocking finding was identified in that change; this
was author review, not independent review. The host dependency installation
remains untouched and is not claimed repaired.

Fresh checkpoint, sanitized browser results, screenshots, test logs and closing
preservation results are external at
`C:/Users/FROST.GG/.codex/backups/ictu-docker-closeout-20261116T010354Z/`.
The earlier receipt directory remains unchanged.

## Fresh isolated checks

All final guarded runs recorded zero attempted protected-file reads, database or
external connections, and unapproved child processes. Environment loading was
suppressed; template behavior used synthetic placeholder text only.

| Check | Fresh result |
| --- | --- |
| Original probe against current configuration | Expected failure: 1/49, specifically the obsolete scheduling requirement |
| Updated ICTU probe, actual template excluded | 62/62 |
| Updated probe with synthetic template | 71/71, separate overlapping mode |
| Synthetic missing-template-field rejection | Expected failure: 1/71, missing Google client ID field |
| Scheduling retirement | 401/401 |
| Guest content visibility | 101/101 |
| Route instructions | 153/153 |
| Offline 2D navigation | 49/49 |
| Offline map release | 35/35 |
| Package boundary | 79/79 |

The seven main positive groups total **880 assertions**. The synthetic-template
mode and intentional failures are reported separately rather than added to that
total. These results are not a full `npm test` or `npm run qa` result.

## Docker rehearsal

Reused `docker-compose.testing.yml` and the designated protected environment
file, consumed by Compose without reading or printing it. An external build-context
override pointed the existing app service at the frozen, secret-excluded candidate.
The existing `campuspherev1-app-1` and `campuspherev1-mysql-1` services were rebuilt /
recreated in their existing project; no additional container set was created.
The older disposable fixtures remained stopped. The normal stack stays available.

- Docker Engine: 29.9.2; application Node: **v24.22.3**; non-root UID: 1000.
- All **127 installed dependency records** match the lockfile; zero mismatches.
- Native bcrypt hash/compare and Supabase SDK import passed.
- `/healthz`: HTTP 200, `{"status":"ok"}`.
- Selected authentication/content/session backends were Supabase. Localhost is
  therefore not a disposable data boundary. Only existing content was read;
  normal task-owned login/logout, session and presence activity was exercised.
- The existing testing Compose publishes app/MySQL ports on all host interfaces.
  This task did not change that configuration. The separate ICTU production
  Compose/runbook remains the HTTPS/reverse-proxy and loopback-binding reference.

The isolated host probes used the verified matching external dependency install.
The ordinary workspace `node_modules` directory was left untouched. A closing
existence check found 25 lockfile package paths absent there; the complete list
is in the external preservation report. No dependency repair was attempted.
The 127-package success above describes the built Docker image, not that older
workspace installation.

## Observed browser behavior

Separate task-owned Student and Guest browser contexts preserved owner profiles.
The original Student sign-in and Guest sign-in both reached their dashboards.

- Student bell → View announcements opened `?section=news` and displayed News.
  Reload/direct navigation retained the correct section. The CCS filter showed
  one article; its distinct saved body expanded. Pointer, Space and Enter toggled
  the disclosure. Existing articles were not edited.
- Guest dashboard had no News navigation or summary. A historical News URL
  displayed Overview. Notification JSON contained `announcements: []` and a null
  announcement link; the bell showed the two eligible upcoming events. Events
  displayed Campus-wide events without a department selector. Existing historical
  audience-test records were read, not created or removed by this task.
- Administration Building search/details opened. Vehicle entry/return and Walking
  entry/return requests returned HTTP 200, with 10/7/8/8 geometry points. All four
  dialogs reported explicitly empty written instructions, not unavailable data.
  Route Close/Escape and Clear Route worked. The existing online “1 minutes”
  Walking wording remains unchanged.
- Main Entrance and Guard House 2 VR views rendered panorama canvases and scene
  navigation worked. This was a two-scene smoke check, not exhaustive VR traversal.
- The Student context initially had no saved guide. A user-selected download
  completed: schema `campusphere.offline-guide/1`, fingerprint
  `c305cbeb510a680d9dd4d9e7212bc28b28d22425173d849c23f135e86d2c40cf`,
  downloaded `2026-11-16T00:37:01.788Z`, PMTiles **614,046 bytes**.
- A tab-scoped disconnected reload opened the stored guide, map, building search,
  details, both modes and all four direction dialogs. A fresh no-store health
  request rejected with TypeError under the offline setting; `navigator.onLine`
  still returned true, so it was not used as connectivity proof. Offline metrics
  were 180/52/71/71 metres for Vehicle entry/return and Walking entry/return.
- Desktop 1444×761 and mobile 390×844 were observed. Light/dark reading views and
  keyboard controls worked without observed horizontal overflow. This was not
  the full historic viewport matrix or an actual 200% zoom acceptance run.
- Connectivity, viewport overrides and the task theme were restored. Guest logout
  reached Sign In; a subsequent protected-dashboard request returned Sign In.
  Student logout also reached Sign In. The final Student protected-route and
  guide-removal inspection did not complete; retain that gap explicitly.

The map navigation tool initially timed out while the page continued loading;
later rendered state and successful route requests established readiness. One
Guest logout attempt was followed by navigation too early; a fresh visible
desktop Logout click completed and protected-route denial was then verified.
Stale element references were refreshed. These input/automation observations are
not evidence of an application repair.

## Preservation and next step

Canonical runtime remains **217 files / 8,670,034 bytes**, SHA-256
`89e1a8496a2bf5796d720b1a6a725058533c9489b4f94c44b3647e512da796b2`.
Every canonical runtime blob matches accepted source
`02e14316ab03952cba3fec99639696301fa616ec`. Stylesheet v14, shell v61,
21 shell assets and guide format remain unchanged. This is source equality,
not immutable deployed-byte proof or fresh Production acceptance.

Backup, frozen candidate, guard logs, screenshots, preservation comparison and
detailed receipt are external at
`C:/Users/FROST.GG/.codex/backups/ictu-docker-local-20261116T002551Z/`.
Earlier release receipts remain dated evidence. Final preservation totals and
Git observations are in this task's external receipt. Changes stay unstaged,
with the real index empty.

Earlier next step, now superseded: finish the bounded Student post-logout
inspection when browser control is available, then review this local candidate.
That follow-up is now complete for the normal cycle, with the malformed-context
limitation retained above.

The local task ended with the candidate unstaged for owner review. The later,
scoped GitHub publication authorization is recorded at the top of this note.
An actual ICTU-server installation and its HTTPS/domain/Google callback/network
configuration still require their own authorized rehearsal. No server
installation or Production-promotion authority follows from this publication.
