<script>
  import { app } from '../lib/store.svelte.js';
  import { SHOWN } from '../lib/words.js';
  import { IDS } from '../lib/intro.js';
  import { passed } from '../lib/progress.js';
  import { known } from '../lib/srs.js';
  import Head from '../parts/Head.svelte';

  const done = $derived(IDS.filter((id) => passed(app.p, id)).length);
  const DECKS = [['人', '#1746a2', 'Chào hỏi, gia đình, ăn uống, mua sắm'], ['家', '#1f6591', 'Đi đường, thể thao, du lịch, việc hằng ngày'], ['国', '#3c4a78', 'Công việc, cảm xúc, thiên nhiên, cách nối câu'],
    ['电', '#a84d14', 'Linh kiện, PLC, servo, biến tần, an toàn'], ['账', '#0b6e58', 'Chứng từ, tài khoản, thuế, báo cáo'],
    ['职', '#7a3b69', 'Trường lớp, công ty, đời sống, liên từ nối câu'], ['社', '#2f6f8f', 'Xã hội, kinh tế, truyền thông, lập luận'], ['文', '#7a4b2a', 'Văn hoá, thiên nhiên, công nghệ, xã hội'], ['博', '#3d3a7c', 'Từ cao cấp, văn viết, thành ngữ, báo chí']];
</script>

<Head title="Kho bài học" text="Bắt đầu từ Nhập môn để đọc đúng pinyin và hiểu cách viết chữ." />
<div class="in">
  <div class="decks">
    <a class="deck" style="--c:#b8352b" href="#nhap-mon">
      <span class="zh" aria-hidden="true">拼</span><span><h3>Nhập môn</h3><small>Pinyin, thanh điệu, nét chữ, bộ thủ</small></span>
      <span><div class="bar"><i style="width:{(100 * done) / IDS.length}%"></i></div><small>{done}/{IDS.length} bài</small></span>
    </a>
    {#each SHOWN as l}
      {@const n = known(app.p, l.words).length}
      <a class="deck" style="--c:{DECKS[l.id - 1][1]}" href="#{l.page}">
        <span class="zh" aria-hidden="true">{DECKS[l.id - 1][0]}</span><span><h3>{l.name}</h3><small>{DECKS[l.id - 1][2]}</small></span>
        <span><div class="bar"><i style="width:{(100 * n) / l.words.length}%"></i></div><small>{n}/{l.words.length} từ</small></span>
      </a>
    {/each}
  </div>
</div>
