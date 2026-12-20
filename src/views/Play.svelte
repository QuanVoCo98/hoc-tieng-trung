<script>
  import Head from '../parts/Head.svelte';
  const SOON = [['Ghép cặp nhanh', 'Nhận mặt chữ', '#1746a2', '对'], ['Mưa chữ', 'Nghe và phản xạ', '#1f6591', '雨'], ['Điền từ vào câu', 'Dùng trong ngữ cảnh', '#0b6e58', '句'], ['Xếp câu', 'Ngữ pháp', '#a84d14', '排']];
</script>

<Head title="Chơi để nhớ" text="Săn thanh điệu đã sẵn sàng. Các trò còn lại mở cùng bộ từ HSK 1." />
<div class="in">
  <div class="games">
    <a class="game" style="--c:#b8352b" href="#san-thanh">
      <svg viewBox="0 0 240 120" aria-hidden="true"><path d="M22 40H62M80 84L112 40M130 44Q146 100 156 78T178 40M194 36L222 86" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" /></svg>
      <div><span><h3>Săn thanh điệu</h3><small>Nghe 10 chữ, chọn đúng thanh</small></span></div>
    </a>
    {#each SOON as [name, text, c, zh]}
      <div class="game soon" style="--c:{c}">
        <svg viewBox="0 0 240 120" aria-hidden="true"><text class="zh" x="120" y="84" font-size="68" fill="#fff">{zh}</text></svg>
        <div><span><h3>{name}</h3><small>{text}</small></span><em>Sắp có</em></div>
      </div>
    {/each}
  </div>
</div>
