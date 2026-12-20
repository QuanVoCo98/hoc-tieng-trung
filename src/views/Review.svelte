<script>
  import { app, now, simulate } from '../lib/store.svelte.js';
  import { LEVELS, WORDS } from '../lib/words.js';
  import { IDS } from '../lib/intro.js';
  import { dayKey, empty } from '../lib/progress.js';
  import { due, fresh, grade, known } from '../lib/srs.js';

  // #region MARKS
  const bad = (w) => { const c = app.p.checks[w.key]; return !!c && c[1] !== 'Đạt' && !!(c[1] || c[2]); };
  const left = $derived(WORDS.filter((w) => !app.p.checks[w.key]?.[1] && !bad(w)));
  const wrong = $derived(WORDS.filter(bad));
  let msg = $state('');
  const copy = async () => {
    const text = wrong.map((w) => `${LEVELS[w.level - 1].name}: ${w.zh} (${w.py}, ${w.vi}): ${[app.p.checks[w.key][1], app.p.checks[w.key][2]].filter(Boolean).join('. ')}`).join('\n');
    try { await navigator.clipboard.writeText(text); msg = 'Đã chép. Dán vào khung chat để gửi.'; } catch { msg = text; }
  };
  // #endregion

  // #region VIEW AS
  // [en]: SAMPLE LEARNERS BUILT WITH THE REAL SCHEDULER
  // [vn]: NGƯỜI HỌC MẪU, TẠO BẰNG CHÍNH BỘ LỊCH ÔN THẬT
  const sample = (days, perDay) => {
    const p = empty(), end = now();
    for (const id of IDS) p.lessons[id] = 90;
    for (let d = days; d > 0; d--) {
      const day = new Date(end.getFullYear(), end.getMonth(), end.getDate() - d, 20);
      const list = [...due(p, day), ...fresh(p).slice(0, perDay)];
      list.forEach((w, i) => { p.words[w.key] = grade(p.words[w.key], i % 8 !== 7, day); });
      p.days[dayKey(day)] = list.length;
    }
    return p;
  };
  const VIEWS = [['Người mới', () => empty()], ['Học được 2 tuần', () => sample(14, 10)], ['Xong HSK 1', () => sample(30, 10)], ['Xong HSK 3', () => sample(100, 10)]];
  const look = (name, make) => simulate(name, name && { ...make(), checks: $state.snapshot(app.p.checks) });
  // #endregion
</script>

<div class="in stackv">
  <a class="back" href="#hoc">‹ Kho bài học</a>
  <h1>Bảng duyệt từ</h1>
  {#if app.reviewer}
    <div class="bar"><i style="width:{(100 * (WORDS.length - left.length)) / WORDS.length}%"></i></div>
    <div class="row"><p>Đã duyệt {WORDS.length - left.length}/{WORDS.length} từ, {wrong.length} từ cần sửa.</p>{#if left.length}<a class="cta" href="#tu/{WORDS.indexOf(left[0])}">Duyệt từ kế tiếp</a>{/if}</div>
    <p class="m">{#each LEVELS as l, n}{n ? ', ' : ''}{l.name}: {l.words.filter((w) => !left.includes(w)).length}/{l.words.length}{/each}.</p>
    {#if wrong.length}
      <div class="row"><h2>Từ cần sửa</h2><button class="btn" onclick={copy}>Chép danh sách</button></div>
      {#if msg}<p role="status" style="white-space:pre-wrap">{msg}</p>{/if}
      <div class="words">{#each wrong as w}<a href="#tu/{WORDS.indexOf(w)}"><span class="zh">{w.zh}</span><span><b>{app.p.checks[w.key][1] || 'Có ghi chú'}</b><br>{app.p.checks[w.key][2] || w.vi}</span></a>{/each}</div>
    {/if}
    <h2>Xem như người học khác</h2>
    <p class="m">Chỉ để xem thử. Kết quả học khi đang xem thử không được lưu.</p>
    <div class="marks">{#each VIEWS as [name, make]}<button aria-pressed={app.sim === name} onclick={() => look(name, make)}>{name}</button>{/each}<button aria-pressed={!app.sim} onclick={() => look('')}>Tiến độ thật</button></div>
    {#if app.sim}
      <h2>Tua ngày</h2>
      <p>Đang ở ngày {now().toLocaleDateString('vi-VN')}. Có {due(app.p, now()).length} từ đến hạn, đã học {known(app.p).length} từ.</p>
      <div class="marks"><button onclick={() => app.skip++}>Thêm 1 ngày</button><button onclick={() => { app.skip += 7; }}>Thêm 7 ngày</button><button onclick={() => { app.skip = 0; }}>Về hôm nay</button></div>
    {/if}
  {:else}
    <p>Phần này chỉ dành cho tài khoản kiểm duyệt.</p>
  {/if}
</div>
