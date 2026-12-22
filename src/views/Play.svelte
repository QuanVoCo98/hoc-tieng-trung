<script>
  import Head from '../parts/Head.svelte';
  import Scope from '../parts/Scope.svelte';
  const GAMES = [['ghep-cap', 'Ghép cặp nhanh', 'Nối chữ với nghĩa', '#1746a2', '对'], ['mua-chu', 'Mưa chữ', 'Bắt chữ đúng trước khi rơi', '#1f6591', '雨'], ['dien-tu', 'Điền từ vào câu', 'Dùng từ trong câu', '#0b6e58', '句'], ['xep-cau', 'Xếp câu', 'Xếp từ thành câu đúng', '#a84d14', '排'], ['viet', 'Luyện viết', 'Viết chữ của từ đã học', '#3c4a78', '写']];
</script>

<Head title="Chơi để nhớ" text="Mỗi lượt trộn từ đã học với vài từ mới." />
<div class="in stackv">
  <Scope />
  <div class="games">
    <a class="game" style="--c:#b8352b" href="#san-thanh">
      <svg viewBox="0 0 240 120" aria-hidden="true"><path d="M22 40H62M80 84L112 40M130 44Q146 100 156 78T178 40M194 36L222 86" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" /></svg>
      <div><span><h3>Săn thanh điệu</h3><small>Nghe 10 chữ, chọn đúng thanh</small></span></div>
    </a>
    {#each GAMES as [id, name, text, c, zh]}
      <a class="game" style="--c:{c}" href="#{id}">
        <svg viewBox="0 0 240 120" aria-hidden="true"><text class="zh" x="120" y="84" font-size="68" fill="#fff">{zh}</text></svg>
        <div><span><h3>{name}</h3><small>{text}</small></span></div>
      </a>
    {/each}
  </div>
</div>
