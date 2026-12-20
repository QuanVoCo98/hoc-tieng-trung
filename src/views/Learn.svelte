<script>
  import { app } from '../lib/store.svelte.js';
  import { IDS } from '../lib/intro.js';
  import { passed } from '../lib/progress.js';
  import Head from '../parts/Head.svelte';

  const done = $derived(IDS.filter((id) => passed(app.p, id)).length);
  const SOON = [
    ['人', 'HSK 1', '300 từ', '#1746a2'], ['家', 'HSK 2', '200 từ mới', '#1f6591'], ['国', 'HSK 3', '500 từ mới', '#3c4a78'],
    ['电', 'Điện – Tự động hoá', 'Linh kiện, PLC, servo, biến tần, an toàn', '#a84d14'], ['账', 'Kế toán', 'Chứng từ, tài khoản, thuế, báo cáo', '#0b6e58']
  ];
</script>

<Head title="Kho bài học" text="Bắt đầu từ Nhập môn để đọc đúng pinyin và hiểu cách viết chữ." />
<div class="in">
  <div class="decks">
    <a class="deck" style="--c:#b8352b" href="#nhap-mon">
      <span class="zh" aria-hidden="true">拼</span><span><h3>Nhập môn</h3><small>Pinyin, thanh điệu, nét chữ, bộ thủ</small></span>
      <span><div class="bar"><i style="width:{(100 * done) / IDS.length}%"></i></div><small>{done}/{IDS.length} bài</small></span>
    </a>
    {#each SOON as [zh, name, text, c]}
      <div class="deck soon" style="--c:{c}"><span class="zh" aria-hidden="true">{zh}</span><span><h3>{name}</h3><small>{text}</small></span><span><small>Đang soạn</small></span></div>
    {/each}
  </div>
</div>
