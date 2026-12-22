<script>
  import { startCloud } from './lib/cloud.svelte.js';
  import { app } from './lib/store.svelte.js';
  import { LEVELS, TOPICS, WORDS } from './lib/words.js';
  import { LESSONS } from './lib/intro.js';
  import { SCENES } from './lib/scenes.js';
  import { TALKS } from './lib/talks.js';
  import { hush } from './lib/say.js';
  import { screenKey } from './lib/admin.js';
  import Feedback from './parts/Feedback.svelte';
  import Today from './views/Today.svelte';
  import Learn from './views/Learn.svelte';
  import Intro from './views/Intro.svelte';
  import Lesson from './views/Lesson.svelte';
  import Quiz from './views/Quiz.svelte';
  import Words from './views/Words.svelte';
  import Topic from './views/Topic.svelte';
  import Word from './views/Word.svelte';
  import Session from './views/Session.svelte';
  import Review from './views/Review.svelte';
  import Match from './views/Match.svelte';
  import Rain from './views/Rain.svelte';
  import Order from './views/Order.svelte';
  import Write from './views/Write.svelte';
  import Talk from './views/Talk.svelte';
  import Hear from './views/Hear.svelte';
  import Speak from './views/Speak.svelte';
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
    const lesson = LESSONS.find((l) => l.id === id), topic = TOPICS.find((t) => t.id === id), scene = [...SCENES, ...TALKS].find((s) => s.id === id);
    if (page === 'nhap-mon') return { tab: 'hoc', View: Intro };
    if (page === 'bai' && lesson) return { tab: 'hoc', View: Lesson, props: { lesson } };
    if (page === 'kiem-tra' && lesson) return { tab: 'hoc', View: Quiz, props: { lesson } };
    if (page === 'san-thanh') return { tab: 'choi', View: Quiz };
    const level = LEVELS.find((l) => page === l.page || (page === 'hoc-tu' && id === String(l.id)));
    if (level && page !== 'hoc-tu') return { tab: 'hoc', View: Words, props: { level } };
    if (page === 'duyet') return { tab: 'hoc', View: Review };
    if (page === 'hoc-tu') return { tab: level ? 'hoc' : 'hom-nay', View: Session, props: { level } };
    if (page === 'chu-de' && topic) return { tab: 'hoc', View: Topic, props: { topic } };
    if (page === 'hoc-bai' && topic) return { tab: 'hoc', View: Session, props: { topic } };
    if (page === 'tu' && WORDS[id]) return { tab: 'hoc', View: Word, props: { index: Number(id) } };
    if (page === 'viet') return { tab: topic ? 'hoc' : 'choi', View: Write, props: { topic } };
    if (page === 'xep-cau') return { tab: 'choi', View: Order };
    if (page === 'ghep-cap') return { tab: 'choi', View: Match };
    if (page === 'mua-chu') return { tab: 'choi', View: Rain };
    if (page === 'dien-tu') return { tab: 'choi', View: Session, props: { game: true } };
    if (page === 'canh' && scene) return { tab: 'nghe', View: Talk, props: { scene } };
    if (page === 'nghe-bai' && topic) return { tab: 'nghe', View: Hear, props: { topic } };
    if (page === 'nghe-cap' && [...SCENES, ...TALKS].some((s) => s.level === Number(id))) return { tab: 'nghe', View: Hear, props: { level: LEVELS[id - 1] } };
    if (page === 'nghe-tu') return { tab: 'nghe', View: Hear, props: { kind: id } };
    if (page === 'noi') return { tab: 'nghe', View: Speak, props: { topic } };
    if (page === 'dong-vai' && scene) return { tab: 'nghe', View: Speak, props: { scene } };
    const t = TABS.find((x) => x[0] === page) ?? TABS[0];
    return { tab: t[0], View: t[3] };
  };
  let route = $state.raw(parse());
  const move = () => { hush(); route = parse(); scrollTo(0, 0); };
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
  {#if app.sim}<p class="simbar">Đang xem thử: {app.sim}. <a href="#duyet">Đổi hoặc thoát</a></p>{/if}
  {#key route}<route.View {...route.props} />{#if app.reviewer && route.View !== Word && route.View !== Review}<Feedback id={screenKey(location.hash)} />{/if}{/key}
</main>
