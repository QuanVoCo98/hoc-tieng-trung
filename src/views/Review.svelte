<script>
  import { app, now, simulate } from '../lib/store.svelte.js';
  import { LEVELS, SHOWN, WORDS } from '../lib/words.js';
  import { IDS } from '../lib/intro.js';
  import { dayKey, empty } from '../lib/progress.js';
  import { due, fresh, grade, known } from '../lib/srs.js';
  import { todo } from '../lib/admin.js';
  import Scope from '../parts/Scope.svelte';

  // #region MARKS
  const left = $derived(WORDS.filter((w) => !app.p.checks[w.key]?.slice(1).some(Boolean)));
  const list = $derived([...todo(app.p.checks, 'Tôi'), ...app.notes.flatMap((n) => todo(n.checks, n.name))]);
  let msg = $state('');
  const copy = async () => {
    const text = list.map((x) => `${x.w ? LEVELS[x.w.level - 1].name : 'Màn hình'}: ${x.name}: ${x.text}`).join('\n');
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
  <h1>Bảng admin</h1>
  {#if app.reviewer}
    <div class="bar"><i style="width:{(100 * (WORDS.length - left.length)) / WORDS.length}%"></i></div>
    <div class="row"><p>Đã duyệt {WORDS.length - left.length}/{WORDS.length} từ, {list.length} góp ý chờ xử lý.</p>{#if left.length}<a class="cta" href="#tu/{WORDS.indexOf(left[0])}">Duyệt từ kế tiếp</a>{/if}</div>
    <p class="m">{#each SHOWN as l, n}{n ? ', ' : ''}{l.name}: {l.words.filter((w) => !left.includes(w)).length}/{l.words.length}{/each}.</p>
    {#if !app.shared}<p class="err">Chưa gửi được góp ý cho admin khác. Góp ý vẫn lưu trong tài khoản của bạn.</p>{/if}
    {#if list.length}
      <div class="row"><h2>Góp ý chờ xử lý</h2><button class="btn" onclick={copy}>Chép danh sách</button></div>
      {#if msg}<p role="status" style="white-space:pre-wrap">{msg}</p>{/if}
      <div class="words">{#each list as x}<a href={x.w ? `#tu/${WORDS.indexOf(x.w)}` : `#${x.key.slice(1)}`}><span class="zh">{x.w?.zh ?? '★'}</span><span><b>{x.name}</b><br>{x.text}<br><small>{x.who}, {new Date(x.time).toLocaleDateString('vi-VN')}</small></span></a>{/each}</div>
    {/if}
    <h2>Chơi không giới hạn</h2>
    <p class="m">Chọn cấp hoặc bài bất kỳ, rồi vào Chơi hoặc Nghe nói. Kết quả không được lưu.</p>
    <Scope />
    <h2>Xem như người học khác</h2>
    <p class="m">Chỉ để xem thử. Kết quả học khi đang xem thử không được lưu.</p>
    <div class="marks">{#each VIEWS as [name, make]}<button aria-pressed={app.sim === name} onclick={() => look(name, make)}>{name}</button>{/each}<button aria-pressed={!app.sim} onclick={() => look('')}>Tiến độ thật</button></div>
    {#if app.sim}
      <h2>Tua ngày</h2>
      <p>Đang ở ngày {now().toLocaleDateString('vi-VN')}. Có {due(app.p, now()).length} từ đến hạn, đã học {known(app.p).length} từ.</p>
      <div class="marks"><button onclick={() => app.skip++}>Thêm 1 ngày</button><button onclick={() => { app.skip += 7; }}>Thêm 7 ngày</button><button onclick={() => { app.skip = 0; }}>Về hôm nay</button></div>
    {/if}
  {:else}
    <p>Phần này chỉ dành cho tài khoản admin.</p>{#if !app.user}<a class="cta" href="#toi">Đăng nhập</a>{/if}
  {/if}
</div>
