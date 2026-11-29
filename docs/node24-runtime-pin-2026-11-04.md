## Current authority — November 27, 2026

Start with [current authority](current-authority.md) and the [November 27 handoff](session-handoff-2026-11-27.md).
Use the current [grounding prompts](new-session-grounding-prompts.md) for a new session.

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

## Completed Node 24 release — November 7 closeout

The accepted source is 02e14316ab03952cba3fec99639696301fa616ec; deployment
dpl_HJ1GkoGUBiNK5V1yxdaUuuX3hfZ1 was observed Ready / Production / Current
on https://campusphere-cspc.vercel.app. Publication, five-role staged acceptance,
scheduled publisher run #73 and focused Student Production acceptance are complete
in their dated sanitized receipts. This is not a pending application release.

Accepted canonical runtime: 217 files / 8,670,034 bytes, SHA-256
89e1a8496a2bf5796d720b1a6a725058533c9489b4f94c44b3647e512da796b2;
source identity is not immutable deployed-byte proof. Deployment-bound function
metadata selects Node.js 24.x; exact executed patch version is unavailable.
The fresh Production watch passed at 618.741 seconds / 14 samples / maximum gap
52.107 seconds, sampled Warning/Error/Fatal 0/0/0. Live draft privacy remains
untested; four tested instruction lists are explicitly empty. Exact promotion time
is unknown; interrupted observations and earlier local results remain preserved.

The original implementation and author follow-up review were not independent review.
This documentation publication is separately authorized: one scoped commit,
one normal main push and its automatic unpromoted build. Final identities and
actual outcomes belong in an external receipt; success is not presumed here.
Production promotion, manual deployment/rebuild and settings changes are excluded.
Read the
[November 7 handoff](session-handoff-2026-11-07.md) for source/deployment/recovery
identities, named sanitized receipts, publisher result, cleanup and all evidence limits.
The original pending-publication plan below is historical and must not be re-executed.

## Historical source archive — November 4 and earlier

Everything below the marker preserves the prior document unchanged. Its old
"current", candidate, pending-work and permission statements describe their original
dates. They are superseded by the November 7 authority and grant no future approval.

<!-- NOVEMBER 7 ARCHIVED SOURCE START -->
# Node 24 runtime selection — authorized staged-release candidate

Date: November 4, 2026 (Asia/Manila).
Status: Local verification and author follow-up review passed; staged release
separately authorized, with publication and staged acceptance pending.

## Scope and baseline

The initial task authorized local implementation, focused verification and review,
with changes left uncommitted and the real Git index empty. That work and the
author's follow-up review passed; independent review is not claimed. The owner
then separately authorized live preflight, one scoped seven-file commit, one
normal main push, acceptance of its automatic unpromoted Vercel build and a
publisher-status handoff. Publication and staged acceptance remain pending.
Production promotion, manual deployment/rebuild, manual publisher dispatch and
deployment-setting changes are excluded. No shared content, account, schema or
dependency upgrade belongs to this candidate.

Preparation found clean main, an empty index and no stashes. HEAD, local main,
cached origin/main and remote main matched documentation successor
74e3edd104641b6b4db7b61f0f93b45808316d04. Work is on codex/pin-node24.
Host tools: Node v24.13.0 and npm 11.6.2.

The November 4 publication receipt records an unpromoted Node 26.x build despite
the project's 24.x setting because the existing package range was >=22. The
accepted Production deployment's actual Node version was not established by the
receipts available during local preparation; the project setting and staged
build did not establish it. The later live preflight below closes the configured
function-major gap without claiming an executed patch-version observation.

## Change

Both package manifests now declare engines.node as "24.x". This selects the
Node 24 major and allows its minor/patch updates. The existing offline-map
workflow changes only its Node selection from 22.x to 24.x. Docker retains
node:24-bookworm-slim. No remote publisher run is triggered by this local work.

All 127 non-root lockfile package records, dependency versions, integrity
hashes, workflow action pins, schedules and publisher behavior are unchanged.
The two existing checker files receive only reviewed manifest/package hash
updates and explanatory comments; exclusion and rejection logic is retained.
Public behavior, APIs, schemas, stylesheet v14, shell v61, its exact 21 assets
and the downloaded-guide format are unchanged.

Canonical candidate package: 217 files / 8,670,034 bytes, SHA-256
89e1a8496a2bf5796d720b1a6a725058533c9489b4f94c44b3647e512da796b2.
Only package.json and package-lock.json differ inside that runtime package;
the other 215 canonical runtime files match released source 59aaf6b.
This is an unreleased candidate fingerprint, not deployed-byte evidence.

## Verification and safety

Local implementation results recorded November 4, reported separately:

| Check | Result |
|---|---|
| Clean external locked install | 127/127 installed versions match |
| Host native bcrypt / SDK / WebSocket smoke | 6/6 |
| Isolated runtime/session bootstrap | 160/160 |
| Isolated session resilience | 73/73 |
| Isolated session refresh lifetime | 72/72 |
| Offline-map publisher/release fixture | 35/35; no remote publishing |
| Documentation, environment-template reads disabled | 1,624/1,624 |
| Deployment package boundary | 79/79 |
| Modified checker syntax | 2/2 |
| Clean Docker build | Passed; locked npm ci, fresh Node 24 base |
| Docker Node / native bcrypt / SDK / locked packages | 8/8; 127/127 versions match |
| Established Compose stack | MySQL healthy, app running, /healthz HTTP 200 |

Host verification used Node v24.13.0 / npm 11.6.2. The fresh Linux image used
Node v24.22.2 / npm 11.19.1. Both stay within the selected Node 24 major;
an exact minor/patch match between machines is not claimed.
The host probes used a clean synthetic environment, suppressed dotenv loading,
and guarded protected-file reads, external connections and unapproved child
processes. Final runs attempted zero blocked operations. These are focused
local results, not a full npm test/QA pass or fresh Production acceptance.

The first external documentation run reported two missing historical audit
inputs omitted from the test copy. Adding those unchanged tracked Markdown
inputs made the original 1,624 checks pass. No assertion was removed or relaxed;
the initial failed log is retained as a harness-input failure.

The build/test copy contains only permitted canonical source and named candidate
changes, with every environment file omitted, including templates. This avoids
the existing Docker exclusion's .env.example exception without changing that
policy. The normal Compose project uses this external build context, the same
services and the designated protected file consumed only by Compose.

Host probes use matching externally installed dependencies and synthetic
provider/session fixtures. Workspace dependencies are untouched. The agent and
host probes do not read or copy environment files, credentials, cookies or private
database backups. Shared
selected-Supabase observations are limited to normal startup/status/health;
synthetic writes require an existing verified disposable fixture. No additional
app/MySQL/relay container set is created.

Docker Desktop's Linux engine was initially stopped and was started for these
checks. Compose replaced the existing normal app/MySQL containers, retaining
the existing campuspherev1_mysql_data volume; all separate fixtures stayed
stopped. Only /healthz was requested from the normal app. No sign-in, content
mutation, seed, migration or direct database query was issued. Normal application
startup/readiness may access its configured stores.
The normal app/MySQL services are returned to their initial stopped state after
verification. Probe-owned listeners are closed. Database-row preservation is
not independently established by these health/startup observations.

## Authorized staging preflight and handoff

The latest recorded application acceptance remains October 27 for runtime
59aaf6b / dpl_FZpxJ4VtLoGw1oMBaWBfkmwcgZnu. The November 4 documentation
publication and this candidate do not renew that application acceptance.
Preserve the original handoffs, release fingerprints and receipt limitations.

Live November 4 preflight in the owner's signed-in Chrome confirmed:

- Frostdotgg/CampuSphere remains connected to campusphere-cspc. GitHub's default
  branch and Vercel's Production tracking branch are main; no repository rulesets
  or classic branch-protection entries were listed. No restrictions were changed.
- The normal domain remains assigned to dpl_FZpxJ4VtLoGw1oMBaWBfkmwcgZnu,
  source 59aaf6b, Ready / Production / Current. Its deployment-bound Resources
  page lists /index as Node.js 24.x. The project's separate Node setting is 24.x.
  An exact executed patch version was not observed.
- Auto-assign Custom Production Domains is Disabled; Vercel Authentication
  remains enabled with Standard Protection. No setting or protection changed.
- Instant Rollback still offers dpl_UwKPVXwxtFr1WQ94BFecpCATLi4p / 984682b as
  the previous promoted deployment. Its final Confirm Rollback control was
  inspected, then Back and Cancel dismissed the dialog without switching traffic.
  Hobby offers this previous target; earlier targets require Pro. The recovery
  source retains its announcement-link defect. Live rollback was not rehearsed;
  external stores and device guides/caches are not reverted by this observation.

The seven reviewed files stay together. Before publication, rerun the focused
documentation gate with environment-template reads disabled, package-boundary,
syntax and diff checks in the existing sanitized setup, then freeze file hashes.
The final commit and deployment identities, fresh check results and outcomes
belong in the external release receipt; this note does not assume success.

The resulting deployment must remain Ready / Production / Staged with custom
domain assignment skipped and the normal domain still on its preflight target.
Confirm Node 24 build selection and deployment-specific function metadata;
perform fresh staged sign-in/session/logout, five-role, announcement/privacy,
map/Vehicle/Walking/instruction, VR and explicit disconnected-guide acceptance.
Use task-owned sessions and storage with existing shared content only. After
functional checks, watch that exact deployment for at least 600 seconds with
warning/error samples at least once per minute. Record monitoring gaps separately.
Any failed/incomplete required check stops release progression without an
automatic corrective commit, settings change, rebuild or traffic switch.

The publisher retains its daily 18:30 UTC schedule, nominally 02:30 Asia/Manila.
Inspect its first applicable scheduled run after publication for source identity,
Node 24 selection and a successful publish or supported unchanged outcome. Do not
dispatch, rerun or roll it back manually. Until observed, publisher verification
is pending and complete seven-file acceptance is not claimed. End execution
without an overnight wait. Production promotion needs a later explicit decision.

The npm cache-dir and bcrypt install-script approval warnings recorded in the
publication receipt remain separate issues. No dependency or installation-policy
change is included here. Keep the normal website on its existing deployment.
