<script>
  import { startCloud } from './lib/cloud.svelte.js';
  import { LESSONS } from './lib/intro.js';
  import Today from './views/Today.svelte';
  import Learn from './views/Learn.svelte';
  import Intro from './views/Intro.svelte';
  import Lesson from './views/Lesson.svelte';
  import Quiz from './views/Quiz.svelte';
  import Play from './views/Play.svelte';
  import Listen from './views/Listen.svelte';
  import Me from './views/Me.svelte';

  // #region ROUTER
  const TABS = [
    ['hom-nay', 'Hôm nay', 'M4 11l8-7 8 7v9H4zM10 20v-6h4v6', Today],
    ['hoc', 'Học', 'M4 5h6a2 2 0 012 2v13a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v13a2 2 0 012-2h6z', Learn],
    ['choi', 'Chơi', 'M7 8h10a5 5 0 010 10c-2 0-2-2-5-2s-3 2-5 2A5 5 0 017 8zM8 11v4M6 13h4M16 13h.1', Play],
    ['nghe', 'Nghe nói', 'M4 14v-2a8 8 0 0116 0v2M4 14h3v6H4zM17 14h3v6h-3z', Listen],
    ['toi', 'Tôi', 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0', Me]
  ];
  const parse = () => {
    const [page, id] = location.hash.slice(1).split('/');
    const lesson = LESSONS.find((l) => l.id === id);
    if (page === 'nhap-mon') return { tab: 'hoc', View: Intro };
    if (page === 'bai' && lesson) return { tab: 'hoc', View: Lesson, lesson };
    if (page === 'kiem-tra' && lesson) return { tab: 'hoc', View: Quiz, lesson };
    if (page === 'san-thanh') return { tab: 'choi', View: Quiz };
    const t = TABS.find((x) => x[0] === page) ?? TABS[0];
    return { tab: t[0], View: t[3] };
  };
  let route = $state.raw(parse());
  const move = () => { globalThis.speechSynthesis?.cancel(); route = parse(); scrollTo(0, 0); };
  // #endregion

  startCloud();
</script>

<svelte:window onhashchange={move} />
<nav aria-label="Mục chính">
  <b class="zh">中文</b>
  {#each TABS as [id, name, icon]}
    <a href="#{id}" aria-current={route.tab === id ? 'page' : undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>{name}</a>
  {/each}
</nav>
<main>
  {#key route}<route.View lesson={route.lesson} />{/key}
</main>
