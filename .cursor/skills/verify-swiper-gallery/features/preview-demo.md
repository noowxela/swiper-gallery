# Preview a demo

Clicking a demo in the sidebar loads it in the preview iframe and updates the current id/title and the URL hash.

## Sub-features

- `preview-select` loads the chosen demo.
- `preview-hash` updates `location.hash`.
- `preview-inside` renders the Swiper inside the iframe.

## How to get to it (user POV)

- Click a demo row in the sidebar, or open `/#<id>`.

## Driving it with verify-web

- `$V browser goto /`; click a row: `$V browser click '#demoList .demo-item[data-id="002"]'` (or the row's button).
- `$V browser text '#currentId'` is `002`; `$V browser eval "document.querySelector('#preview').getAttribute('src')"` points at that demo file.
- `$V browser frame '#preview'`; `$V browser eval "document.querySelectorAll('.swiper, .swiper-container').length"` > 0; `$V browser screenshot preview-01-inside`; `$V browser main`.

## Gotchas

- Rows may be wrapped in `.demo-row`; if the selector fails, inspect with `$V browser aria "#demoList"`.
- Some demos load Swiper from a CDN; offline runs show unstyled slides.
