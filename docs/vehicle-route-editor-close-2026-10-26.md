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

## November 4 status and supersession

This feature/fix is present in released runtime source 59aaf6b and is summarized
in docs/session-handoff-2026-11-04.md. The original note below records its dated
implementation/release authorization, not current pending work or fresh acceptance.
Use the new handoff and named sanitized receipts for actual release outcomes,
restoration/cleanup and limitations. Do not rerun an older plan from this note.
No new data, migration, publication or deployment authority is granted.

<!-- NOVEMBER 4 ARCHIVED SOURCE START -->
# Vehicle 2D Route editor header — authorized release

## October 26 release authorization

The owner authorized publication of the exact three reviewed files as one commit
and a normal push to main, followed by testing the resulting unpromoted staged
Vercel build. A complete staged pass authorizes promotion of that same build and
normal-domain verification. Missing or failed required checks block promotion.
The expected preparation and Production recovery baseline is `297e4d9`, deployment
`dpl_3FwFRzPa1MSZrdScQhxmbWw6eW1y`; recheck it and the supported rollback target.
Automatic Production domain assignment must already be disabled. No deployment
setting, shared campus-content, database, API or dependency change is included.

The existing floating theme-button overlap is accepted while affected controls
remain reachable. A confirmed critical Production regression authorizes immediate
rollback to the verified baseline, recovery checks and monitoring, then a stop.
Preserve sessions and guides. Fresh local, staged and Production results, final
commit/deployment identities, monitoring windows and limitations belong in the
external release receipt; authorization does not establish completion.

## Local implementation and review history

The owner authorized this focused local UI correction and Docker verification.
Preparation started from clean main at
`297e4d92994f7c8601bcdbcec96762d732606bb5`, with an empty index and no stashes.
Work belongs to `codex/vehicle-route-editor-close`. Commit, push and deployment
are separate tasks. Earlier release receipts remain dated history.

Only the Vehicle 2D Route editor layout changes. Its header remains outside the
scrolling form, so field focus and long waypoint lists cannot move its title or
Close button above the viewport. Existing width, colors, 44px Close target and
opening focus remain: From-node search for Add and Distance for Edit. The form
retains its Cancel and save actions at the end of its single scrolling region;
the footer wraps on narrow screens so Cancel cannot extend beyond its left edge.
No application markup, application JavaScript, API, schema, dependency or route-data change is included.
Public stylesheet v14, shell v61, its exact 21 assets and guide format remain.

## Evidence

The original Docker fixture failure was reproduced at 320x568: Edit focused
`edge-dist`, the old dialog scrolled 434 pixels, and Close was at y=-384.59375
with failed pointer hit-testing. The focused CSS uses a nonshrinking header and
a flexing form scroll area bounded by 90vh, with 90dvh on supporting browsers.

Validation reuses the established Compose stack for read-only checks and the
existing labelled admin-map fixture on an internal network with its relay at
127.0.0.1:3431. No additional app/MySQL/relay set is created. Only disposable
fixture records and normal fixture-session activity may be used; shared campus
content is outside this task. Environment files and private backups are not read.

The external local receipt records the final runtime fingerprint, rendered
visibility and pointer tests, original-style rejection, keyboard/dismissal
checks, exact focused-check results, screenshots and preservation evidence.
The candidate remains unstaged for review; this note establishes no release.

Canonical candidate runtime: 216 files / 8,666,339 bytes, aggregate SHA-256
`9b17fb80d7e20587a61a0cd71400e9aea3a544d22b8d7a25cbdb06302c513577`.
Only the page-specific stylesheet differs from the accepted runtime baseline.
