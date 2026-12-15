# CyberTube 2.0 — database release gate

Scope: `cybertube-v2/stability`, draft PR #43. No production database commands were executed.

## Findings

- The historical Supabase check reported a mismatch between remote migration versions and local files. The PR preview check is skipped, with automatic preview branching disabled. A skipped check does not validate the schema or data.
- A local filename inspection found two distinct seed migrations sharing version `20261121170000`: English Communication and Python for Cybersecurity. Both files describe 30 modules and 120 lessons, with different fixed course IDs. The version collision is a confirmed local problem; whether either or both course seeds ran remotely is not yet known.
- Do not rename, delete, reapply, or mark historical migrations as repaired until the remote migration ledger and actual seed records are reconciled. Doing so blindly could create drift or affect learner progress.

## Owner-approved next validation

1. Obtain a database backup and a read-only migration ledger export (version and name) from the owner. Review the ledger using a read-only connection; do not expose credentials or learner records.
2. Compare the remote version list to top-level files in `supabase/migrations`. Identify missing versions, duplicates and schema differences. Recover original files from version control where possible.
3. Verify aggregate course/module/lesson totals for both seeds, preserving existing stable course and lesson IDs. Verify enrollment, progress, bookmarks and profile ownership using synthetic users in a disposable environment, not real account data.
4. Prepare a reviewed reconciliation plan based on the evidence. Keep old quiz history intact; do not reactivate quiz UI or APIs.
5. Validate the migration sequence and RLS policies against a disposable non-production database, including cross-user rejection and repeated seed execution. Compare aggregate catalog and progress counts before and after.
6. Only after successful CI, staging validation, backup and explicit owner approval, plan a separate production migration window. No automatic production deployment or migration is authorized by this draft PR.

## Release decision

Database validation is blocked until the remote ledger and a safe test environment are available. Treat Supabase as **not validated**, even if the frontend builds or the hosting preview succeeds.
