import { LESSONS } from './intro.js';

// #region HELPERS
export const shuffle = (a) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
};
// [en]: TONE NUMBER FROM THE ACCENT MARK, 5 = NEUTRAL
// [vn]: SỐ THANH LẤY TỪ DẤU PINYIN, 5 = THANH NHẸ
export const toneOf = (s) => {
  const d = s.normalize('NFD');
  return d.includes('\u0304') ? 1 : d.includes('\u0301') ? 2 : d.includes('\u030C') ? 3 : d.includes('\u0300') ? 4 : 5;
};
// #endregion

// #region QUESTIONS
// [en]: label = CORRECT ANSWER TEXT FOR EACH QUIZ KIND
// [vn]: label = ĐÁP ÁN ĐÚNG CHO TỪNG KIỂU CÂU HỎI
const label = { tone: (x) => String(toneOf(x.py)), sound: (x) => x.key, read: (x) => x.py, mean: (x) => x.vi };
const build = (kind, items, pool) => items.map((it) => {
  if (kind === 'write') return { kind, it };
  const right = label[kind](it);
  let opts;
  if (kind === 'tone') opts = ['1', '2', '3', '4'];
  else if (it.bad) opts = shuffle([right, ...it.bad]);
  else opts = shuffle([right, ...shuffle([...new Set(pool.map(label[kind]))].filter((x) => x !== right)).slice(0, 3)]);
  return { kind, it, right, opts };
});
export const lessonQuiz = (l) => build(l.kind, shuffle(l.items).slice(0, 10), l.items);
// [en]: ONE ENTRY PER CHARACTER, SO A ROUND NEVER REPEATS A WORD
// [vn]: MỖI CHỮ CHỈ CÓ MỘT LẦN, NÊN MỘT LƯỢT CHƠI KHÔNG HỎI TRÙNG
export const TONE_POOL = [...new Map(LESSONS.filter((l) => l.kind === 'tone' || l.kind === 'sound').flatMap((l) => l.items).map((x) => [x.zh, x])).values()];
export const toneQuiz = () => build('tone', shuffle(TONE_POOL).slice(0, 10), TONE_POOL);
// #endregion
