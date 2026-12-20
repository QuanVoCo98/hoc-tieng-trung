<script>
  import { onDestroy } from 'svelte';
  import { finish } from '../lib/store.svelte.js';
  import { IDS } from '../lib/intro.js';
  import { PASS } from '../lib/progress.js';
  import { lessonQuiz, toneQuiz } from '../lib/quiz.js';
  import { hasVoice, say } from '../lib/say.js';
  import Curve from '../parts/Curve.svelte';
  import Plate from '../parts/Plate.svelte';
  import Writer from '../parts/Writer.svelte';

  let { lesson = null } = $props();
  const make = () => (lesson ? lessonQuiz(lesson) : toneQuiz());
  let list = $state.raw(make()), i = $state(0), hit = $state(0), pick = $state(null), timer;
  const q = $derived(list[i]);
  const score = $derived(Math.round((100 * hit) / list.length));
  const nextId = $derived(lesson ? IDS[IDS.indexOf(lesson.id) + 1] : null);
  // [en]: BROWSERS LOAD THE VOICE LIST LATE
  // [vn]: TRÌNH DUYỆT NẠP DANH SÁCH GIỌNG ĐỌC TRỄ
  let voice = $state(hasVoice());
  $effect(() => {
    const load = () => { voice = hasVoice(); };
    globalThis.speechSynthesis?.addEventListener('voiceschanged', load);
    return () => globalThis.speechSynthesis?.removeEventListener('voiceschanged', load);
  });
  const ASK = { tone: 'Chữ này mang thanh mấy?', sound: 'Bạn nghe thấy âm nào?', read: 'Cách đọc nào đúng?', mean: 'Nghĩa là gì?', write: 'Viết chữ này' };
  const audio = $derived(q && (q.kind === 'tone' || q.kind === 'sound'));

  // [en]: IN LISTENING QUESTIONS THE WORD IS SPOKEN FIRST AND SHOWN AFTER THE ANSWER
  // [vn]: CÂU NGHE: ĐỌC TRƯỚC, TRẢ LỜI XONG MỚI HIỆN CHỮ
  $effect(() => { if (audio) say(q.it.zh); });
  const next = () => { clearTimeout(timer); pick = null; i++; if (i === list.length) finish(lesson?.id, score, list.length); };
  const answer = (ok, value) => {
    if (pick !== null) return;
    pick = value;
    if (ok) hit++;
    if (!audio) say(q.it.zh);
    if (ok) timer = setTimeout(next, 1300);
  };
  const again = () => { list = make(); i = 0; hit = 0; pick = null; };
  onDestroy(() => clearTimeout(timer));
</script>

<div class="in narrow stackv">
  {#if q}
    <div class="row"><a class="back" href={lesson ? `#bai/${lesson.id}` : '#choi'}>‹ Thoát</a><b>Câu {i + 1}/{list.length}</b></div>
    <div class="bar"><i style="width:{(100 * i) / list.length}%"></i></div>
    <h1>{ASK[q.kind]}</h1>
    {#if q.kind === 'write'}
      <p>{q.it.py}, {q.it.vi}. {q.it.note}.</p>
      {#key q}<Writer zh={q.it.zh} ondone={(miss) => answer(miss <= 2, 'x')} />{/key}
    {:else}
      <div class="huge zh">{audio && voice && pick === null ? '?' : q.it.show}</div>
      {#if audio}<button class="btn" onclick={() => say(q.it.zh)}>{voice ? 'Nghe lại' : 'Máy chưa có giọng đọc tiếng Trung'}</button>{/if}
      <div class={q.kind === 'tone' ? 'tones' : 'opts'}>
        {#each q.opts as o}
          <button class={[q.kind === 'tone' && `t${o}`, pick !== null && o === q.right && 'good', pick === o && o !== q.right && 'wrong']} onclick={() => answer(o === q.right, o)}>
            {#if q.kind === 'tone'}<Curve n={Number(o)} />{/if}{o}
          </button>
        {/each}
      </div>
    {/if}
    <p class="msg" role="status">{#if pick !== null}{q.it.show}: {q.it.py}, {q.it.vi}{/if}</p>
    {#if pick !== null}<button class="cta" onclick={next}>Tiếp tục</button>{/if}
  {:else}
    <div style="width:210px;justify-self:center;padding-top:32px"><Plate t={score >= PASS ? '好' : '再'} /></div>
    <h1 style="text-align:center">Đúng {hit}/{list.length} câu</h1>
    {#if lesson}<p style="text-align:center">{score >= PASS ? 'Bạn đã qua bài này.' : 'Cần đúng 80% để qua bài. Hãy xem lại rồi thử thêm lần nữa.'}</p>{/if}
    {#if lesson && score >= PASS && nextId}<a class="cta" href="#bai/{nextId}">Bài tiếp theo</a>{/if}
    <button class="btn" onclick={again}>Làm lại</button>
    <a class="btn" href={lesson ? '#nhap-mon' : '#choi'}>{lesson ? 'Về danh sách bài' : 'Về mục Chơi'}</a>
  {/if}
</div>
