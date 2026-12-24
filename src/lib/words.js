import hsk1 from './hsk1.js';
import hsk2 from './hsk2.js';
import hsk3 from './hsk3.js';
import dien from './dien.js';
import ketoan from './ketoan.js';
import hsk4 from './hsk4.js';
import hsk5 from './hsk5.js';
import hsk6 from './hsk6.js';
import hsk7 from './hsk7.js';

// #region LEVELS
// [en]: key = NAME OF THE WORD IN THE SAVED PROGRESS, A DIGIT TELLS HOMOGRAPHS APART (还, 还2)
// [vn]: key = TÊN TỪ TRONG TIẾN ĐỘ ĐÃ LƯU, SỐ ĐỂ PHÂN BIỆT TỪ CÙNG MẶT CHỮ (还, 还2)
export const WORDS = [], TOPICS = [];
// [en]: LEVELS 4 AND 5 ARE WORK VOCABULARY BUILT ON HSK 1-3. NEW LEVELS GO LAST, SO SAVED LINKS AND LESSON NUMBERS STAY
// [vn]: CẤP 4 VÀ 5 LÀ TỪ CHUYÊN NGÀNH DỰA TRÊN HSK 1-3. CẤP MỚI THÊM VÀO CUỐI ĐỂ SỐ BÀI ĐÃ LƯU KHÔNG ĐỔI
// [en]: A ROW WITH ONLY A KEY IS A WORD ALREADY IN AN EARLIER LEVEL, ONE PROGRESS FOR BOTH
// [vn]: DÒNG CHỈ CÓ TỪ LÀ TỪ ĐÃ CÓ Ở CẤP TRƯỚC, DÙNG CHUNG MỘT TIẾN ĐỘ
const NAMES = ['HSK 1', 'HSK 2', 'HSK 3', 'Điện – Tự động hoá', 'Kế toán', 'HSK 4', 'HSK 5', 'HSK 6', 'HSK 7–9'], PAGES = ['hsk1', 'hsk2', 'hsk3', 'dien', 'ke-toan', 'hsk4', 'hsk5', 'hsk6', 'hsk7'], BY = new Map();
export const LEVELS = [hsk1, hsk2, hsk3, dien, ketoan, hsk4, hsk5, hsk6, hsk7].map((raw, n) => {
  const level = n + 1, topics = raw.trim().split('\n#').map((block, i) => {
    const [head, ...rows] = block.replace(/^#/, '').split('\n');
    const [title, glyph] = head.split('|');
    const topic = { id: String(TOPICS.length + 1), no: i + 1, level, title, glyph };
    topic.words = rows.map((row) => {
      const [key, py, vi, pic, ex, exPy, exVi] = row.split('|');
      if (!py) return Object.assign(BY.get(key), { shared: true });
      const w = { key, zh: key.replace(/\d/, ''), py, vi, pic, ex, exPy, exVi, topic: TOPICS.length + 1, level };
      BY.set(key, w);
      return w;
    });
    TOPICS.push(topic);
    return topic;
  });
  return { id: level, name: NAMES[n], page: PAGES[n], topics, words: topics.flatMap((t) => t.words) };
});
// [en]: DISPLAY AND LEARNING ORDER: ALL HSK LEVELS, THEN WORK VOCABULARY
// [vn]: THỨ TỰ HIỆN VÀ HỌC: HẾT CÁC CẤP HSK RỒI TỚI TỪ CHUYÊN NGÀNH
export const SHOWN = [...LEVELS.filter((l) => l.name.startsWith('HSK')), LEVELS[3], LEVELS[4]];
WORDS.push(...new Set(SHOWN.flatMap((l) => l.words)));
// #endregion
