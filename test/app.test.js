import test from 'node:test';
import assert from 'node:assert/strict';
import { GROUPS, IDS, LESSONS } from '../src/lib/intro.js';
import { lessonQuiz, toneOf, toneQuiz, TONE_POOL } from '../src/lib/quiz.js';
import { LEVELS, SHOWN, WORDS } from '../src/lib/words.js';
import { SCENES } from '../src/lib/scenes.js';
import { TALKS } from '../src/lib/talks.js';
import { allClips, clipId, exClip, lineClip, lineVi, meanClip, wordClip } from '../src/lib/clips.js';
import { chars, grade, numbers, syllables } from '../src/lib/speak.js';
import { join, silence, talkSteps, wordSteps } from '../src/lib/track.js';
import { ask, clashes, gameWords, image, round, sameOrder, tiles } from '../src/lib/ask.js';
import { dailyPlan, due, grade as mark, gradeWord, known } from '../src/lib/srs.js';
import { changes, learned, pack, SCOPES, screenKey, screenName, todo, unpack } from '../src/lib/admin.js';
import { existsSync, readFileSync } from 'node:fs';
import { empty, isOpen, merge, passed, record, same, streak, unwrap, wrap } from '../src/lib/progress.js';

test('content: ids unique, 100 radicals, no empty fields', () => {
  assert.equal(new Set(IDS).size, IDS.length);
  const rad = GROUPS.at(-1)[1];
  assert.deepEqual(rad.map((l) => l.items.length), Array(10).fill(10));
  assert.equal(new Set(rad.flatMap((l) => l.items.map((i) => i.show))).size, 100);
  for (const l of LESSONS) for (const i of l.items) assert.ok(i.zh && i.show && i.py && i.vi, `${l.id} ${i.show}`);
});
test('content: initials and finals really occur in the sample pinyin', () => {
  const plain = (s) => s.normalize('NFD').replace(/[\u0300\u0301\u0304\u030C]/g, '').normalize('NFC');
  for (const l of LESSONS.filter((x) => x.id.startsWith('ini'))) for (const i of l.items) assert.ok(plain(i.py).startsWith(i.key), i.py);
  const spell = { ü: ['yu'], üe: ['ue'], üan: ['yuan'], ün: ['yun'], uan: ['wan'], iong: ['yong'] };
  for (const l of LESSONS.filter((x) => x.id.startsWith('fin'))) for (const i of l.items) assert.ok([i.key, ...(spell[i.key] ?? [])].some((k) => plain(i.py).endsWith(k)), i.py);
});
test('quiz: one right answer among distinct options, in every lesson', () => {
  for (const l of LESSONS) for (const q of lessonQuiz(l)) {
    if (q.kind === 'write') continue;
    assert.equal(new Set(q.opts).size, q.opts.length, `${l.id} ${q.it.show}`);
    assert.ok(q.opts.includes(q.right) && q.opts.length >= 3, `${l.id} ${q.it.show}`);
  }
  assert.ok(TONE_POOL.every((i) => toneOf(i.py) < 5));
  assert.equal(toneQuiz().length, 10);
});
test('progress: pass mark, unlock order, skip test, reviewer', () => {
  let p = empty();
  assert.ok(isOpen(p, IDS, 0, false) && !isOpen(p, IDS, 1, false) && isOpen(p, IDS, 9, true));
  p = record(p, IDS[0], 79, 10); assert.ok(!isOpen(p, IDS, 1, false));
  p = record(p, IDS[0], 80, 10); assert.ok(isOpen(p, IDS, 1, false));
  p = record(p, IDS[0], 10, 10); assert.ok(passed(p, IDS[0]));
  p = record(p, IDS[5], 100, 10); assert.ok(isOpen(p, IDS, 5, false) && isOpen(p, IDS, 6, false) && !isOpen(p, IDS, 4, false));
});
test('sync: merge gives the same result in any order and never loses work', () => {
  const a = record(empty(), 'x', 90, 10, '2026-12-20'), b = record(record(empty(), 'x', 40, 5, '2026-12-20'), 'y', 100, 8, '2026-12-21');
  assert.ok(same(merge(a, b), merge(b, a)));
  assert.deepEqual(merge(a, b), { ...empty(), lessons: { x: 90, y: 100 }, days: { '2026-12-20': 10, '2026-12-21': 8 } });
  assert.ok(same(merge(merge(a, b), b), merge(a, b)));
  assert.ok(same(merge(undefined, a), a) && !same(a, undefined));
});
test('streak: counts back from today, or yesterday if today is empty', () => {
  const now = new Date(2027, 0, 1, 9);
  assert.equal(streak({ '2026-12-31': 3, '2026-12-30': 1 }, now), 2);
  assert.equal(streak({ '2027-01-01': 1, '2026-12-31': 3 }, now), 2);
  assert.equal(streak({ '2026-12-30': 1 }, now), 0);
});

const han = (s) => s.replace(/[^\u4e00-\u9fff]/g, '');
// [en]: WORDS A LEVEL MAY USE: HSK UP TO IT, WORK VOCABULARY USES HSK 1-3 AND ITSELF
// [vn]: TỪ MỘT CẤP ĐƯỢC DÙNG: HSK TỚI CẤP ĐÓ, TỪ CHUYÊN NGÀNH DÙNG HSK 1-3 VÀ CHÍNH NÓ
const ALLOW = LEVELS.map((l) => new Set([...(l.id > 1 ? ['没'] : []), ...(l.name.startsWith('HSK') ? SHOWN.slice(0, SHOWN.indexOf(l) + 1) : [...SHOWN.slice(0, 3), l]).flatMap((x) => x.words.map((w) => w.zh))]));
const inList = (t, level) => { const ok = [true]; for (let i = 0; i < t.length; i++) if (ok[i]) for (let k = 1; k < 7; k++) if (ALLOW[level - 1].has(t.slice(i, i + k))) ok[i + k] = true; return !!ok[t.length]; };
const at = (d) => new Date(2027, 0, d, 9);
test('words: every level complete, sentences stay inside the level, every picture exists', () => {
  assert.equal(new Set(WORDS.map((w) => w.key)).size, WORDS.length);
  assert.deepEqual(LEVELS.map((l) => l.words.length), [300, 200, 500, 160, 120, 990, 1579, 1777, 5562]);
  assert.ok(LEVELS.every((l) => new Set(l.words).size === l.words.length && l.topics.every((t) => t.words.length > 7 && t.words.length < 15 && t.glyph)));
  for (const w of WORDS) {
    assert.ok(w.py && w.vi && w.exPy && w.exVi && w.ex.includes(w.zh) && inList(han(w.ex), w.level), w.zh);
    if (image(w)) assert.ok(existsSync(new URL('../public/' + image(w), import.meta.url)), w.pic);
    if (w.pic[0] === '@') assert.ok(SCENES.some((s) => s.id === w.pic.slice(1)), w.pic);
  }
  for (const s of [...SCENES, ...TALKS]) {
    for (const [who, , zh] of s.lines) assert.ok(inList(han(zh), s.level) && s.art.includes(`data-who="${who}"`), zh);
    for (const m of s.art.matchAll(/href="(emo[^"]+)"/g)) assert.ok(existsSync(new URL('../public/' + m[1], import.meta.url)), m[1]);
  }
});
test('questions: four options with one right answer, for every word and kind', () => {
  for (const w of WORDS) for (const kind of ['mean', 'hear', 'zh', 'gap', ...(image(w) ? ['pick'] : [])]) {
    const { opts } = ask(w, kind), wrong = opts.filter((o) => o !== w);
    assert.equal(opts.length, 4, w.zh); assert.equal(wrong.length, 3, w.zh); assert.ok(!clashes(w, wrong), w.zh);
    assert.equal(new Set(opts.map((o) => o.vi)).size, 4, w.zh);
    if (kind === 'pick') assert.equal(new Set(opts.map(image)).size, 4, w.zh);
  }
});
test('spaced repetition: gaps grow, a miss brings the word back, one grade a day', () => {
  let p = gradeWord(empty(), '猫', true, at(1)), card = p.words['猫'];
  assert.equal(gradeWord(p, '猫', false, new Date(2027, 0, 1, 22)), p);
  let gap = 0;
  for (let i = 0; i < 4; i++) { const d = new Date(card[0]); assert.ok(d - card[5] > gap); gap = d - card[5]; card = (p = gradeWord(p, '猫', true, d)).words['猫']; }
  const miss = gradeWord(p, '猫', false, new Date(card[0])).words['猫'];
  assert.ok(miss[0] - miss[5] < gap && miss[4] === 1 && miss[6] === +at(1));
});
test('daily plan: no backlog, every word learned', () => {
  const p = empty(); let most = 0;
  for (let d = 1; d <= WORDS.length / 12 + 14; d++) {
    for (let lap = 0; lap < 25; lap++) { const { old, add } = dailyPlan(p, at(d)); if (!old.length && !add.length) break; assert.ok(old.length <= 14 && add.length <= 6); for (const [i, w] of [...old, ...add].entries()) p.words[w.key] = mark(p.words[w.key], i % 8 !== 7, at(d)); }
    most = Math.max(most, due(p, at(d)).length);
  }
  assert.equal(known(p).length, WORDS.length); assert.equal(most, 0);
});
test('round: a new word is shown before it is asked, games mix old and new', () => {
  const add = WORDS.slice(0, 6), old = WORDS.slice(20, 34), list = round(empty(), old, add, true);
  assert.equal(list.length, 26);
  for (const w of add) assert.ok(list.findIndex((q) => q.w === w && q.kind === 'card') < list.findIndex((q) => q.w === w && q.kind !== 'card'));
  let p = empty(); for (const w of old) p = gradeWord(p, w.key, true, at(1));
  const mix = gameWords(p, 10); assert.equal(new Set(mix).size, 10); assert.equal(mix.filter((w) => p.words[w.key]).length, 7);
  assert.equal(new Set(gameWords(empty(), 40)).size, 40);
});
test('sync: the newest card and review mark win, in any order', () => {
  const a = { ...empty(), words: { 猫: [9, 1, 1, 1, 0, 5, 1] }, checks: { 猫: [7, 'Đạt', ''] } }, b = { ...empty(), words: { 猫: [8, 1, 1, 2, 1, 6, 1] }, checks: { 猫: [6, 'Sai hình', 'x'] } };
  assert.ok(same(merge(a, b), merge(b, a)) && !same(a, b));
  assert.equal(merge(a, b).words['猫'][5], 6); assert.equal(merge(a, b).checks['猫'][1], 'Đạt');
  assert.deepEqual(merge({ lessons: { x: 1 }, days: {} }, empty()), { ...empty(), lessons: { x: 1 } });
});
test('sync: cards travel as one text, and settle with a device on the old version', () => {
  const card = (t) => [t + 9, 1, 5, 1, 0, t, 1], p = (words) => ({ ...empty(), words });
  const a = p({ 你: card(20), 好: card(5) });
  assert.ok(same(unwrap(wrap(a)), a) && same(unwrap(a), a) && unwrap(undefined) === undefined);
  assert.equal(Object.keys(wrap(a).words).length, 1);
  // [en]: OLD VERSION: MERGES WITHOUT KNOWING THE TEXT. TWO SENDS, THEN QUIET
  // [vn]: BẢN CŨ: GỘP MÀ KHÔNG BIẾT CHUỖI GỘP. GỬI HAI LẦN RỒI YÊN
  let cloud = wrap(a, 100), old = p({ 我: card(7), 你: card(10) });
  for (const next of [p({ ...a.words, 是: card(30) }), null]) {
    old = merge(cloud, old); cloud = old;
    const mine = merge(unwrap(cloud), next ?? a);
    if (next) { assert.ok(!same(mine, unwrap(cloud))); cloud = wrap(mine, 200); continue; }
    assert.ok(same(mine, unwrap(cloud)) && same(merge(cloud, old), cloud));
    assert.deepEqual(mine.words, { 你: card(20), 好: card(5), 我: card(7), 是: card(30) });
  }
});
test('sentence order: tiles rebuild the sentence, time word may move', () => {
  let n = 0;
  for (const w of WORDS) { const t = tiles(w.ex); if (t.length) { n++; assert.equal(t.join(''), han(w.ex), w.ex); } }
  assert.ok(n > 700, String(n));
  assert.ok(sameOrder(['我', '今天', '很', '忙'], ['今天', '我', '很', '忙']) && !sameOrder(['很', '我', '忙'], ['我', '很', '忙']));
});
test('strokes: every character of every word and beginner lesson can be written', () => {
  const have = new Set(['川', ...LEVELS.flatMap((l) => Object.keys(JSON.parse(readFileSync(new URL(`../public/strokes/${l.id}.json`, import.meta.url), 'utf8'))))]);
  for (const w of WORDS) for (const c of w.zh) assert.ok(have.has(c), c);
  for (const l of LESSONS.filter((x) => x.kind === 'write')) for (const i of l.items) assert.ok(have.has(i.zh), i.zh);
});
test('daily plan: new words continue the level learned last', () => {
  const w2 = LEVELS[1].words[0], now = new Date(2027, 0, 1, 9), later = new Date(2027, 0, 2, 9);
  const p = gradeWord(gradeWord(empty(), WORDS[0].key, true, now), w2.key, true, later);
  assert.ok(dailyPlan(p, later).add.every((w) => w.level === 2));
  assert.ok(dailyPlan(empty(), now).add.every((w) => w.level === 1));
});
test('talks: 12 long ones, every line complete, ids unique', () => {
  assert.equal(TALKS.length, 12); assert.equal(new Set([...SCENES, ...TALKS].map((s) => s.id)).size, SCENES.length + 12);
  for (const s of TALKS) { assert.ok(s.lines.length >= 12, s.id); for (const l of s.lines) assert.ok(l.length === 5 && l.every(Boolean), s.id + l[2]); }
});
test('audio: different clips never share a file name', () => {
  const ids = new Map();
  for (const c of allClips()) { const id = clipId(c), text = c.join('|'); assert.match(id, /^[0-9a-z]{6}$/); assert.equal(ids.get(id) ?? text, text); ids.set(id, text); }
});
test('audio: one long track, every step starts where the sound before it ends', async () => {
  assert.equal(silence(1.2).length, 50 * 144);
  const steps = [{ url: 'a', gap: 1.2, item: 1 }, { url: 'b', gap: 0.6, item: 2 }, { url: 'a', gap: 0, item: 1 }];
  const { blob, marks, length } = await join(steps, async (u) => silence(u === 'a' ? 2.4 : 4.8));
  assert.deepEqual(marks.map((m) => Math.round(m.at * 10) / 10), [0, 3.6, 9]); assert.equal(blob.size, length * 6000);
  const w = WORDS.slice(0, 2); assert.equal(wordSteps(w, { vi: true, ex: true }).length, 8); assert.equal(wordSteps(w, { vi: false, ex: false }).length, 4);
  assert.equal(talkSteps([TALKS[0]], { vi: true }).length, TALKS[0].lines.length * 3);
});

test('speaking: every pinyin splits into one syllable per character', () => {
  const rows = [...WORDS.flatMap((w) => [[w.zh, w.py], [w.ex, w.exPy]]), ...[...SCENES, ...TALKS].flatMap((s) => s.lines.map((l) => [l[2], l[3]]))];
  for (const [zh, py] of rows) assert.equal(syllables(zh, py)?.length, chars(zh).length, zh);
  assert.deepEqual(syllables('可能', 'kěnéng'), ['kě', 'néng']); assert.deepEqual(syllables('面条儿', 'miàntiáor'), ['miàn', 'tiáo', 'r']);
});
test('speaking: same sound passes, other tone is marked, digits are read, silence scores zero', () => {
  const s = (zh, py, ...t) => grade(zh, py, t).list.map((x) => x.state).join('');
  assert.equal(s('她是老师。', 'Tā shì lǎoshī.', '他是老师'), '2222');
  assert.equal(s('我想买这个。', 'Wǒ xiǎng mǎi zhège.', '我想卖这个'), '22122');
  assert.equal(s('五十八块钱。', 'Wǔshíbā kuài qián.', '58块钱'), '22222');
  assert.equal(s('我喝茶。', 'Wǒ hē chá.', '你好', '我喝茶'), '222'); assert.equal(s('我喝茶。', 'Wǒ hē chá.', ''), '000');
  assert.equal(grade('我喝茶。', 'Wǒ hē chá.', ['我喝']).ok, false);
  assert.deepEqual(['10', '20', '110', '1005', '2000', '2025年', '2:30', '3.5', '50%'].map(numbers), ['十', '二十', '一百一十', '一千零五', '二千', '二零二五年', '二点半', '三点五', '百分之五十']);
});
test('audio: voices are mixed, an example follows its word, every sound the app can ask for is in the list', () => {
  const ids = new Set(allClips().map(clipId)), voices = (f) => WORDS.filter((w) => 'mw'.includes(f(w)[0])).length / WORDS.length;
  for (const f of [wordClip, meanClip]) assert.ok(voices(f) > 0.45 && voices(f) < 0.55);
  for (const w of WORDS) assert.equal(exClip(w)[0], wordClip(w)[0]);
  for (const w of [...WORDS.flatMap((w) => [wordClip(w), meanClip(w), exClip(w)]), ...LESSONS.flatMap((l) => l.items.map(wordClip)), ...TONE_POOL.map(wordClip)]) assert.ok(ids.has(clipId(w)));
  for (const s of [...SCENES, ...TALKS]) {
    for (const l of s.lines) { assert.ok(ids.has(clipId(lineClip(s, l))) && ids.has(clipId(lineVi(s, l)))); assert.equal(lineVi(s, l)[0], lineClip(s, l)[0] === 'm' ? 'w' : 'v'); }
    assert.equal(new Set(s.lines.map((l) => lineClip(s, l)[0])).size, 2, s.id);
  }
});
test('admin: free play takes the chosen words first, every lesson fills every game', () => {
  for (const s of SCOPES) {
    const p = learned(s.words, at(1)), g = gameWords(p, 60), set = new Set(s.words);
    assert.ok(g.length === 60 && g.slice(0, s.words.length).every((w) => set.has(w)), s.name);
    assert.equal(due(p, at(1)).length, s.words.length, s.name);
    assert.ok(g.filter((w) => { const n = tiles(w.ex).length; return n > 2 && n < 9; }).length >= 8, s.name);
    assert.ok(gameWords(p, 40).reduce((o, w) => (clashes(w, o) ? o : [...o, w]), []).length >= 6, s.name);
  }
});
test('admin: a correction shows what changed, and leaves the list once it is in the app', () => {
  const w = WORDS[0], fix = pack({ ...w, vi: ' nghĩa | mới ' });
  assert.equal(unpack(fix).vi, 'nghĩa mới'); assert.equal(changes(w, fix).length, 1); assert.equal(changes(w, '').length, 0);
  for (const x of WORDS) assert.equal(changes(x, pack(x)).length, 0, x.key);
  const list = todo({ [w.key]: [1, 'Sai nghĩa', '', fix], [WORDS[1].key]: [2, 'Đạt', ''], '@ghep-cap': [3, '4/5 sao', 'vui'], [WORDS[2].key]: [4, 'Sai nghĩa', '', pack(WORDS[2])] }, 'A');
  assert.deepEqual(list.map((x) => x.key), ['@ghep-cap', w.key]); assert.equal(list[0].name, 'Ghép cặp nhanh');
  assert.equal(screenKey('#canh/quan'), '@canh/quan'); assert.equal(screenKey(''), '@hom-nay'); assert.equal(screenName('@canh/quan'), 'Hội thoại: Ở quán ăn');
});
