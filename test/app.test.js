import test from 'node:test';
import assert from 'node:assert/strict';
import { GROUPS, IDS, LESSONS } from '../src/lib/intro.js';
import { lessonQuiz, toneOf, toneQuiz, TONE_POOL } from '../src/lib/quiz.js';
import { empty, isOpen, merge, passed, record, same, streak } from '../src/lib/progress.js';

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
  assert.deepEqual(merge(a, b), { lessons: { x: 90, y: 100 }, days: { '2026-12-20': 10, '2026-12-21': 8 } });
  assert.ok(same(merge(merge(a, b), b), merge(a, b)));
  assert.ok(same(merge(undefined, a), a) && !same(a, undefined));
});
test('streak: counts back from today, or yesterday if today is empty', () => {
  const now = new Date(2027, 0, 1, 9);
  assert.equal(streak({ '2026-12-31': 3, '2026-12-30': 1 }, now), 2);
  assert.equal(streak({ '2027-01-01': 1, '2026-12-31': 3 }, now), 2);
  assert.equal(streak({ '2026-12-30': 1 }, now), 0);
});
