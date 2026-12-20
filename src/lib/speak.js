import { LESSONS } from './intro.js';
import { SCENES } from './scenes.js';
import { TALKS } from './talks.js';
import { WORDS } from './words.js';

// #region PINYIN PER CHARACTER
const HAN = /\p{Script=Han}/gu;
export const chars = (text) => text.match(HAN) ?? [];
const V = '(?:[aeiou][\\u0300-\\u030c]*)+', GAP = '[^a-z_\\u0300-\\u030c]*';
// [en]: _ MARKS A WORD THAT STARTS WITH A VOWEL, INSIDE A WORD EVERY SYLLABLE HAS A CONSONANT OR AN APOSTROPHE
// [vn]: _ ĐÁNH DẤU TỪ BẮT ĐẦU BẰNG NGUYÊN ÂM, GIỮA TỪ THÌ ÂM TIẾT NÀO CŨNG CÓ PHỤ ÂM HOẶC DẤU NHÁY
const SYL = `((?:[zcs]h|[bpmfdtnlgkhjqxrzcsyw])${V}(?:ng|n)?|_${V}(?:ng|n|r)?|r)`;
// [en]: CUT THE PINYIN INTO ONE SYLLABLE PER CHARACTER, null WHEN IT DOES NOT FIT
// [vn]: CẮT PINYIN THÀNH MỖI CHỮ MỘT ÂM TIẾT, KHÔNG KHỚP THÌ TRẢ null
export const syllables = (zh, py) => {
  const n = chars(zh).length;
  return py.toLowerCase().normalize('NFD').replace(/(^|[^a-z\u0300-\u030c])(?=[aoe])/g, '$1_').match(new RegExp(`^${GAP}${Array(n).fill(SYL).join(GAP)}${GAP}$`))?.slice(1).map((s) => s.replace('_', '').normalize('NFC')) ?? null;
};
let table = null;
const readings = (c) => {
  if (!table) {
    table = new Map();
    const add = (zh, py) => syllables(zh, py)?.forEach((s, i) => { const k = chars(zh)[i]; table.set(k, (table.get(k) ?? new Set()).add(s)); });
    for (const w of WORDS) { add(w.zh, w.py); add(w.ex, w.exPy); }
    for (const s of [...SCENES, ...TALKS]) for (const l of s.lines) add(l[2], l[3]);
    for (const l of LESSONS) for (const it of l.items) if (it.zh && it.py) add(it.zh, it.py);
  }
  return [...(table.get(c) ?? [])];
};
const plain = (s) => s.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '');
// #endregion

// #region NUMBERS
// [en]: THE BROWSER WRITES 58, THE SENTENCE HAS 五十八
// [vn]: TRÌNH DUYỆT VIẾT 58, CÒN CÂU MẪU LÀ 五十八
const D = '零一二三四五六七八九';
const each = (s) => [...s].map((c) => D[c]).join('');
const count = (s) => {
  if (s.length > 4 || (s.length > 1 && s[0] === '0')) return each(s);
  if (Number(s) === 0) return '零';
  const t = [...s].map((c, i) => (c === '0' ? '零' : D[c] + ['', '十', '百', '千'][s.length - 1 - i])).join('');
  return t.replace(/零+/g, '零').replace(/零$/, '').replace(/^一十/, '十');
};
export const numbers = (text) => text
  .replace(/(\d{1,2})[:：](\d\d)/g, (_, h, m) => `${count(String(Number(h)))}点${m === '00' ? '' : m === '30' ? '半' : `${count(m)}分`}`)
  .replace(/(\d{4})(?=年)/g, (s) => each(s))
  .replace(/(\d+)\.(\d+)/g, (_, a, b) => `${count(a)}点${each(b)}`)
  .replace(/([\d零一二三四五六七八九十百千点]+)%/g, '百分之$1')
  .replace(/\d+/g, count);
// #endregion

// #region GRADE
// [en]: 2 = RIGHT SOUND, 1 = RIGHT SYLLABLE BUT ANOTHER TONE, 0 = ANOTHER SOUND. OTHER CHARACTERS WITH THE SAME SOUND COUNT AS RIGHT
// [vn]: 2 = ĐÚNG ÂM, 1 = ĐÚNG VẦN NHƯNG KHÁC THANH, 0 = KHÁC ÂM. CHỮ KHÁC MÀ ĐỌC GIỐNG HỆT VẪN TÍNH ĐÚNG
const TWO = '二两';
const match = (a, py, b) => {
  if (a === b || (TWO.includes(a) && TWO.includes(b))) return 2;
  const own = py ? [py] : readings(a), other = readings(b);
  if (own.some((s) => other.includes(s))) return 2;
  return own.some((s) => other.some((o) => plain(o) === plain(s))) ? 1 : 0;
};
// [en]: LINE UP WHAT WAS HEARD WITH THE SENTENCE. RESULT PER CHARACTER: { c, py, state, heard }
// [vn]: XẾP PHẦN NGHE ĐƯỢC KHỚP VỚI CÂU MẪU. MỖI CHỮ TRẢ VỀ { c, py, state, heard }
const gradeOne = (zh, py, text) => {
  const a = chars(zh), b = chars(numbers(text)), s = syllables(zh, py) ?? [];
  const m = a.map((c, i) => b.map((d) => match(c, s[i], d)));
  const best = [...Array(a.length + 1)].map(() => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) best[i][j] = Math.max(best[i + 1][j], best[i][j + 1], best[i + 1][j + 1] + m[i][j]);
  const out = a.map((c, i) => ({ c, py: s[i] ?? '', state: 0, heard: '' }));
  for (let i = 0, j = 0; i < a.length && j < b.length;) {
    if (m[i][j] && best[i][j] === best[i + 1][j + 1] + m[i][j]) { out[i].state = m[i][j]; out[i].heard = b[j]; i++; j++; }
    else if (best[i][j] === best[i + 1][j]) i++;
    else j++;
  }
  return { text, score: a.length ? best[0][0] / (2 * a.length) : 0, list: out, ok: out.filter((x) => x.state === 2).length / (a.length || 1) >= 0.8 };
};
// [en]: THE BROWSER GIVES SEVERAL GUESSES, KEEP THE ONE CLOSEST TO THE SENTENCE
// [vn]: TRÌNH DUYỆT ĐOÁN VÀI CÁCH, LẤY CÁCH GẦN CÂU MẪU NHẤT
export const grade = (zh, py, texts) => texts.map((t) => gradeOne(zh, py, t)).reduce((x, y) => (y.score > x.score ? y : x));
// #endregion
