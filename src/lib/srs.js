import { createEmptyCard, fsrs, Rating, State } from 'ts-fsrs';
import { LEVELS, WORDS } from './words.js';
import { dayKey } from './progress.js';

// #region CARD
// [en]: CARD = [DUE, STABILITY, DIFFICULTY, REVIEWS, LAPSES, LAST REVIEW, FIRST LEARNED], TIMES IN MS
// [vn]: THẺ = [HẠN ÔN, ĐỘ BỀN, ĐỘ KHÓ, SỐ LẦN ÔN, SỐ LẦN QUÊN, LẦN ÔN CUỐI, NGÀY HỌC ĐẦU], THỜI GIAN TÍNH MS
const f = fsrs({ enable_short_term: false, enable_fuzz: false });
const round = (x) => Math.round(x * 1e4) / 1e4;
const open = ([due, stability, difficulty, reps, lapses, last]) => ({ ...createEmptyCard(new Date(last)), due: new Date(due), stability, difficulty, reps, lapses, state: State.Review, last_review: new Date(last) });
export const grade = (card, ok, now) => {
  const c = f.next(card ? open(card) : createEmptyCard(now), now, ok ? Rating.Good : Rating.Again).card;
  return [+c.due, round(c.stability), round(c.difficulty), c.reps, c.lapses, +now, card?.[6] ?? +now];
};
// [en]: ONE GRADE PER WORD PER DAY, EXTRA PRACTICE ON THE SAME DAY DOES NOT STRETCH THE SCHEDULE
// [vn]: MỖI TỪ CHỈ CHẤM MỘT LẦN MỖI NGÀY, LUYỆN THÊM TRONG NGÀY KHÔNG ĐẨY LỊCH ÔN RA XA
export const gradeWord = (p, key, ok, now) => {
  const old = p.words[key];
  if (old && dayKey(new Date(old[5])) === dayKey(now)) return p;
  return { ...p, words: { ...p.words, [key]: grade(old, ok, now) } };
};
// #endregion

// #region DAILY PLAN
export const SIZE = 20, NEW_PER_ROUND = 6, NEW_PER_DAY = 12;
export const known = (p, words = WORDS) => words.filter((w) => p.words[w.key]);
export const fresh = (p, words = WORDS) => words.filter((w) => !p.words[w.key]);
const midnight = (now, days) => +new Date(now.getFullYear(), now.getMonth(), now.getDate() + days);
export const due = (p, now, end = midnight(now, 1)) => known(p).filter((w) => p.words[w.key][0] < end).sort((a, b) => p.words[a.key][0] - p.words[b.key][0]);
// [en]: ONE ROUND: 14 DUE WORDS AND 6 NEW WORDS, AT MOST 12 NEW WORDS A DAY
// [vn]: MỘT LƯỢT: 14 TỪ ĐẾN HẠN VÀ 6 TỪ MỚI, MỖI NGÀY TỐI ĐA 12 TỪ MỚI
// [en]: NEW WORDS CONTINUE THE LEVEL LEARNED LAST, THEN THE OTHER LEVELS
// [vn]: TỪ MỚI TIẾP TỤC CẤP VỪA HỌC GẦN NHẤT, HẾT CẤP ĐÓ MỚI SANG CẤP KHÁC
const going = (p) => {
  const last = known(p).filter((w) => !w.shared).reduce((a, b) => (a && p.words[a.key][6] >= p.words[b.key][6] ? a : b), null)?.level;
  return last ? [...new Set([...LEVELS[last - 1].words, ...WORDS])] : WORDS;
};
export const dailyPlan = (p, now, words = going(p)) => {
  const start = midnight(now, 0), end = midnight(now, 1);
  const today = known(p).filter((w) => p.words[w.key][6] >= start && p.words[w.key][6] < end).length;
  return { old: due(p, now).slice(0, SIZE - NEW_PER_ROUND), add: fresh(p, words).slice(0, Math.max(0, Math.min(NEW_PER_ROUND, NEW_PER_DAY - today))) };
};
// #endregion
