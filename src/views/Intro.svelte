<script>
  import { app } from '../lib/store.svelte.js';
  import { GROUPS, IDS } from '../lib/intro.js';
  import { isOpen, passed } from '../lib/progress.js';
  import Head from '../parts/Head.svelte';

  const COLORS = ['#b8352b', '#1746a2', '#1f6591', '#a84d14', '#3c4a78', '#0b6e58'];
</script>

<Head title="Nhập môn" text="{IDS.length} bài. Đạt 80% bài kiểm tra thì bài sau mở ra." />
<div class="in stackv">
  <a class="back" href="#hoc">‹ Kho bài học</a>
  {#if app.reviewer}<p class="banner"><b>Tài khoản admin.</b> Tất cả bài học đã mở.</p>{/if}
  {#each GROUPS as [name, list], g}
    <section>
      <h2>{name}</h2>
      {#each list as l}
        {@const open = isOpen(app.p, IDS, IDS.indexOf(l.id), app.reviewer)}
        <a class="les" class:lock={!open} href="#bai/{l.id}">
          <span class="ico zh" style="--c:{COLORS[g]}" aria-hidden="true">{l.glyph}</span>
          <span><h3>{l.title}</h3><small>{open ? `${l.items.length} mục` : 'Chưa mở, có thể thi vượt'}</small></span>
          <b>{passed(app.p, l.id) ? `${app.p.lessons[l.id]}%` : ''}</b>
        </a>
      {/each}
    </section>
  {/each}
</div>
