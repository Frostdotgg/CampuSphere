## Current authority — November 27, 2026

Start with [current authority](current-authority.md) and the [November 27 handoff](session-handoff-2026-11-27.md).
Use the current [grounding prompts](new-session-grounding-prompts.md) for a new session.

The owner reported that the team passed the Final Defence. The next work is
the final RSC system changes. Ground, report and wait for the owner’s final RSC list.

The Admin Users fix was released in 2e51b16. Focused Vercel Production acceptance closed on November 17 for dpl_6kgZMamNNnXzitLG5WiWVGHazYUW. The past candidate and pending-release wording is preserved below. Department assignment still supplies the editor default. Editing remains shared across departments.

## Historical source archive

The material below retains earlier evidence, instructions, and approvals as
dated history. Use the November 27 authority and prompts for new sessions.

<!-- NOVEMBER 27 ARCHIVED SOURCE START -->
# Admin Users role badge, filtering and label layout — November 16, 2026

## Candidate and authorization

This work continues on `codex/admin-users-role-badge-fix`, based on
`5affcc4000c4c22856e4ad0ed8791716436b0648`. The owner first authorized a local
badge correction, then explicitly added the All Roles filtering correction,
staging/Production release sequence and the overflowing selected-label fix.
This note does not establish that publication or promotion has happened.
Final source/deployment identities and outcomes belong in the external receipt.

Release order: reviewed local candidate → staged acceptance → promotion of the
same tested build → focused Production acceptance. Incomplete required checks
block the next step. No shared account/content write, migration, dependency,
authentication-policy or deployment-setting change is included.

## Behavior

- The Role column uses one existing-style `Department Admin` badge. The extra
  raw department code is removed from the cell, not from saved account data.
- The selected role is compared directly with each saved role. Department
  Administrator now filters exactly, like Student, Instructor, Admin and Guest.
  All Roles restores the complete loaded collection. Search and Online/Offline
  conditions continue intersecting with the selected role.
- The Users toolbar wraps. Its role control accommodates the full
  `Department Administrator` label, wraps within narrow widths and keeps the
  chevron separate. The anchored role menu scrolls on short screens. Changes
  are inside the Users view's existing nonced style block; shared CSS is intact.
- Editing forms and filter choices retain the full role name. Saved department
  assignment, existing account actions and permission checks are unchanged.

## Local evidence and scope adjustment

The original badge-only candidate had 1,275 focused passing assertions. Its
original presence probe failed 32/34 on unchanged baseline `5affcc4`: it expected
an obsolete global guard and a projection predating `department_code`. Those
two assertions now check the actual full-admin guard and explicit safe fields.
The production guard, permission middleware and data projections were not edited.
Independent rejection fixtures remove the guard or restore a wildcard projection
and require the updated assertions to fail. These are checker corrections, not
permission changes or a bypass of failing application tests.

The combined candidate's fresh guarded run passed:

- User presence: **34/34**.
- Admin category/filter probe: **52 assertions**, including the actual shipped
  client initialization, role selections, intersections, counts, empty states,
  presence success/failure and synthetic create/edit/delete responses.
- Department News/Admin permissions: **1,137/1,137**, using database-free fixtures.
- Package boundary: **79/79**.
- Total: **1,302**; attempted blocked operations: **0**.

Rejection fixtures prove the unchanged baseline and restored old filter/badge
behavior fail. Synthetic account writes never reach shared Supabase. The normal
existing Compose app was rebuilt with locked external dependencies; Docker used
Node **24.22.3**, UID **1000**. Its first immediate post-recreation health reads
ended prematurely during startup; settled read/reload succeeded. No extra
app/MySQL/relay set was created, and the existing MySQL volume was retained.

Rendered local checks against existing accounts matched 158 total: 113 Students,
7 Instructors, 6 Admins, 1 Department Admin and 31 Guests. Both themes passed at
320×568, 390×844, 768×1024, 1366×768 and 844×390: the full selected label and icon
fit, the control remained visible and at least 44px high, and no document-wide
horizontal overflow appeared. A resize can close a just-opened dropdown; retries
after the resize settled passed. That input timing is not a product regression.
Actual Chrome 200% zoom passed in both themes with viewport overrides cleared:
960×444 CSS pixels, devicePixelRatio 2 and CDP visual-viewport zoom 2. All five
role selections matched the loaded account IDs, label/icon containment and visible
44px-or-larger controls passed, and the editor retained `department-admin` / `ccs`.
The owner restored 100%; 1920×889 CSS pixels and devicePixelRatio 1 were rechecked.
The initial owner-reported zoom did not match the connected tab; it was not counted.
Only the later confirmed 200% observation is acceptance evidence.

Local source review passed syntax, whitespace, fatal UTF-8 decoding, no BOM/NUL,
added-line secret patterns, EJS compilation and seven local asset references.
The author reviewed all six files; 546 other tracked files, 53 protected files,
127 matching locked external dependency records, stashes and exclusions were
preserved. Staging and Production acceptance remain separate required gates.

## Canonical package and preservation

Candidate runtime: **217 files / 8,670,657 bytes**, aggregate SHA-256
`b4424c3c34c4ac7d70accaa419ed816e0f1d23c806cca4e6aaab53d97bfe783e`.
Only `public/js/admin/admin-users.js` and `views/admin/users.ejs` differ at runtime.
The remaining reviewed changes are the category/filter probe, presence probe,
package assertion and this note. Earlier badge-only fingerprints are superseded.

Node 24.x selections, all locked dependencies, stylesheet v14, shell v61, its
exact 21 assets and guide format remain unchanged. Preserve owner sessions,
guides, protected documents, exclusions, stashes and dependencies. Never read
environment files or private database backups. Let the established Compose
workflow consume its designated protected environment file without exposing it.

Temporary-index freezes leave the real index empty. Its binary metadata changed
between observations, while its logical contents remained equal to HEAD; a
background Git stat refresh is an inference, not a proven cause. No byte-identical
real-index claim is made. Code review here is author review, not independent review.

## Release gates and recovery

Recheck live Git, branch rules, project settings, current assignment and recovery
eligibility before publication/promotion. The preceding publication receipt dated
November 16 observed Production `dpl_HJ1GkoGUBiNK5V1yxdaUuuX3hfZ1` / `02e1431`;
`5affcc4` produced an unpromoted build. Those are dated observations, not fresh
verification or grounds to substitute an unpromoted build as a recovery target.

Use existing Chrome and existing records for staged/live checks; open editors
without saving. Restore temporary browser settings. Inspect and cancel the
rollback confirmation after promotion, requiring the verified pre-release build.
A confirmed critical regression permits supported recovery after one focused
retry; verify recovery, monitor and stop. Do not automatically re-promote.

Production acceptance requires every scoped check, recovery-control inspection
and ten-minute closing watch. Rollback readiness is inspection only; live rollback
is not rehearsed. It does not revert browser caches, guides or database/session
data. This is focused acceptance, not exhaustive application or capacity testing.

External working evidence:
`C:\Users\FROST.GG\.codex\backups\admin-users-release-20261116T113642Z`.
Earlier badge-only evidence remains in
`C:\Users\FROST.GG\.codex\backups\admin-users-role-badge-20261116T111612Z`.
