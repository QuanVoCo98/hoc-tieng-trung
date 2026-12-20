<script>
  import { app } from '../lib/store.svelte.js';
  import { LESSONS } from '../lib/intro.js';
  import { dayKey, lastDays, passed, streak } from '../lib/progress.js';
  import Land from '../parts/Land.svelte';
  import Plate from '../parts/Plate.svelte';

  const NAMES = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const COLORS = ['#1746a2', '#b8352b', '#0b6e58'];
  const left = $derived(LESSONS.filter((l) => !passed(app.p, l.id)));
  const next = $derived(left[0]);
  const week = $derived(lastDays(7).map((d) => ({ name: NAMES[d.getDay()], n: app.p.days[dayKey(d)] ?? 0 })));
  const top = $derived(Math.max(10, ...week.map((d) => d.n)));
  const run = $derived(streak(app.p.days));
</script>

<section class="hero">
  <Land />
  <div class="in">
    <div>
      <h1>{next ? 'Bài học hôm nay' : 'Xong phần Nhập môn'}</h1>
      <p>{next ? next.title : 'Bạn đã qua hết các bài. Hãy ôn lại bằng trò Săn thanh điệu.'}</p>
      <a class="cta" href={next ? `#bai/${next.id}` : '#san-thanh'}>{next ? 'Bắt đầu học' : 'Chơi ngay'}</a>
    </div>
    <Plate t={next?.glyph ?? '好'} />
  </div>
</section>
<div class="in two">
  <section class="stackv">
    <h2>Các bài tiếp theo</h2>
    <div class="steps">
      {#each left.slice(0, 3) as l, i}
        <a href="#bai/{l.id}"><span class="ico zh" style="--c:{COLORS[i]}" aria-hidden="true">{l.glyph}</span><span><h3>{l.title}</h3><small>{l.items.length} mục</small></span></a>
      {/each}
      <a href="#san-thanh"><span class="ico zh" style="--c:#a84d14" aria-hidden="true">听</span><span><h3>Săn thanh điệu</h3><small>10 câu nghe nhanh</small></span></a>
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
