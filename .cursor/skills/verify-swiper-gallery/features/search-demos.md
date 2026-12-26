# Search demos

A visitor types in the sidebar search to filter demos by id, title or tag; the count label shows how many match.

## Sub-features

- `search-match` narrows the list.
- `search-count` updates `#countLabel` to `N of M demos`.
- `search-clear` restores the full list.

## How to get to it (user POV)

- Type in the `Search id, title, tag` box in the sidebar.

## Driving it with verify-web

- `$V browser goto /`; `$V browser text '#countLabel'` (before).
- `$V browser fill '#search' 'coverflow'`; `$V browser text '#countLabel'` shows `N of M demos`; `$V browser screenshot search-01-coverflow`.
- `$V browser fill '#search' ''`; count returns to `M demos`.

## Gotchas

- Search matches id, title and tag; pick a query that exists.
