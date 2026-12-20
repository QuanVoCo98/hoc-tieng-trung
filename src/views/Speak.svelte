<script>
  import { onDestroy } from 'svelte';
  import { app, finish } from '../lib/store.svelte.js';
  import { exClip, lineClip, wordClip } from '../lib/clips.js';
  import { canListen, listen, record } from '../lib/mic.js';
  import { shuffle } from '../lib/quiz.js';
  import { hush, say } from '../lib/say.js';
  import { grade, syllables } from '../lib/speak.js';
  import { known } from '../lib/srs.js';
  import Scene from '../parts/Scene.svelte';

  // [en]: topic = THE WORDS OF A LESSON, scene = PLAY ONE ROLE, NOTHING = TEN LEARNED WORDS
  // [vn]: topic = CÁC TỪ CỦA MỘT BÀI, scene = ĐÓNG MỘT VAI, KHÔNG CÓ GÌ = MƯỜI TỪ ĐÃ HỌC
  let { topic = null, scene = null } = $props();
  const words = scene ? [] : topic ? topic.words : shuffle(known($state.snapshot(app.p))).slice(0, 10);
  const people = scene ? [...new Map(scene.lines.map((l) => [l[0], l[1]]))] : [];
  const back = topic ? `#chu-de/${topic.id}` : scene ? `#canh/${scene.id}` : '#nghe';

  // #region LIST
  let whole = $state(true), hide = $state(false), role = $state(''), i = $state(0), weak = $state.raw([]), spoken = $state(0);
  const list = $derived(scene
    ? scene.lines.map((l) => ({ who: l[0], name: l[1], zh: l[2], py: l[3], vi: l[4], clip: lineClip(scene, l) }))
    : words.map((w) => (whole ? { zh: w.ex, py: w.exPy, vi: w.exVi, clip: exClip(w) } : { zh: w.zh, py: w.py, vi: w.vi, clip: wordClip(w) })));
  const q = $derived(list[i]);
  const mine = $derived(!scene || q?.who === role);
  // #endregion

  // #region SPEAK
  // [en]: state = idle | ask (WAITING FOR THE MICROPHONE) | on | wait. tape = RECORD AND COMPARE BY EAR
  // [vn]: state = idle | ask (CHỜ MICRO) | on | wait. tape = THU ÂM RỒI TỰ SO BẰNG TAI
  let state = $state('idle'), tape = $state(!canListen()), text = $state(''), res = $state.raw(null), url = $state(''), note = $state('');
  let job = null, stopTape = null, gone = false;
  const voice = globalThis.Audio && new Audio();
  const NOTES = {
    quiet: 'Máy không nghe thấy gì. Hãy nói to hơn, gần micro hơn.',
    denied: 'Trình duyệt chưa cho dùng micro. Hãy cho phép micro trong phần cài đặt của trang, rồi thử lại.',
    dead: 'Máy này không nhận được giọng nói. Đã chuyển sang thu âm, bạn nghe lại và tự so với mẫu.'
  };
  const clear = () => {
    job?.cancel(); job = null;
    stopTape?.().then(URL.revokeObjectURL); stopTape = null;
    voice?.pause(); hush();
    if (url) URL.revokeObjectURL(url);
    state = 'idle'; text = url = note = ''; res = null;
  };
  onDestroy(() => { gone = true; clear(); });
  const hear = async () => {
    const j = job = listen((t) => { text = t; });
    state = 'on';
    const { texts, why } = await j.done;
    if (job !== j) return;
    job = null; state = 'idle'; note = NOTES[why] ?? ''; tape = !canListen();
    if (!why) res = grade(q.zh, q.py, texts);
  };
  const tapeOn = async () => {
    const at = q;
    state = 'ask';
    try {
      const stop = await record();
      // [en]: THE PAGE OR THE SENTENCE CHANGED WHILE THE BROWSER WAS ASKING
      // [vn]: ĐÃ ĐỔI TRANG HOẶC ĐỔI CÂU TRONG LÚC TRÌNH DUYỆT ĐANG HỎI
      if (gone || at !== q || state !== 'ask') return void stop().then(URL.revokeObjectURL);
      stopTape = stop; state = 'on';
    } catch { if (at === q) { state = 'idle'; note = NOTES.denied; } }
  };
  const start = () => { clear(); if (tape) tapeOn(); else hear(); };
  const stop = async () => {
    if (!tape) { state = 'wait'; return job?.stop(); }
    const s = stopTape, at = q; stopTape = null; state = 'idle';
    const u = await s();
    if (gone || at !== q) URL.revokeObjectURL(u); else url = u;
  };
  const replay = () => { hush(); voice.src = url; voice.play().catch(() => {}); };
  const sample = () => { voice?.pause(); say(q.clip); };
  // #endregion

  // #region MOVE
  const enter = () => { if (scene && role && q && !mine) say(q.clip); };
  const begin = (id) => { clear(); role = id; i = spoken = 0; weak = []; enter(); };
  const next = () => {
    if (mine && (res || url)) { spoken++; if (res && !res.ok) weak = [...weak, q]; }
    clear(); i++;
    if (i === list.length) { if (spoken) finish(null, 0, spoken); } else enter();
  };
  // #endregion

  // [en]: THE SENTENCE WITH ITS PUNCTUATION, EACH CHARACTER WITH ITS MARK
  // [vn]: CÂU MẪU GIỮ NGUYÊN DẤU CÂU, MỖI CHỮ KÈM KẾT QUẢ CHẤM
  const marked = $derived.by(() => { let k = 0; return [...(res ? q.zh : '')].map((c) => [c, res.list[k]?.c === c ? res.list[k++].state : 3]); });
  const show = $derived(res ? res.list.filter((x) => x.state < 2) : []);
</script>

<div class="in narrow stackv">
  {#if scene && !role}
    <a class="back" href={back}>‹ {scene.title}</a>
    <h1>Đóng vai</h1>
    <Scene {scene} />
    <p>Chọn vai của bạn. App đọc lời người kia, đến lượt bạn thì bạn nói.</p>
    {#each people as [id, name]}<button class="cta" onclick={() => begin(id)}>{name}</button>{/each}
  {:else if !list.length}
    <a class="back" href={back}>‹ Nghe nói</a>
    <h1>Luyện nói</h1>
    <p>Bạn chưa học từ nào.</p>
    <a class="cta" href="#hoc">Chọn bài để học</a>
  {:else if q}
    <div class="row"><a class="back" href={back}>‹ Thoát</a><b>{i + 1}/{list.length}</b></div>
    <div class="bar"><i style="width:{(100 * i) / list.length}%"></i></div>
    <h1>{!scene ? 'Luyện nói' : mine ? `Lượt bạn: ${q.name}` : q.name}</h1>
    {#if scene}<Scene {scene} talk={q.who} />{/if}
    <div class="now said">
      {#if mine && hide && !res}
        <p class="vi">{q.vi}</p>
      {:else if res}
        <p class="zh">{#each marked as [c, state]}<span class={['wrong', 'near', 'good'][state]}>{c}</span>{/each}</p><p>{q.py}</p><p class="m">{q.vi}</p>
      {:else}
        <p class="zh">{q.zh}</p><p>{q.py}</p><p class="m">{q.vi}</p>
      {/if}
    </div>
    {#if mine}
      <div class="msg" role="status">
        {#if res}
          <p><b>{show.length ? `Đúng ${res.list.length - show.length}/${res.list.length} chữ.` : 'Máy nghe đúng hết.'}</b> Máy nghe: <span class="zh">{res.text}</span></p>
          {#each show.filter((x) => x.state) as x}<p><span class="zh">{x.c}</span> {x.py}: đúng vần, sai thanh, máy nghe ra <span class="zh">{x.heard}</span></p>{/each}
          {#if show.some((x) => !x.state)}<p>Chưa nghe ra: {#each show.filter((x) => !x.state) as x, n}{n ? ', ' : ''}<span class="zh">{x.c}</span> {x.py}{/each}</p>{/if}
        {:else if note}<p>{note}</p>
        {:else if state === 'ask'}<p>Đang chờ bạn cho phép dùng micro…</p>
        {:else if state === 'wait'}<p>Đang chấm…</p>
        {:else if state === 'on'}<p>{tape ? 'Đang thu, nói xong thì bấm Xong.' : text ? `Đang nghe: ${text}` : 'Đang nghe, bạn nói đi…'}</p>
        {:else if url}<p>Nghe mẫu rồi nghe giọng bạn. Chưa giống thì thu lại.</p>
        {:else}<p>{tape ? 'Giọng bạn chỉ nằm trên máy này và mất khi chuyển câu.' : 'Giọng bạn được gửi tới dịch vụ nhận giọng nói của trình duyệt (như Google, Microsoft, Apple) để đổi ra chữ.'}</p>{/if}
      </div>
      <div class="talk">
        <button class="btn" disabled={state !== 'idle' || !app.voice} onclick={sample}>Nghe mẫu</button>
        {#if state === 'on'}<button class="cta" onclick={stop}>Xong</button>
        {:else}<button class={res || url ? 'btn' : 'cta'} disabled={state !== 'idle'} onclick={start}>{res || url ? 'Nói lại' : tape ? 'Thu âm' : 'Nói'}</button>{/if}
      </div>
      {#if url}<button class="btn" onclick={replay}>Nghe giọng mình</button>{/if}
      <button class={res || url ? 'cta' : 'btn'} onclick={next}>{res || url ? 'Tiếp tục' : 'Bỏ qua'}</button>
      <div class="marks">
        {#if !scene}<button aria-pressed={whole} onclick={() => { clear(); whole = !whole; }}>Nói cả câu</button>{/if}
        <button aria-pressed={hide} onclick={() => { hide = !hide; }}>Chỉ hiện nghĩa</button>
        {#if canListen()}<button aria-pressed={tape} onclick={() => { clear(); tape = !tape; }}>Tự thu và so</button>{/if}
      </div>
    {:else}
      <div class="talk"><button class="btn" disabled={!app.voice} onclick={sample}>Nghe lại</button><button class="cta" onclick={next}>Tiếp tục</button></div>
    {/if}
  {:else}
    <h1 class="mid">Đã nói {spoken} câu</h1>
    {#if weak.length}<h2>Nên nói lại</h2>{#each weak as w}<button class="line solo" onclick={() => say(w.clip)}><span><span class="zh">{w.zh}</span><br>{w.py}<br><small>{w.vi}</small></span></button>{/each}{/if}
    {#if scene}{#each people as [id, name]}<button class="btn" onclick={() => begin(id)}>Đóng vai {name}</button>{/each}{:else}<button class="btn" onclick={() => begin('')}>Nói lại từ đầu</button>{/if}
    <a class="cta" href={back}>Xong</a>
  {/if}
</div>
