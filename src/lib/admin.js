import { LEVELS, SHOWN, TOPICS, WORDS } from './words.js';
import { IDS, LESSONS } from './intro.js';
import { SCENES } from './scenes.js';
import { TALKS } from './talks.js';
import { empty } from './progress.js';

// #region CORRECTION
// [en]: FIX = "py|vi|ex|exPy|exVi", EMPTY WHEN NOTHING CHANGED. ONE STRING, BECAUSE FIRESTORE HAS NO ARRAY INSIDE AN ARRAY
// [vn]: BẢN SỬA = "py|vi|ex|exPy|exVi", RỖNG KHI KHÔNG ĐỔI GÌ. LÀ MỘT CHUỖI VÌ FIRESTORE KHÔNG CHO MẢNG TRONG MẢNG
export const FIELDS = [['py', 'Pinyin'], ['vi', 'Nghĩa'], ['ex', 'Câu ví dụ'], ['exPy', 'Pinyin của câu'], ['exVi', 'Dịch câu']];
export const pack = (w) => FIELDS.map(([k]) => String(w[k]).replace(/[|\s]+/g, ' ').trim()).join('|');
export const unpack = (fix) => { const v = fix.split('|'); return Object.fromEntries(FIELDS.map(([k], i) => [k, v[i]])); };
export const changes = (w, fix) => { const n = fix ? unpack(fix) : w; return FIELDS.filter(([k]) => n[k] !== w[k]).map(([k, name]) => `${name}: "${w[k]}" → "${n[k]}"`); };
// #endregion

// #region SCREENS
// [en]: A SCREEN IS SAVED BESIDE THE WORDS, ITS KEY STARTS WITH @
// [vn]: MÀN HÌNH LƯU CHUNG CHỖ VỚI TỪ, KHÓA BẮT ĐẦU BẰNG @
const PAGES = { 'hom-nay': 'Hôm nay', hoc: 'Kho bài học', choi: 'Chơi', nghe: 'Nghe nói', toi: 'Tôi', 'nhap-mon': 'Nhập môn', bai: 'Bài', 'kiem-tra': 'Kiểm tra', 'san-thanh': 'Săn thanh điệu', 'hoc-tu': 'Học từ', 'chu-de': 'Bài từ vựng', 'hoc-bai': 'Học bài', viet: 'Luyện viết', 'xep-cau': 'Xếp câu', 'ghep-cap': 'Ghép cặp nhanh', 'mua-chu': 'Mưa chữ', 'dien-tu': 'Điền từ vào câu', canh: 'Hội thoại', 'nghe-bai': 'Nghe bài', 'nghe-cap': 'Nghe hội thoại', 'nghe-tu': 'Nghe từ', noi: 'Luyện nói', 'dong-vai': 'Đóng vai' };
export const screenKey = (hash) => { const [page, id] = hash.slice(1).split('/'); return '@' + (PAGES[page] || LEVELS.some((l) => l.page === page) ? page + (id ? `/${id}` : '') : 'hom-nay'); };
export const screenName = (key) => {
  const [page, id] = key.slice(1).split('/'), byLevel = page === 'hoc-tu' || page === 'nghe-cap';
  const at = byLevel ? LEVELS[id - 1]?.name : [...LESSONS, ...TOPICS, ...SCENES, ...TALKS].find((x) => x.id === id)?.title;
  return (PAGES[page] ?? LEVELS.find((l) => l.page === page)?.name ?? page) + (at ? `: ${at}` : '');
};
// #endregion

// #region LIST TO HANDLE
// [en]: A CORRECTION ALREADY IN THE APP DROPS OUT OF THE LIST BY ITSELF
// [vn]: BẢN SỬA ĐÃ CÓ TRONG APP THÌ TỰ RA KHỎI DANH SÁCH
const BY = new Map(WORDS.map((w) => [w.key, w]));
export const todo = (checks, who) => Object.entries(checks).flatMap(([key, [time, marks, note, fix = '']]) => {
  const w = BY.get(key), screen = key[0] === '@';
  if (!w && !screen) return [];
  const diff = w ? changes(w, fix) : [];
  if (fix && !diff.length) return [];
  if (!note && !diff.length && (!marks || marks === 'Đạt')) return [];
  return [{ who, key, w, time, name: w ? `${w.zh} (${w.py}, ${w.vi})` : screenName(key), text: [marks, note, ...diff].filter(Boolean).join('. ') }];
}).sort((a, b) => b.time - a.time);
// #endregion

// #region FREE PLAY
// [en]: PRETEND EXACTLY THESE WORDS ARE LEARNED AND DUE, SO EVERY GAME USES THEM FIRST (only: SEE gameWords)
// [vn]: COI NHƯ ĐÃ HỌC ĐÚNG CÁC TỪ NÀY VÀ ĐANG ĐẾN HẠN, NÊN MỌI TRÒ CHƠI ƯU TIÊN CHÚNG (only: XEM gameWords)
export const learned = (words, now) => {
  const t = +now, old = t - 864e5;
  return { ...empty(), only: true, lessons: Object.fromEntries(IDS.map((id) => [id, 90])), words: Object.fromEntries(words.map((w) => [w.key, [t, 3, 5, 1, 0, old, old]])) };
};
export const SCOPES = [{ name: 'Tất cả từ', words: WORDS }, ...SHOWN.flatMap((l) => [{ name: `Cả ${l.name}`, words: l.words, level: l }, ...l.topics.map((t) => ({ name: `${l.name}, bài ${t.no}: ${t.title}`, words: t.words, level: l }))])];
// #endregion
