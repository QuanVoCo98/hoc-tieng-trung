<script>
  // [en]: SHOW HOW A CHARACTER IS WRITTEN, OR LET THE PERSON WRITE IT
  // [vn]: CHIẾU CÁCH VIẾT MỘT CHỮ, HOẶC CHO NGƯỜI HỌC TỰ VIẾT
  import HanziWriter from 'hanzi-writer';
  import { STROKES } from '../lib/strokes.js';
  let { zh, ondone = null } = $props();
  let box;
  $effect(() => {
    const w = HanziWriter.create(box, zh, {
      width: 276, height: 276, padding: 18, strokeColor: '#1746a2', outlineColor: '#d5ddf1', drawingColor: '#d9362b', drawingWidth: 18,
      showCharacter: false, charDataLoader: (c) => STROKES[c]
    });
    if (ondone) w.quiz({ onComplete: (r) => ondone(r.totalMistakes) });
    else w.animateCharacter();
    return () => { w.cancelQuiz(); box?.replaceChildren(); };
  });
</script>

<div class="write" bind:this={box} role="img" aria-label="Ô viết chữ {zh}"></div>
