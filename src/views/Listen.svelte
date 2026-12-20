<script>
  import { say } from '../lib/say.js';
  import { LESSONS } from '../lib/intro.js';
  import Head from '../parts/Head.svelte';
  const list = LESSONS.filter((l) => l.kind === 'read').flatMap((l) => l.items);
</script>

<Head title="Nghe và nói" text="Hội thoại và luyện nói sẽ có sau khi xong bộ từ HSK." />
<div class="in stackv">
  <h2>Nghe các từ trong phần Nhập môn</h2>
  <div class="items">
    {#each list as it}<button class="item" onclick={() => say(it.zh)}><span class="zh">{it.show}</span><span><b>{it.py}</b><br>{it.vi}</span></button>{/each}
  </div>
</div>
