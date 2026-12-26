# swiper-gallery verification map

This directory is the maintained source for verifying the user-facing behaviour of `swiper-gallery`. Read this index first, then open the feature file for the behaviour you are proving.

## Baseline preconditions

- Launch at `http://127.0.0.1:4716`.
- Run `$V doctor` and require `ok: true`.

## Proof and skip reporting

- Capture the user action and the resulting state, not only the final screen.
- Name artifacts with the feature id, e.g. `<feature>-01-before.png`, `<feature>-02-after.png`.
- Report an unreachable path with the attempted command and the unmet precondition. Do not report a skipped entry point as verified through a different path.
- Never weaken a journey to make it pass; record the failure and the reason in that feature's `Gotchas`.

## Features

- [Search demos](./search-demos.md) — filter the sidebar list
- [Preview a demo](./preview-demo.md) — select a demo and see it in the iframe
- [Device width preview](./device-widths.md) — desktop / tablet / phone preview sizes
