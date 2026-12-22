// [en]: STROKE FILES BY LEVEL, LOADED ONLY WHEN SOMEONE WRITES. MADE BY tools/strokes.mjs
// [vn]: FILE NÉT CHỮ THEO CẤP, CHỈ TẢI KHI CẦN VIẾT. TẠO BẰNG tools/strokes.mjs
import { SHOWN } from './words.js';
import chuan from 'hanzi-writer-data/川.json';

const files = {};
const file = (n) => (files[n] ??= fetch(`strokes/${n}.json`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).catch((e) => { delete files[n]; throw e; }));
export const strokeOf = async (c) => {
  if (c === '川') return chuan;
  for (const n of SHOWN) { const d = (await file(n.id))[c]; if (d) return d; }
  throw Error(c);
};
