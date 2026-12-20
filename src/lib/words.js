import hsk1 from './hsk1.js';
import hsk2 from './hsk2.js';
import hsk3 from './hsk3.js';
import dien from './dien.js';
import ketoan from './ketoan.js';

// #region LEVELS
// [en]: key = NAME OF THE WORD IN THE SAVED PROGRESS, A DIGIT TELLS HOMOGRAPHS APART (还, 还2)
// [vn]: key = TÊN TỪ TRONG TIẾN ĐỘ ĐÃ LƯU, SỐ ĐỂ PHÂN BIỆT TỪ CÙNG MẶT CHỮ (还, 还2)
export const WORDS = [], TOPICS = [];
// [en]: LEVELS 4 AND 5 ARE WORK VOCABULARY, EACH BUILT ON HSK 1-3 ONLY
// [vn]: CẤP 4 VÀ 5 LÀ TỪ CHUYÊN NGÀNH, MỖI CẤP CHỈ DỰA TRÊN HSK 1-3
const NAMES = ['HSK 1', 'HSK 2', 'HSK 3', 'Điện – Tự động hoá', 'Kế toán'], PAGES = ['hsk1', 'hsk2', 'hsk3', 'dien', 'ke-toan'];
export const LEVELS = [hsk1, hsk2, hsk3, dien, ketoan].map((raw, n) => {
  const level = n + 1, topics = raw.trim().split('\n#').map((block, i) => {
    const [head, ...rows] = block.replace(/^#/, '').split('\n');
    const [title, glyph] = head.split('|');
    const topic = { id: String(TOPICS.length + 1), no: i + 1, level, title, glyph };
    topic.words = rows.map((row) => {
      const [key, py, vi, pic, ex, exPy, exVi] = row.split('|');
      return { key, zh: key.replace(/\d/, ''), py, vi, pic, ex, exPy, exVi, topic: TOPICS.length + 1, level };
    });
    TOPICS.push(topic);
    WORDS.push(...topic.words);
    return topic;
  });
  return { id: level, name: NAMES[n], page: PAGES[n], topics, words: topics.flatMap((t) => t.words) };
});
// #endregion
