// [en]: MAKE THE MP3 FILES WITH AZURE SPEECH. THE KEY STAYS IN ../azure.txt, OUTSIDE THE REPOSITORY
// [vn]: TẠO FILE MP3 BẰNG AZURE SPEECH. KHOÁ NẰM Ở ../azure.txt, NGOÀI KHO MÃ NGUỒN
//   node tools/mp3.mjs          COUNT ONLY | CHỈ ĐẾM
//   node tools/mp3.mjs thu      MAKE 6 SAMPLES | TẠO 6 FILE NGHE THỬ
//   node tools/mp3.mjs trung    CHINESE ONLY | CHỈ TIẾNG TRUNG
//   node tools/mp3.mjs tao      MAKE ALL THAT IS MISSING | TẠO MỌI FILE CÒN THIẾU
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { allClips, clipId, meanClip, wordClip, exClip } from '../src/lib/clips.js';
import { WORDS } from '../src/lib/words.js';

const root = new URL('../', import.meta.url), dir = new URL('public/mp3/', root), mode = process.argv[2] ?? '';
const VOICE = { f: ['zh-CN', 'zh-CN-XiaoxiaoNeural'], m: ['zh-CN', 'zh-CN-YunxiNeural'], v: ['vi-VN', 'vi-VN-HoaiMyNeural'], w: ['vi-VN', 'vi-VN-NamMinhNeural'] };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// #region LIST
const have = () => new Set(existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)) : []);
const all = new Map(allClips().map((c) => [clipId(c), c]));
const sample = [WORDS.find((w) => w.zh === '你好'), WORDS.find((w) => w.key === '长'), WORDS.find((w) => w.key === '长2')];
const list = mode === 'thu' ? [...sample.map(wordClip), meanClip(sample[0]), ...sample.slice(0, 2).map(exClip)].map((c) => [clipId(c), c]) : [...all].filter(([, c]) => mode !== 'trung' || 'fm'.includes(c[0]));
const done = have(), todo = list.filter(([id]) => !done.has(id));
const size = todo.reduce((n, [, c]) => n + [...c[1]].reduce((k, x) => k + (x > '\u2e80' ? 2 : 1), 0), 0);
console.log(`Cần ${list.length} file, còn thiếu ${todo.length}, khoảng ${size.toLocaleString('vi-VN')} ký tự (chữ Hán tính là 2).`);
// #endregion

// #region AZURE
// [en]: SINGLE CHARACTERS GET THEIR PINYIN SO 长 IS READ cháng OR zhǎng AS INTENDED
// [vn]: TỪ MỘT CHỮ KÈM PINYIN ĐỂ 长 ĐỌC ĐÚNG cháng HAY zhǎng
export const sapi = (py) => {
  const d = py.toLowerCase().normalize('NFD'), tone = ['\u0304', '\u0301', '\u030c', '\u0300'].findIndex((m) => d.includes(m)) + 1 || 5;
  return `${d.replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC').replace('ü', 'v')} ${tone}`;
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ssml = ([v, text, py], plain) => {
  const [lang, name] = VOICE[v], body = py && !plain && [...text].length === 1 ? `<phoneme alphabet="sapi" ph="${sapi(py)}">${esc(text)}</phoneme>` : esc(text);
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${lang}"><voice name="${name}"><prosody rate="${'vw'.includes(v) ? '0%' : py ? '-25%' : '-20%'}">${body}</prosody></voice></speak>`;
};
const note = () => writeFileSync(new URL('src/lib/mp3.js', root), `// MADE BY tools/mp3.mjs\nexport default '${[...have()].filter((id) => all.has(id)).sort().join('')}';\n`);

if (['thu', 'trung', 'tao'].includes(mode) && todo.length) {
  const file = new URL('../azure.txt', root);
  if (!existsSync(file)) { console.log('Chưa có file azure.txt trong thư mục 104_APP_TQ. Xem HUONG_DAN_AZURE_MP3.txt.'); process.exit(1); }
  const [key, ...rest] = readFileSync(file, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).map((s) => s.trim()), region = rest.find((s) => /^[a-z]{4,24}\d?$/.test(s));
  if (!key || !region) { console.log('File azure.txt cần 2 dòng: dòng 1 là khoá, dòng 2 là vùng, ví dụ southeastasia.'); process.exit(1); }
  mkdirSync(dir, { recursive: true });
  const ask = (clip, plain) => fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST', body: ssml(clip, plain), signal: AbortSignal.timeout(30000),
    headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'mp3-tool' }
  });
  // [en]: THE FREE PLAN ALLOWS 20 REQUESTS A MINUTE. STOP ANY TIME, THE NEXT RUN CONTINUES
  // [vn]: GÓI MIỄN PHÍ CHO 20 YÊU CẦU MỖI PHÚT. DỪNG LÚC NÀO CŨNG ĐƯỢC, LẦN SAU CHẠY TIẾP
  let n = 0, bad = 0;
  for (const [id, clip] of todo) {
    const t0 = Date.now();
    let r, plain = false;
    for (let tries = 0; tries < 6; tries++) {
      r = await ask(clip, plain).catch((e) => ({ ok: false, status: e.name }));
      if (r.ok || r.status === 401 || r.status === 403) break;
      if (r.status === 400) { if (plain) break; plain = true; } else await wait(20000);
    }
    if (r.status === 401 || r.status === 403) { console.log(`Azure từ chối khoá (${r.status}). Kiểm tra lại khoá và vùng trong azure.txt.`); break; }
    const data = r.ok ? new Uint8Array(await r.arrayBuffer()) : null;
    // [en]: THE PLAYER RELIES ON THIS EXACT MP3 FORMAT
    // [vn]: TRÌNH PHÁT DỰA VÀO ĐÚNG ĐỊNH DẠNG MP3 NÀY
    if (!data || data.length < 1000 || data[0] !== 0xff || data[1] !== 0xf3 || data[2] >> 2 !== 0x19) { bad++; console.log('LỖI', r.status, clip[1]); if (bad > 9) { console.log('Dừng vì quá nhiều lỗi.'); break; } continue; }
    writeFileSync(new URL(`${id}.mp3`, dir), data);
    if (plain) console.log('Không dùng được pinyin, hãy nghe lại:', clip[1], clip[2] ?? '', `${id}.mp3`);
    if (mode === 'thu') console.log(`${id}.mp3`, clip[1], clip[2] ?? '');
    if (++n % 50 === 0) { note(); console.log(`${n}/${todo.length}, còn khoảng ${Math.ceil((todo.length - n) / 19)} phút`); }
    await wait(Math.max(0, 3150 - (Date.now() - t0)));
  }
  note();
  console.log(`Xong ${n} file, lỗi ${bad}.`);
}
// #endregion
