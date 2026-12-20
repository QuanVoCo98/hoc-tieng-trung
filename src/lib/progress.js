// #region SHAPE
export const PASS = 80;
export const empty = () => ({ lessons: {}, days: {} });
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// #endregion

// #region MERGE
// [en]: MERGE TWO DEVICES: KEEP THE BEST SCORE AND THE LARGER DAY COUNT
// [vn]: GỘP HAI MÁY: GIỮ ĐIỂM CAO NHẤT VÀ SỐ CÂU LỚN HƠN TRONG NGÀY
const maxMap = (a = {}, b = {}) => {
  const out = { ...a };
  for (const k in b) out[k] = Math.max(out[k] ?? 0, b[k]);
  return out;
};
export const merge = (a, b) => ({ lessons: maxMap(a?.lessons, b?.lessons), days: maxMap(a?.days, b?.days) });
const sorted = (m = {}) => Object.keys(m).sort().map((k) => [k, m[k]]);
export const same = (a, b) => JSON.stringify([sorted(a?.lessons), sorted(a?.days)]) === JSON.stringify([sorted(b?.lessons), sorted(b?.days)]);
// #endregion

// #region RULES
export const passed = (p, id) => (p.lessons[id] ?? 0) >= PASS;
export const isOpen = (p, ids, i, reviewer) => reviewer || i === 0 || passed(p, ids[i]) || passed(p, ids[i - 1]);
export const record = (p, id, score, answers, day = dayKey()) => ({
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
