<script>
  // [en]: SHOW HOW A CHARACTER IS WRITTEN, OR LET THE PERSON WRITE IT
  // [vn]: CHIẾU CÁCH VIẾT MỘT CHỮ, HOẶC CHO NGƯỜI HỌC TỰ VIẾT
  import HanziWriter from 'hanzi-writer';
  import { strokeOf } from '../lib/strokes.js';
  let { zh, ondone = null, outline = true } = $props();
  let box, lost = $state(false);
  $effect(() => {
    const w = HanziWriter.create(box, zh, {
      width: 276, height: 276, padding: 18, strokeColor: '#1746a2', outlineColor: '#d5ddf1', drawingColor: '#d9362b', drawingWidth: 18,
      showCharacter: false, showOutline: outline, charDataLoader: strokeOf, onLoadCharDataError: () => { lost = true; }
    });
    if (ondone) w.quiz({ onComplete: (r) => ondone(r.totalMistakes) });
    else { box.scrollIntoView({ block: 'center' }); w.animateCharacter(); }
    return () => { w.cancelQuiz(); box?.replaceChildren(); };
  });
</script>

<div class="write" bind:this={box} role="img" aria-label="Ô viết chữ {zh}"></div>
{#if lost}<p class="err" role="status">Chưa tải được nét chữ. Hãy kiểm tra mạng rồi mở lại.</p>{/if}
