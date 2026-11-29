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
# Guest news and event visibility — local candidate

The owner authorized implementation and local validation on
`codex/guest-content-visibility`, starting from clean main at
`d4417eee84e07970eda22c5fe85b7d43458a4ca9`. After review, the owner authorized
one scoped commit and normal push, staged testing, and promotion of that same
build after every required staged check passes. Staging and Production checks
may use separate, uniquely labelled temporary News and Event batches, with
guarded cleanup and verification before each phase closes. This records scope
and authorization; actual commit, deployment, test, cleanup and monitoring
results belong in a fresh external release receipt.

## Reading rules

Guests receive no department announcements in dashboard data, navigation,
Overview summaries or notifications. Historical guest news links return to
Overview. Guests may read only events stored as `university-wide` (Campus-wide)
whose Audience is Everyone or Guests. That rule applies to the Events page,
Home's Latest Events and the bell. Other readers retain their audience rules.
Missing and unknown event department codes do not become Campus-wide.

The shared pure server policy is applied to MySQL queries and Supabase reads
before ordering and limits. Guest announcement reads are skipped. The bell's
guest response retains its shape with an empty `announcements` array, scoped
events and `links.announcements: null`. Its revision is computed only from
permitted items. The guest bell has no announcement link or restricted-item
placeholder; an empty feed says “No upcoming Campus-wide events.”

## News editing and compatibility

News offers Students, instructors and admins (stored `all`), Students (CSPC),
Instructors and Admins. Guests is retired for new/updated articles. Previously
guest-targeted articles remain stored and visible in the admin inventory. A
legacy article requires an explicit supported audience before it can be saved;
reads never reassign it. Events retain Guests and Everyone audiences.

No migration, shared-content rewrite, dependency or guide-format change belongs
to this candidate. Stylesheet v14, shell v61 and its 21 assets are retained.
Local browser review also corrects two page-specific layout limits: Events
category controls have 44px targets and Home's grid children may shrink to the
available width so longer event titles do not widen a 320px page.

## Verification and evidence

The external receipt records the baseline exposure, independent rejection
fixtures, real controller/repository tests in both adapter modes, synthetic
Docker admin saves and browser checks. The existing Compose stack is used for
read-only localhost checks. The existing labelled announcement fixture is reused
for synthetic records and session activity; its application/database use the
internal network and its relay publishes only 127.0.0.1:3421. No additional
container set is created. Environment files and private database backups are
not read. Final counts, screenshots, canonical runtime fingerprint, preservation
results and remaining limitations belong in the external receipt.
