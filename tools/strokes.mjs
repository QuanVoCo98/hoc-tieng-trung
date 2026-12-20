// [en]: COLLECT STROKE DATA OF ALL WORD CHARACTERS, ONE FILE PER LEVEL. RUN AFTER CHANGING WORDS: node tools/strokes.mjs
// [vn]: GOM DỮ LIỆU NÉT CỦA MỌI CHỮ, MỖI CẤP MỘT FILE. CHẠY LẠI KHI ĐỔI TỪ: node tools/strokes.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { LEVELS } from '../src/lib/words.js';

const root = new URL('../', import.meta.url), seen = new Set();
mkdirSync(new URL('public/strokes/', root), { recursive: true });
for (const l of LEVELS) {
  const out = {};
  for (const c of l.words.flatMap((w) => [...w.zh])) {
    if (seen.has(c)) continue;
    seen.add(c);
    const { strokes, medians } = JSON.parse(readFileSync(new URL(`node_modules/hanzi-writer-data/${c}.json`, root), 'utf8'));
    out[c] = { strokes, medians };
  }
  writeFileSync(new URL(`public/strokes/${l.id}.json`, root), JSON.stringify(out));
  console.log(l.name, Object.keys(out).length);
}
