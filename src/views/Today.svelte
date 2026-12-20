<script>
  import { app, now } from '../lib/store.svelte.js';
  import { LESSONS } from '../lib/intro.js';
  import { dailyPlan, due } from '../lib/srs.js';
  import { dayKey, lastDays, passed, streak } from '../lib/progress.js';
  import Land from '../parts/Land.svelte';
  import Plate from '../parts/Plate.svelte';

  const NAMES = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const COLORS = ['#1746a2', '#b8352b', '#0b6e58'];
  const left = $derived(LESSONS.filter((l) => !passed(app.p, l.id)));
  const next = $derived(left[0]);
  // [en]: BEGINNER LESSONS COME FIRST UNTIL THE FIRST WORD IS LEARNED
  // [vn]: CHƯA HỌC TỪ NÀO THÌ ƯU TIÊN BÀI NHẬP MÔN
  const plan = $derived(dailyPlan(app.p, now()));
  const wait = $derived(due(app.p, now()).length);
  const ready = $derived(plan.old.length + plan.add.length > 0);
  const words = $derived(!next || Object.keys(app.p.words).length > 0);
  const todo = $derived([wait && `ôn ${wait} từ`, plan.add.length && `học ${plan.add.length} từ mới`].filter(Boolean).join(', '));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const week = $derived(lastDays(7, now()).map((d) => ({ name: NAMES[d.getDay()], n: app.p.days[dayKey(d)] ?? 0 })));
  const top = $derived(Math.max(10, ...week.map((d) => d.n)));
  const run = $derived(streak(app.p.days, now()));
</script>

<section class="hero">
  <Land />
  <div class="in">
    <div>
      {#if words}
        <h1>{ready ? 'Bài học hôm nay' : 'Hôm nay đã học đủ'}</h1>
        <p>{ready ? `${cap(todo)}.` : 'Chơi một lượt để nhớ lâu hơn, ngày mai học tiếp.'}</p>
        <a class="cta" href={ready ? '#hoc-tu' : '#choi'}>{ready ? 'Bắt đầu học' : 'Chọn trò chơi'}</a>
      {:else}
        <h1>Bài học hôm nay</h1>
        <p>{next.title}</p>
        <a class="cta" href="#bai/{next.id}">Bắt đầu học</a>
      {/if}
    </div>
    <Plate t={words ? [...((plan.old[0] ?? plan.add[0])?.zh ?? '好')][0] : next.glyph} />
  </div>
</section>
<div class="in two">
  <section class="stackv">
    <h2>Các bài tiếp theo</h2>
    <div class="steps">
      {#if !words}<a href="#hoc-tu"><span class="ico zh" style="--c:#0b6e58" aria-hidden="true">字</span><span><h3>Từ vựng HSK</h3><small>{cap(todo)}</small></span></a>{/if}
      {#each left.slice(words ? 0 : 1, 3) as l, i}
        <a href="#bai/{l.id}"><span class="ico zh" style="--c:{COLORS[i]}" aria-hidden="true">{l.glyph}</span><span><h3>{l.title}</h3><small>{l.items.length} mục</small></span></a>
      {/each}
      <a href="#san-thanh"><span class="ico zh" style="--c:#a84d14" aria-hidden="true">听</span><span><h3>Săn thanh điệu</h3><small>10 câu nghe nhanh</small></span></a>
      <a href="#ghep-cap"><span class="ico zh" style="--c:#3c4a78" aria-hidden="true">对</span><span><h3>Ghép cặp nhanh</h3><small>Nối 6 chữ với nghĩa</small></span></a>
    </div>
  </section>
  <section class="stackv">
    <div class="row"><h2>7 ngày qua</h2><b>{run ? `${run} ngày liên tiếp` : 'Hôm nay chưa học'}</b></div>
    <div class="week">
      {#each week as d, i}<div class:now={i === 6}>{d.n || ''}<i style="height:{(d.n / top) * 92}px"></i><small>{d.name}</small></div>{/each}
    </div>
    <small>Số câu đã làm mỗi ngày. Hôm nay là cột đỏ.</small>
  </section>
</div>
