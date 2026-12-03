# Proposed pull request: Clarify duration feedback for requests above 120 minutes

Base: `main` (hosted baseline `497bfac01c191983272c8f8f1329463252dd7b09`)
Head: `fix/duration-feedback` (hosted code commit `aa76415adfe4bd9504d5929859d2167d0cf6634c`)
Hosted PR: [#3](https://github.com/nuralimstep/smart-campus-practice13/pull/3), open and unmerged.

## Problem and linked issues

[Issue #1](https://github.com/nuralimstep/smart-campus-practice13/issues/1) describes unclear generic feedback for a 121-minute request. [Issue #2](https://github.com/nuralimstep/smart-campus-practice13/issues/2) requires a focused assertion of the user-visible message. The local records are linked in `ISSUES.md` and `issues/`.

## Change

- `engine.mjs`: choose a specific message only when duration exceeds 120 minutes. The reason code, validation status, availability, and booking decision flow remain unchanged.
- `tests.mjs`: assert status, reason code, availability, and exact message for 121 minutes.
- Workflow and evidence documents record the local issue, review, test, and agent-task process.

## Evidence

- Baseline: `npm test`, 10/10 pass; see `evidence/baseline-tests.txt`.
- Regression first: 10/11 pass, with the new exact-message test failing as expected; see `evidence/regression-red.txt`.
- After the fix: `npm test`, 11/11 pass; see `evidence/final-tests.txt`.
- Before and after browser screenshots: `evidence/before-121.png` and `evidence/after-121.png`.

## Risk and review request

The change affects wording for durations over 120. It does not modify booking data or overlap logic. Please check message clarity, input handling, and boundary coverage. There is no teammate for this solo exercise. No human approval has been recorded, so the PR remains unmerged.
