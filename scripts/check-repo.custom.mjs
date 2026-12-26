// swiper-gallery: DEMOS catalog in index.html <-> demo files.
import fs from 'node:fs';
export default function ({ trackedSet, err }) {
  const html = fs.readFileSync('index.html', 'utf8');
  const start = html.indexOf('const DEMOS = [');
  const block = html.slice(start, html.indexOf('];', start));
  const files = [...block.matchAll(/file:\s*"([^"]+)"/g)].map(m => m[1]);
  if (!files.length) err('index.html', 'could not read DEMOS[].file entries');
  for (const f of files) if (!trackedSet.has(f)) err('index.html', `DEMOS references "${f}" but that file is not tracked`);
  for (const f of trackedSet) if (/^demos\/index_swiper_[^/]+\.html$/.test(f) && !files.includes(f)) err(f, 'demo file is not listed in the DEMOS array in index.html; add { id, file, title, tag, credit }');
}
