# Device width preview

The Desktop, Tablet and Phone buttons change the preview frame width.

## Sub-features

- `device-phone` narrows the frame.
- `device-desktop` restores full width.

## How to get to it (user POV)

- Click `Phone`, `Tablet` or `Desktop` above the preview.

## Driving it with verify-web

- `$V browser goto /`; `$V browser click 'button[data-device=phone]'`; `$V browser eval "document.querySelector('#frameWrap').dataset.device"` is `phone`; screenshot `device-01-phone`.
- `$V browser click 'button[data-device=desktop]'`; dataset is `desktop`.

## Gotchas

- On narrow viewports the sidebar collapses behind `#menuBtn`.
