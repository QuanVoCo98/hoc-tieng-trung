// #region SPEECH TO TEXT
const Rec = globalThis.SpeechRecognition ?? globalThis.webkitSpeechRecognition;
// [en]: TURNED OFF FOR THIS VISIT ONCE THE SERVICE FAILED
// [vn]: DỊCH VỤ ĐÃ HỎNG MỘT LẦN THÌ TẮT TRONG LẦN MỞ APP NÀY
let dead = !Rec;
export const canListen = () => !dead;
// [en]: done GIVES { texts, why }. why = '' | quiet | denied | dead
// [vn]: done TRẢ { texts, why }. why = '' | quiet (KHÔNG NGHE THẤY) | denied (CHƯA CHO DÙNG MICRO) | dead (DỊCH VỤ HỎNG)
export const listen = (ontext) => {
  const rec = new Rec();
  let texts = [], why = '', finish, timer;
  const done = new Promise((r) => { finish = r; });
  const end = (w) => {
    clearTimeout(timer);
    rec.onresult = rec.onerror = rec.onend = null;
    if (w === 'dead') { dead = true; rec.abort(); }
    finish({ texts, why: w || (texts.length ? '' : 'quiet') });
  };
  // [en]: AN INSTALLED iPHONE APP CAN HANG WITHOUT ANY EVENT, SO STOP NEEDS A LIMIT OF ITS OWN
  // [vn]: APP CÀI TRÊN iPHONE CÓ THỂ TREO MÀ KHÔNG BÁO GÌ, NÊN LỆNH DỪNG PHẢI CÓ GIỚI HẠN RIÊNG
  const stop = () => { clearTimeout(timer); timer = setTimeout(() => end(texts.length ? '' : 'dead'), 4000); try { rec.stop(); } catch { end('dead'); } };
  rec.lang = 'zh-CN'; rec.interimResults = true; rec.maxAlternatives = 5;
  rec.onresult = (e) => {
    const rows = [...e.results];
    texts = rows.length === 1 ? [...rows[0]].map((x) => x.transcript) : [rows.map((r) => r[0].transcript).join('')];
    ontext(texts[0]);
  };
  rec.onerror = (e) => { why = { 'no-speech': '', aborted: '', 'not-allowed': 'denied' }[e.error] ?? 'dead'; };
  rec.onend = () => end(why);
  timer = setTimeout(stop, 20000);
  try { rec.start(); } catch { end('dead'); }
  return { done, stop, cancel: () => { end('quiet'); rec.abort(); } };
};
// #endregion

// #region RECORD ON THE DEVICE
// [en]: THE SOUND STAYS IN MEMORY, IT IS NEVER SENT OR SAVED. RETURNS A FUNCTION THAT STOPS AND GIVES A PLAYABLE URL
// [vn]: TIẾNG CHỈ NẰM TRONG BỘ NHỚ, KHÔNG GỬI ĐI, KHÔNG LƯU. TRẢ VỀ HÀM DỪNG, HÀM ĐÓ TRẢ ĐỊA CHỈ ĐỂ NGHE LẠI
export const record = async () => {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const rec = new MediaRecorder(stream), parts = [];
  rec.ondataavailable = (e) => parts.push(e.data);
  const stopped = new Promise((r) => { rec.onstop = r; });
  rec.start();
  return async () => {
    if (rec.state !== 'inactive') rec.stop();
    await stopped;
    stream.getTracks().forEach((t) => t.stop());
    return URL.createObjectURL(new Blob(parts, { type: rec.mimeType }));
  };
};
// #endregion
