# CampuSphere post-defence session handoff

Last updated: 2026-11-27 (Asia/Manila)

## Where we are

The owner reported that the team **passed the Final Defence**. The exact defence
date and final written RSC requirements were not supplied for this checkpoint.
The next work is the **final RSC system changes**. The earlier POD RSC slide,
defence script and Department Administrator discussion are historical context.
Use the owner's final panel requirements to decide the scope.

Start with [current authority](current-authority.md), then use the current
[Codex or Claude Code grounding prompt](new-session-grounding-prompts.md).
Ground read-only, report and wait for the owner’s final RSC list. Once it arrives,
record each item with its source wording, current behavior, requested behavior,
scope, acceptance check and any decision still needed. Confirm ambiguous panel
items with the owner and agree which one to tackle first. One person or agent
writes to the checkout at a time.

## Git, releases and evidence

November 27 source inspection found clean `main`, empty index, zero stashes,
and matching HEAD, local `main`, cached `origin/main` and directly queried remote
`main` at `2e51b16bef829c6f05337e7191dcd50c30eea4d7`. This is the pre-sync
checkpoint. Remeasure Git in a later session. A documentation successor can
change the Git tip while retaining the same runtime blobs.

| Source | What it records |
| --- | --- |
| `59aaf6b` | October 27 announcement link fix and dated release acceptance. |
| `02e1431` | Node 24 runtime and publisher pin. November 6 staged acceptance and November 7 focused Student Production checks. |
| `6949c0e` | November 7 handoff publication. Documentation and checker history. |
| `5affcc4000c4c22856e4ad0ed8791716436b0648` | November 16 ICTU Docker checker refresh. Its two changed paths are excluded from the Vercel runtime package. |
| `2e51b16bef829c6f05337e7191dcd50c30eea4d7` | November 16 Admin Users role badge, exact role filtering and selected-label wrapping. Focused Production closeout November 17. |

### Latest verified Vercel release, November 16–17

- Repository `Frostdotgg/CampuSphere`, project `calagrimas-projects/campusphere-cspc`.
  Last verified Vercel Production source `2e51b16bef829c6f05337e7191dcd50c30eea4d7`,
  deployment `dpl_6kgZMamNNnXzitLG5WiWVGHazYUW`, observed Ready / Production /
  Current at [the normal Vercel domain](https://campusphere-cspc.vercel.app).
  Dated evidence only. This handoff does not refresh application acceptance.
- Canonical Vercel source package **217 files / 8,670,657 bytes**. Aggregate
  SHA-256 `b4424c3c34c4ac7d70accaa419ed816e0f1d23c806cca4e6aaab53d97bfe783e`.
  Two runtime files changed in that release, the Admin Users view and client.
  Node 24.x, locked dependencies, stylesheet v14, shell v61, 21 shell assets and
  guide format were preserved. The source fingerprint and sampled served asset
  check do not establish immutable equality of every deployed file.
- **1,302 focused guarded assertions** passed locally with zero attempted
  blocked operations. Six rejection fixtures failed as expected. Local Docker
  ran Node 24.22.3 as UID 1000. The exact executed Vercel patch version remains
  unknown. The normal Compose project and existing volumes were reused.
- Staging and Production checked saved role IDs/counts, combined filters,
  the editor's saved department, both themes, five viewport sizes, pointer
  and keyboard controls, and actual Chrome 200% zoom. The original zoom was
  restored. A scoped failed presence read preserved the rows and filters.
  The Admin Users client matched the committed bytes after ordinary reload.
  Existing Admin session and saved roles/departments were preserved. Public
  Home and Vehicle/Walking route smoke checks passed. No guide existed in the
  inspected profile, so existing-guide readability was unavailable.
- Staged watch `2026-11-16T12:25:25.325Z` to `12:35:26.938Z`, 601.613 seconds,
  13 samples, maximum gap 95.378 seconds. Production watch
  `2026-11-16T23:08:55.572Z` to `23:19:16.458Z` (November 17 Manila), 620.886
  seconds, 11 accepted samples, maximum gap 195.191 seconds. Sampled Warning/
  Error/Fatal was 0/0/0 for both watches. These are manual samples with gaps.
  Overnight time and the transient invalid log read were excluded. Record build
  warnings separately: npm unknown cache-dir setting and bcrypt install-script
  allowScripts notice. There was no fresh full QA or non-admin Production matrix.
- The exact staged build was promoted once without rebuilding. The confirmation
  view initially retained Staged until an ordinary reload. Last observed main
  Production branch, Standard Protection with Vercel Authentication and disabled
  automatic Production domain assignment are dated settings. Recovery inspection
  on November 17 offered `dpl_HJ1GkoGUBiNK5V1yxdaUuuX3hfZ1` /
  `02e14316ab03952cba3fec99639696301fa616ec` for the intended domain.
  The final confirmation was cancelled. **Rollback readiness verified; live
  rollback not rehearsed.** Recheck eligibility and the exact target at any
  later release. Deployment rollback does not revert sessions, DB data or local guides.

### ICTU Docker evidence, November 16

- The checker now expects the five active Supabase settings and rejects the
  retired scheduling setting. The two-file publication produced a dated,
  unpromoted Vercel integration build. Its source and evidence are in the
  [ICTU laptop check note](ictu-docker-local-check-2026-11-16.md).
- **880 focused laptop checks** passed. The later normal Student guide download,
  open and logout cycle confirmed protected access denial, guide/basemap removal,
  retained shell caches and a normal download screen on reopening offline.
  Earlier interrupted inspection and the malformed older guide database remain
  recorded. Follow-up counts overlap the 880 and are reported separately.
- Laptop checks used the established Supabase-connected testing stack, with no
  shared content writes. The ordinary workspace dependency install was left
  untouched. Docker image package evidence and the canonical Vercel package
  include different files because Docker intentionally omits `vercel.json`.
- The [ICTU production runbook](../deploy/README-ICTU.md) uses root
  `docker-compose.yml`, one application container and external Supabase.
  It identifies `campusphere.cspc.edu.ph` as the intended hostname. ICTU server
  acceptance and institutional handover remain unverified. Keep separate any
  later evidence of the server install, infrastructure, responsible-office
  acceptance or campus utilization. Vercel acceptance and passing the Final
  Defence do not establish those outcomes.

## Product decisions to carry forward

- **Scheduling.** Room and class scheduling are retired. CampuSphere has no
  enrollment, student-record or official timetable integration. Possible CES
  integration is future work. Preserve room descriptions, retained legacy
  references, deletion safeguards and role-appropriate VR/Info visibility.
- **News, Events and notifications.** Academic announcements remain within the
  authorized editor. Readers use escaped full text with disclosures and
  department filters. Instructor `?section=announcements` and Student
  `?section=news` open the validated section. Guests get no News section,
  serialized announcement data, summary, notification announcements or link.
  Events, Home and the Guest bell allow only exact `university-wide` events
  for Everyone or Guests, filtered before limits in both adapters. Draft and
  audience privacy stay in force. Campus-wide is Events-only. News accepts
  Everyone for the supported nonguest roles, Student, Instructor and Admin.
  Legacy Guest-targeted articles require deliberate reassignment on save.
- **Department Administrator.** The main Administrator manages accounts and
  assigns a department. Department Administrators are restricted to
  `/admin/news` and supporting operations. **The assigned department is the
  default selection; editing is shared across departments.** A CCS account can
  choose another department when creating a post. The latest badge/filter
  release improved how this role appears in Admin Users and preserved the
  stored department. If the final RSC calls for assigned-department-only
  publishing, this is an unmet requirement to confirm, then scope separately.
  Do not infer that the panel requested the change from the earlier POD slide.
- **Online and offline maps.** The building list leads the flow. Search,
  filters, pin/list selection, destination/return, geometry, metrics, VR links
  and Clear Route remain. Mobile directions close the list only for the
  current successful request and restore visible focus. The map boundary
  remains 768px. The offline popup is above navigation. Known Walking
  “1 minutes” wording and a floating theme-button overlap remain documented.
- **Route instructions.** Four independent Vehicle/Walking entry/exit lists.
  Vehicle entry uses `campus_route_steps`; the other three use
  `campus_route_instruction_lists`. Shared online/offline destination
  resolution distinguishes saved, empty and unavailable. Real campus directions
  remain deferred. October 24 evidence documents owner-applied Supabase
  migration 0030 and scoped preservation. Its rehearsal was route-scoped;
  future migration or data work needs separate authorization.
- **Navbar and admin map.** The navbar uses compact mode at 1400 CSS pixels
  and below. Admin map uses Buildings and Routes & Campus Graph, with Routes,
  Vehicle 2D Routes, Walking 2D Routes and Nodes. Lists paginate ten matching
  records and preserve save context. The Vehicle editor header and Close stay
  visible while the form scrolls.
- **Authentication and storage.** Express 5/EJS, bcrypt local sign-in and
  Google OAuth. Supabase/PostgreSQL stores application data and Express
  sessions. Supabase Auth is unused. MySQL is local fallback/rehearsal.
  Preserve server role checks, CSRF/CSP, RLS/server-only grants, session
  revocation, no-store, and bounded session retries (2,000 ms per attempt,
  two attempts, 200 ms delay). Keep Cloudinary media and the existing Drive
  paths distinct when describing deployment.
- **Guide and privacy.** A signed-in user explicitly downloads or updates
  while connected. IndexedDB stores the guide/PMTiles and Cache Storage stores
  shell assets. News, events, session data and VR panoramas are excluded.
  Failed updates preserve the old guide. Preserve owner sessions and guides.
  The existing pilot privacy notice describes manual owner-managed retention
  and deletion after the defence. Confirm the date and scope before any
  separate retention task. This checkpoint triggers no deletion.

## Where to read next

Start with the current entries in `AGENTS.md`, `CLAUDE.md`, `CODEX_HANDOFF.md`,
`CLAUDE_HANDOFF.md`, `plan.md` and `ROADMAP.md`. The
[November 7 handoff](session-handoff-2026-11-07.md) preserves the earlier product
ledger, source map, security and session contracts, owner-applied migration
evidence, Node 24 publisher results, and dated test limits. Use its focused notes
through the index in [current authority](current-authority.md).

| Work area | Starting points |
| --- | --- |
| Admin Users | `views/admin/users.ejs`, `public/js/admin/admin-users.js`, `repositories/userRepository.js`, and the [release note](admin-users-role-badge-2026-11-16.md) |
| Department access and News | `middleware/departmentAccess.js`, `routes/admin.js`, `controllers/adminContentController.js`, `repositories/contentRepository.js`, `public/js/admin/admin-news.js` |
| Guest visibility and announcements | `utils/contentVisibility.js`, `controllers/dashboardController.js`, `services/notificationFeedService.js`, `views/dashboard.ejs`, `views/partials/dashboard-announcements.ejs` |
| Routes, offline map and VR | `views/map.ejs`, `services/routeInstructionService.js`, `services/offlineGuideService.js`, `public/sw.js`, `public/offline.html`, `public/js/offline-guide-manager.js` |
| Local and ICTU deployment | `docker-compose.testing.yml`, `docker-compose.yml`, `Dockerfile`, `deploy/README-ICTU.md`, `scripts/ictuDockerDeployment-probe.js` |
| Runtime packaging and docs verification | `package.json`, `package-lock.json`, `.vercelignore`, `scripts/vercelPackageBoundary-probe.js`, `scripts/quality-gates.js` |

### Named owner-local evidence

These sanitized receipts are relative to the owner's `.codex/backups/` directory.
If a receipt is unavailable, use the committed dated summary and disclose the gap.

- `admin-users-release-20261116T113642Z/release-receipt.md` and
  `production-acceptance.json`, with staged/watch/recovery evidence in the
  same directory. The receipt supersedes the pending release checkpoint.
- `ictu-docker-publication-20261116T012647Z/publication-receipt.md` and
  `ictu-docker-closeout-20261116T010354Z/`, for the checker publication,
  follow-up browser evidence and preservation results.
- Earlier Node 24, route migration, release and pilot evidence listed in the
  November 7 handoff. Retain evidence dates and limitations.

## Tools and authorization

- Codex and Claude Code must each inventory the tools, MCPs and skills actually
  exposed, then read applicable skill instructions. Start with file/search/Git
  tools. Report missing capability. Agent-specific MCPs or skills can differ.
  Later authorized work may use code review, UI, browser/native, document or
  service-specific tooling. Use an already open browser if browser work is
  authorized. Tool availability grants no service access.
- Initial grounding permits source reads and read-only Git inspection including
  remote-main lookup. Preserve any changes and stop after the grounding report.
  Application tests, servers, containers, browser/vendor/database access,
  delegation, cross-thread messages, edits, commits and release actions are
  outside initial grounding.
- For separately authorized Docker verification, reuse
  `docker-compose.testing.yml` with the existing protected external Compose
  file. Let Compose consume it without reading or printing it. Check status and
  `/healthz`. The selected Supabase database may be shared. Use already labelled,
  verified isolated fixtures for synthetic writes. Keep existing stacks and
  volumes, and create no additional app/MySQL/relay set. Do not repair workspace
  dependencies automatically. Keep secrets, cookies, private backups, protected
  documents and ignored artifacts out of evidence.
- The owner authorized one reviewed documentation/checker commit and normal
  GitHub push for this synchronization. The publication receipt names the actual
  outcome and any observed automatic build. Historic releases and this handoff
  grant no authorization to implement RSC changes, change accounts or data,
  apply migrations, publish a runtime release, promote Production or operate
  the ICTU server.
