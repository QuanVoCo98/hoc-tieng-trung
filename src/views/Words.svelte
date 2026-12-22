<script>
  import { app } from '../lib/store.svelte.js';
  import { known } from '../lib/srs.js';
  import Head from '../parts/Head.svelte';
  let { level } = $props();
  const COLORS = ['#1746a2', '#1f6591', '#0b6e58', '#a84d14', '#b8352b', '#3c4a78'];
</script>

<Head title={level.name} text="Đã học {known(app.p, level.words).length}/{level.words.length} từ, chia thành {level.topics.length} bài." />
<div class="in stackv">
  <div class="row"><a class="back" href="#hoc">‹ Kho bài học</a><a class="cta" href="#hoc-tu/{level.id}">Học từ hôm nay</a></div>
  {#if app.reviewer}<div class="banner row"><span><b>Tài khoản admin.</b> Mở từng từ để đánh dấu hoặc sửa.</span><a class="btn" href="#duyet">Bảng admin</a></div>{/if}
  <div class="items">
    {#each level.topics as t, i}
      {@const n = known(app.p, t.words).length}
      <a class="les" href="#chu-de/{t.id}"><span class="ico zh" style="--c:{COLORS[i % 6]}" aria-hidden="true">{t.glyph}</span><span><h3>{t.title}</h3><small>Bài {t.no}</small></span><b>{n}/{t.words.length}</b></a>
    {/each}
  </div>
</div>
