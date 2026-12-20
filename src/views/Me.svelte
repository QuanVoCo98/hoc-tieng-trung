<script>
  import { app, now } from '../lib/store.svelte.js';
  import { forgot, google, signIn, signOut, signUp } from '../lib/cloud.svelte.js';
  import { LEVELS, WORDS } from '../lib/words.js';
  import { GROUPS, IDS } from '../lib/intro.js';
  import { passed, streak } from '../lib/progress.js';
  import { due, known } from '../lib/srs.js';
  import Head from '../parts/Head.svelte';

  const done = $derived(IDS.filter((id) => passed(app.p, id)).length);
  const run = $derived(streak(app.p.days, now()));
  const learned = $derived(known(app.p));
  const firm = $derived(learned.filter((w) => app.p.words[w.key][1] >= 30).length);
  const STATE = { wait: 'Đang đồng bộ', ok: 'Đã đồng bộ', error: 'Chưa đồng bộ được. Tiến độ vẫn lưu trên máy này.' };
  let email = $state(''), pass = $state(''), msg = $state(''), bad = $state(false), busy = $state(false);

  // #region ACCOUNT
  const go = async (job, okText = '') => { busy = true; msg = ''; const err = await job(); busy = false; bad = !!err; msg = err || okText; if (!err) pass = ''; };
  const submit = (e) => { e.preventDefault(); go(() => (e.submitter?.value === 'new' ? signUp : signIn)(email, pass)); };
  const reset = () => { if (!email) { bad = true; msg = 'Hãy nhập email trước.'; return; } go(() => forgot(email), 'Đã gửi email đặt lại mật khẩu.'); };
  // #endregion
</script>

<Head title="{learned.length} từ, {done} bài đã qua" text={run ? `${run} ngày học liên tiếp.` : 'Làm một bài kiểm tra để bắt đầu chuỗi ngày học.'} />
<div class="in two">
  <section class="stackv">
    <h2>Từ vựng</h2>
    {#each LEVELS as l}
      {@const n = known(app.p, l.words).length}
      <div><div class="row"><h3>{l.name}</h3><span>{n}/{l.words.length}</span></div><div class="bar"><i style="width:{(100 * n) / l.words.length}%"></i></div></div>
    {/each}
    <div><div class="row"><h3>Nhớ chắc</h3><span>{firm}/{WORDS.length}</span></div><div class="bar"><i style="width:{(100 * firm) / WORDS.length}%"></i></div></div>
    <p class="m">{due(app.p, now()).length} từ đến hạn ôn hôm nay.</p>
    <h2>Tiến độ Nhập môn</h2>
    {#each GROUPS as [name, list]}
      {@const n = list.filter((l) => passed(app.p, l.id)).length}
      <div><div class="row"><h3>{name}</h3><span>{n}/{list.length}</span></div><div class="bar"><i style="width:{(100 * n) / list.length}%"></i></div></div>
    {/each}
  </section>
  <section class="stackv">
    <h2>Tài khoản</h2>
    {#if app.user}
      <div class="set"><span><h3>{app.user.email}</h3><small>{STATE[app.cloud]}</small></span></div>
      {#if app.reviewer}<p class="banner"><b>Quyền kiểm duyệt.</b> Tất cả bài học đã mở.</p><a class="btn" href="#duyet">Bảng duyệt từ</a>{/if}
      <button class="btn" onclick={() => go(signOut)}>Đăng xuất</button>
    {:else if app.cloud === 'none'}
      <p>Tiến độ đang lưu trên máy này. Đăng nhập sẽ dùng được sau khi nối Firebase.</p>
    {:else if app.cloud === 'wait'}
      <p>Đang kiểm tra tài khoản.</p>
    {:else}
      <p>Đăng nhập để tiến độ giống nhau trên điện thoại và máy tính.</p>
      <button class="cta" disabled={busy} onclick={() => go(google)}>Đăng nhập bằng Google</button>
      <form class="form" onsubmit={submit}>
        <label>Email<input id="email" type="email" autocomplete="email" required bind:value={email}></label>
        <label>Mật khẩu<input id="pass" type="password" autocomplete="current-password" minlength="6" required bind:value={pass}></label>
        <div class="row"><button class="btn" disabled={busy} value="in">Đăng nhập</button><button class="btn" disabled={busy} value="new">Tạo tài khoản</button></div>
      </form>
      <button class="back" style="justify-self:start" onclick={reset}>Quên mật khẩu</button>
    {/if}
    {#if msg}<p class:err={bad} role="status">{msg}</p>{/if}
  </section>
</div>
