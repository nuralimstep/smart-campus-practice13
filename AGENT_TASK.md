# Hypothetical background-agent task for local Issue #2

Add one focused regression test for a 121-minute duration in the fictional Smart Campus Room A-101 checker. Work on an isolated branch named `test/121-minute-regression` from the approved baseline. Do not edit `main` directly.

Allowed files: `tests.mjs` only, plus a test log under `evidence/`. Read-only inspection of `engine.mjs`, `README.md`, and the local issue record is allowed. Do not change booking data, application logic, fixtures, or unrelated files.

Runtime: Node.js 18 or newer. Allowed commands: `git status`, `git diff`, `git log`, `npm test`, and focused Node test commands. Run in a repository-only writable sandbox with network access disabled. Do not access secrets, private data, production systems, deployment settings, or external services. Do not merge into `main`.

Deliver a feature branch, focused diff, exact test command and output, and a reviewable pull-request description linked to Issue #2. If the test fails against the baseline, report the failure accurately; do not make an application fix outside the allowed files. A human owner reviews the diff and test logs, obtains teammate approval, and merges only after required checks pass. If the result must be rolled back after merge, revert the merge commit or the focused test commit, rerun tests, and document the reason.
