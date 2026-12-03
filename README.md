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

The original Practice 12 code commit is preserved in Git history. Local issue records are in `ISSUES.md` and `issues/`. The focused change is on `fix/duration-feedback`. See `PULL_REQUEST.md`, `REVIEW.md`, and `AGENT_TASK.md` for review materials. Hosted issue and pull-request links require an authenticated Git host and are not claimed here.

The `.gitignore` excludes dependencies, generated reports, logs, and environment files. Check ignored paths with `git check-ignore -v .env node_modules/example coverage/example dist/example example.log`.

## Contract

Input: ISO start with explicit timezone, integer duration 1-120 minutes, boolean blocked flag. Output: availability boolean, status, reason code, visible message. Checks never modify bookings. See the shared requirements sheet and test CSV in the submission folder.
