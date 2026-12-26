---
name: verify-swiper-gallery
description: Serve the swiper-gallery static demo hub locally and drive it like a user in headless Chrome (search, pick a demo, preview iframe, device widths) to prove a change works. Use after editing index.html, demos/, extra/ or assets/, before claiming a change is done.
---

# Verify swiper-gallery

`swiper-gallery` is a static gallery of Swiper.js demos. `index.html` is the hub: a sidebar (`#sidebar`) with a search box `#search`, a count `#countLabel` (`67 demos` (the count is computed from `DEMOS`)), a list `#demoList` built from the `DEMOS` array, and a preview `<iframe id=preview>` with device buttons `button[data-device=desktop|tablet|phone]` and `#openBtn`. Each demo is a standalone HTML file under `demos/`, `extra/` or `swiperjs-slider/`. The only server code is `api/search.js` (Vercel function for Coverflow 009, needs `PIXABAY_API_KEY`), which a plain static server does not run.

All commands run from the repo root. The driver is `.cursor/skills/verify-swiper-gallery/scripts/verify-web.cjs` (Node 22+, no dependencies; browser commands need Chrome/Chromium, override with `CHROME=/path/to/chrome`). Run it with no arguments to list its commands. Settings (port, build, serve command, ready check) are in `.cursor/skills/verify-swiper-gallery/verify.config.json`.

```bash
V=.cursor/skills/verify-swiper-gallery/scripts/verify-web.cjs
```

Read `features/README.md` first, then the feature file for the behaviour you are proving.

## Launch

```bash
$V launch --port 4716 --evidence /tmp/verify-swiper-gallery-evidence
```

- Serves the repository root with `python3 -m http.server <port> --bind 127.0.0.1` (no build). Ready means `GET /` returns 200 and contains `demoList`.
- Do not open files via `file://`; iframe previews and some assets break.

- Options: `--port` (default 4716), `--evidence` (default `/tmp/verify-swiper-gallery-evidence`), `--no-build` (skip the build step and reuse the previous output).
- State (pids, port, evidence dir, HEAD at launch) is written to `${VERIFY_STATE:-/tmp/verify-swiper-gallery-state.json}`. For a parallel run give each run its own `VERIFY_STATE`, port and evidence dir.
- `launch` refuses a port that already answers HTTP and a second launch while the state file's instance is alive. Never drive a server someone else started.

## Doctor

```bash
$V doctor
```

Read-only. Prints JSON and exits non-zero when the instance is not worth driving. Checks: server pid alive; `GET /` is 200; the port is owned by our server (`ss`); HEAD at launch vs HEAD now (relaunch after code changes when the server serves a build). Run it first whenever something looks off.

## Drive

```bash
$V browser goto [PATH]                 # open BASE_URL + PATH (resets any selected iframe)
$V browser click 'CSS'                 # real mouse click at the element's centre
$V browser fill 'CSS' 'text'           # focus, clear, type (inputs)
$V browser select 'CSS' 'value'        # choose an <option>
$V browser press Enter                 # Enter, Escape, Tab, Space, arrows, single keys
$V browser text [CSS]                  # visible text (default body)
$V browser aria [CSS]                  # roles/tags + accessible names
$V browser eval "JS expression"        # evaluate in the page, prints JSON
$V browser frame [CSS]                 # drive inside an <iframe> (default first iframe, same-origin only)
$V browser main                        # back to the top-level page
$V browser viewport 390 844            # resize (phone)
$V browser screenshot NAME             # -> <evidence>/NAME.png
$V browser console                     # console errors / uncaught exceptions so far
$V http GET /some/path                 # plain HTTP against the verification server
```

Stable handles: `#search` (placeholder `Search id, title, tag`), `#countLabel`, demo rows `#demoList .demo-item` (with `data-id`), `#currentId`, `#currentTitle`, `#preview`, `button[data-device=phone]`, `#collapseBtn`, `#openBtn`. Enter the preview with `$V browser frame '#preview'` (same origin) and return with `$V browser main`.

Prefer clicking real controls over setting state. Use `browser aria` to find the accessible name before clicking.

## Evidence

```bash
$V evidence NAME.txt "$($V browser text)"
some-command | $V evidence transcript.txt
```

- Evidence goes to the `--evidence` directory (default `/tmp/verify-swiper-gallery-evidence`), outside the run dir, so cleanup keeps it. The build log is saved there as `build.log`; `cleanup` also copies recorded console errors there as `console-errors.jsonl`.
- Proof standard: exercise the real user path (click the button, type in the search box), capture the action and the resulting state (screenshot before + after, plus visible text or a DOM value), and check side effects where there are any.
- Capture the hub before and after search/selection, and the iframe content after entering the frame.
- Coverflow 009's Pixabay search (`/api/search`) needs `vercel dev` and `PIXABAY_API_KEY`; it is unverified under the static server. Never commit the key.

## Cleanup

```bash
$V cleanup
```

Stops only the Chrome and server processes recorded by this run's `launch` (plus their children), deletes the run dir under `/tmp`, removes the state file, and reports whether anything is still alive or listening. It never deletes the evidence directory and lists the evidence files that remain. Never kill processes by name (`pkill chrome`, `pkill node`): other runs or agents share the machine.

## Helpers

- `.cursor/skills/verify-swiper-gallery/scripts/verify-web.cjs` — executable Node script, the only helper. Commands: `launch`, `doctor`, `browser <goto|eval|click|click-at|fill|select|press|text|aria|screenshot|frame|main|console|viewport>`, `http`, `evidence`, `cleanup`, `status`.
- `.cursor/skills/verify-swiper-gallery/verify.config.json` — app name, default port, build and serve commands, base path, ready check.
