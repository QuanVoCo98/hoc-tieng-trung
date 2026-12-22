import { dayKey, empty, merge, record } from './progress.js';
import { hasVoice } from './say.js';
import { gradeWord } from './srs.js';

// #region STATE
// [en]: cloud = none | out | wait | ok | error. skip, sim = ADMIN TOOLS, NEVER SAVED. notes = REMARKS OF THE OTHER ADMINS
// [vn]: cloud = none (CHƯA CẤU HÌNH) | out (CHƯA ĐĂNG NHẬP) | wait | ok | error. skip, sim = CÔNG CỤ ADMIN, KHÔNG LƯU. notes = GÓP Ý CỦA CÁC ADMIN KHÁC
export const app = $state({ user: null, reviewer: false, notes: [], shared: true, cloud: 'none', voice: hasVoice(), skip: 0, sim: '', p: empty() });
// [en]: BROWSERS LOAD THE VOICE LIST LATE
// [vn]: TRÌNH DUYỆT NẠP DANH SÁCH GIỌNG ĐỌC TRỄ
globalThis.speechSynthesis?.addEventListener('voiceschanged', () => { app.voice = hasVoice(); });
let key = 'guest', push = null, real = empty();
export const now = () => new Date(Date.now() + app.skip * 864e5);
// #endregion

// #region LOCAL COPY
const read = (k) => { try { return merge(JSON.parse(localStorage.getItem(`tq:${k}`)), empty()); } catch { return empty(); } };
const write = (k, v) => { try { localStorage.setItem(`tq:${k}`, JSON.stringify(v)); } catch { /* PRIVATE MODE */ } };
app.p = real = read('guest');
export const mine = () => real;
export const setProgress = (p) => { real = p; write(key, p); if (!app.sim) app.p = p; };
// [en]: SWITCH ACCOUNT. WORK DONE BEFORE SIGN-IN MOVES INTO THE ACCOUNT
// [vn]: ĐỔI TÀI KHOẢN. TIẾN ĐỘ HỌC TRƯỚC KHI ĐĂNG NHẬP ĐƯỢC CHUYỂN VÀO TÀI KHOẢN
export const useAccount = (uid, sender) => {
  push = sender;
  key = uid ?? 'guest';
  app.sim = ''; app.skip = 0;
  if (!uid) return void (app.p = real = read('guest'));
  setProgress(merge(read(uid), read('guest')));
  write('guest', empty());
};
// #endregion

// #region STUDY RESULT
// [en]: WHILE SIMULATING, RESULTS STAY IN MEMORY ONLY
// [vn]: KHI ĐANG "XEM NHƯ", KẾT QUẢ CHỈ NẰM TRONG BỘ NHỚ
const change = (fn) => { if (app.sim) app.p = fn($state.snapshot(app.p)); else setProgress(fn(real)); };
export const finish = (id, score, answers) => { change((p) => record(p, id, score, answers, dayKey(now()))); if (!app.sim) push?.(); };
export const review = (zh, ok) => change((p) => gradeWord(p, zh, ok, now()));
// #endregion

// #region REVIEWER
export const simulate = (name, p) => { app.sim = name; app.skip = 0; app.p = name ? p : real; };
export const mark = (key, marks, note, fix = '') => {
  const add = (p) => ({ ...p, checks: { ...p.checks, [key]: [Date.now(), marks, note, fix] } });
  setProgress(add(real));
  if (app.sim) app.p = add($state.snapshot(app.p));
  push?.();
};
// #endregion
