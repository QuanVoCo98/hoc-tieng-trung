// #region SHAPE
// [en]: words = { WORD: CARD }, SEE srs.js. checks = { WORD OR @SCREEN: [TIME, MARKS, NOTE, FIX] }, SEE admin.js
// [vn]: words = { TỪ: THẺ }, XEM srs.js. checks = { TỪ HOẶC @MÀN HÌNH: [LÚC, ĐÁNH DẤU, GHI CHÚ, BẢN SỬA] }, XEM admin.js
export const PASS = 80;
export const empty = () => ({ lessons: {}, days: {}, words: {}, checks: {} });
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// #endregion

// #region MERGE
// [en]: MERGE TWO DEVICES: BEST SCORE, LARGER DAY COUNT, LATEST CARD AND LATEST REVIEW MARK
// [vn]: GỘP HAI MÁY: ĐIỂM CAO NHẤT, SỐ CÂU LỚN HƠN, THẺ VÀ ĐÁNH DẤU MỚI NHẤT
const mapWith = (better) => (a = {}, b = {}) => {
  const out = { ...a };
  for (const k in b) if (!(k in out) || better(b[k], out[k])) out[k] = b[k];
  return out;
};
const maxMap = mapWith((x, y) => x > y);
const lastMap = (i) => mapWith((x, y) => x[i] > y[i] || (x[i] === y[i] && JSON.stringify(x) > JSON.stringify(y)));
const lastCard = lastMap(5), lastCheck = lastMap(0);
export const merge = (a, b) => ({ lessons: maxMap(a?.lessons, b?.lessons), days: maxMap(a?.days, b?.days), words: lastCard(a?.words, b?.words), checks: lastCheck(a?.checks, b?.checks) });
const sorted = (m = {}) => Object.keys(m).sort().map((k) => [k, m[k]]);
const flat = (p) => JSON.stringify(Object.keys(empty()).map((k) => sorted(p?.[k])));
export const same = (a, b) => flat(a) === flat(b);
// #endregion

// #region CLOUD FORM
// [en]: FIRESTORE INDEXES EVERY NUMBER OF EVERY CARD (40,000 AT MOST), SO ALL CARDS GO AS ONE TEXT.
// [en]: IT LOOKS LIKE A CARD WITH THE SENDING TIME, SO AN OLD APP VERSION KEEPS THE NEWEST ONE
// [vn]: FIRESTORE LẬP CHỈ MỤC TỪNG SỐ CỦA MỖI THẺ (TỐI ĐA 40.000), NÊN GỬI MỌI THẺ TRONG MỘT CHUỖI.
// [vn]: CHUỖI CÓ DẠNG MỘT THẺ KÈM LÚC GỬI, ĐỂ BẢN APP CŨ LUÔN GIỮ BẢN MỚI NHẤT
export const wrap = (p, now = Date.now()) => ({ ...p, words: { '*': [JSON.stringify(p.words), 0, 0, 0, 0, now] } });
export const unwrap = (d) => {
  if (!d?.words?.['*']) return d;
  const { '*': all, ...old } = d.words;
  return { ...d, words: lastCard(JSON.parse(all[0]), old) };
};
// #endregion

// #region RULES
export const passed = (p, id) => (p.lessons[id] ?? 0) >= PASS;
export const isOpen = (p, ids, i, reviewer) => reviewer || i === 0 || passed(p, ids[i]) || passed(p, ids[i - 1]);
export const record = (p, id, score, answers, day = dayKey()) => ({
  ...p,
  lessons: id ? maxMap(p.lessons, { [id]: score }) : p.lessons,
  days: { ...p.days, [day]: (p.days[day] ?? 0) + answers }
});
export const lastDays = (n, now = new Date()) => [...Array(n)].map((_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - (n - 1 - i)));
export const streak = (days, now = new Date()) => {
  let n = 0, i = days[dayKey(now)] ? 0 : 1;
  while (days[dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - i))]) { n++; i++; }
  return n;
};
// #endregion
