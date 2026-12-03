# Smart Campus Practice 13 - team workflow exercise

One fictional room, fixed read-only bookings, no login or database. The strict endpoint overlap rule and booking titles were carried from the Practice 11 Smart Campus project. The bookings are dated 15 February 2027 in Asia/Almaty time (UTC+05:00).

## Run

Requires Node.js 18 or newer. From this directory:

```sh
npm test
npm start
```

Open http://127.0.0.1:4173 in a browser. The server listens only on localhost. `engine.mjs` separates validation and decisions from `app.mjs`, which displays results with `textContent`.

## Collaboration evidence

The local clone preserves the original Practice 12 history. The public GitHub repository was populated through the signed-in web interface, so its commit IDs differ from the local clone. Hosted [Issue #1](https://github.com/nuralimstep/smart-campus-practice13/issues/1), [Issue #2](https://github.com/nuralimstep/smart-campus-practice13/issues/2), and [PR #3](https://github.com/nuralimstep/smart-campus-practice13/pull/3) track the focused change on `fix/duration-feedback`. The PR is open and unmerged; no teammate review or approval is claimed. See `PULL_REQUEST.md`, `REVIEW.md`, and `AGENT_TASK.md` for evidence.

The `.gitignore` excludes dependencies, generated reports, logs, and environment files. Check ignored paths with `git check-ignore -v .env node_modules/example coverage/example dist/example example.log`.

## Contract

Input: ISO start with explicit timezone, integer duration 1-120 minutes, boolean blocked flag. Output: availability boolean, status, reason code, visible message. Checks never modify bookings. See the shared requirements sheet and test CSV in the submission folder.
