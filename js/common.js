/* ===== 共通：ステージ情報・ヘッダー・フッター ===== */

// ステージ一覧（並び順・名前・イメージカラー）
const STAGES = [
  { id: 'greenard', name: 'グリナード広場ステージ', color: '#32CD32', bg: '#e8f8e8', textOn: '#fff' },
  { id: 'welcome',  name: 'うぇるかむ広場ステージ', color: '#FFD700', bg: '#fff8d6', textOn: '#3a2c00' },
  { id: 'prego',    name: 'プレゴ前ステージ',       color: '#1E90FF', bg: '#e3f1ff', textOn: '#fff' },
  { id: 'belbu',    name: 'ベルブホール',           color: '#9400D3', bg: '#f3e3fa', textOn: '#fff' }
];
const stageById = id => STAGES.find(s => s.id === id);

// 開催日の一覧（データから自動取得）
function festDays() {
  return [...new Set(FES_DATA.map(d => d.day))];
}
// "9/26(土)" → "9月26日(土)"
function dayLabel(day) {
  const m = day.match(/(\d+)\/(\d+)(.*)/);
  return m ? `${m[1]}月${m[2]}日${m[3]}` : day;
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ----- ヘッダー ----- */
function renderHeader(current) {
  const subs = STAGES.map(s =>
    `<li><a href="performers.html#${s.id}" data-stage="${s.id}"><span class="dot" style="background:${s.color}"></span>${s.name}</a></li>`
  ).join('');
  const item = (key, href, label) =>
    `<li><a href="${href}"${current === key ? ' class="active"' : ''}>${label}</a></li>`;

  const subRow = STAGES.map(s =>
    `<a href="performers.html#${s.id}" data-stage="${s.id}"><span class="dot" style="background:${s.color}"></span>${s.name}</a>`
  ).join('');

  document.getElementById('site-header').innerHTML = `
  <header class="site-header">
    <div class="header-inner">
      <a class="logo" href="index.html"><img src="images/eidon.jpg" alt="永山フェスティバル ロゴ"><span>永山フェスティバル（試験サイト）</span></a>
      <button type="button" class="menu-toggle" aria-label="メニューを開く" aria-expanded="false"><span></span><span></span><span></span></button>
      <nav class="global-nav" aria-label="メニュー">
        <ul>
          ${item('home', 'index.html', 'ホーム')}
          ${item('timetable', 'timetable.html', 'タイムテーブル')}
          <li class="has-sub">
            <button type="button" aria-expanded="false"${current === 'performers' ? ' class="active"' : ''}>出演者紹介</button>
            <ul class="sub-menu">${subs}</ul>
          </li>
          ${item('stage', 'index.html#stage', 'ステージ紹介')}
          ${item('exhibitors', 'index.html#exhibitors', '出展者紹介')}
          ${item('food', 'index.html#food', '模擬店紹介')}
          ${item('access', 'access.html', 'アクセス')}
          ${item('contact', 'contact.html', 'お問い合わせ')}
        </ul>
      </nav>
    </div>
    <div class="sub-row">${subRow}</div>
  </header>`;

  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.global-nav');
  // 出演者紹介のステージ一覧（クリック・タップで開閉）
  const sub = document.querySelector('.has-sub');
  const subBtn = sub.querySelector('button');
  const setSub = open => {
    sub.classList.toggle('open', open);
    header.classList.toggle('sub-open', open);
    subBtn.setAttribute('aria-expanded', open);
  };
  subBtn.addEventListener('click', e => {
    e.stopPropagation();
    setSub(!sub.classList.contains('open'));
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.sub-row')) setSub(false);
  });
  // スマホ：右上のメニューボタンで、メニューを縦に開閉
  const toggle = header.querySelector('.menu-toggle');
  const setMenu = open => {
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  };
  toggle.addEventListener('click', e => {
    e.stopPropagation();
    setMenu(!header.classList.contains('menu-open'));
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.global-nav')) setMenu(false);
  });
  // メニュー内リンクを押したら閉じる（同じページ内の移動用）
  header.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { setSub(false); setMenu(false); }));
  // スマホ：今いるページのメニューが見える位置まで横にずらす
  const active = nav.querySelector('.active');
  if (active && nav.scrollWidth > nav.clientWidth) {
    nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
  }
}

/* ----- フッター ----- */
function renderFooter() {
  document.getElementById('site-footer').innerHTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-inner">
        <div>
          <strong>永山フェスティバル（試験サイト）</strong><br>
          会場：ベルブ永山・グリナード永山周辺（東京都多摩市永山1-4）<br>
          最寄り駅：京王永山駅・小田急永山駅
        </div>
        <ul class="footer-nav">
          <li><a href="index.html">ホーム</a></li>
          <li><a href="timetable.html">タイムテーブル</a></li>
          <li><a href="performers.html">出演者紹介</a></li>
          <li><a href="index.html#stage">ステージ紹介</a></li>
          <li><a href="index.html#exhibitors">出展者紹介</a></li>
          <li><a href="index.html#food">模擬店紹介</a></li>
          <li><a href="access.html">アクセス</a></li>
          <li><a href="contact.html">お問い合わせ</a></li>
        </ul>
      </div>
      <p class="copyright">© 永山フェスティバル実行委員会</p>
    </div>
  </footer>`;
}

/* ----- リンクボタン（リンク先に合わせてデザインを変える） ----- */
const LINK_TYPES = [
  { test: /youtube\.com|youtu\.be/i, cls: 'youtube', label: 'YouTubeを見る',
    icon: '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/>' },
  { test: /instagram\.com/i, cls: 'instagram', label: 'Instagramを見る',
    icon: '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3c1.2-.1 1.6-.1 4.8-.1zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/>' },
  { test: /(^|\/\/|\.)(x|twitter)\.com/i, cls: 'x', label: 'X（旧Twitter）を見る',
    icon: '<path d="M18.2 2.3h3.4l-7.4 8.4L23 21.7h-6.8l-5.3-7-6.1 7H1.4l7.9-9L.9 2.3h7l4.8 6.4 5.5-6.4zm-1.2 17.4h1.9L7 4.2H5l12 15.5z"/>' },
  { test: /line\.me/i, cls: 'line', label: 'LINEで友だち追加',
    icon: '<path d="M24 10.3C24 4.9 18.6.5 12 .5S0 4.9 0 10.3c0 4.8 4.3 8.9 10.1 9.7.4.1.9.3 1.1.6.1.3.1.7 0 1l-.2 1c-.1.3-.2 1.2 1 .6 1.3-.5 6.9-4.1 9.4-6.9 1.7-1.9 2.6-3.8 2.6-6z"/>' },
  { test: /lit\.link|linktr\.ee|carrd\.co/i, cls: 'linktree', label: 'リンク集を見る',
    icon: '<path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zm-2.8 5.3a4 4 0 0 1-5.7-5.6l3-3a1 1 0 1 1 1.4 1.4l-3 3a2 2 0 0 0 2.8 2.8l3-3a1 1 0 1 1 1.4 1.4l-2.9 3zm10-8.5a1 1 0 0 1-1.4-1.4l3-3a2 2 0 0 0-2.8-2.8l-3 3a1 1 0 1 1-1.4-1.4l3-3a4 4 0 0 1 5.6 5.6l-3 3z"/>' }
];
const WEB_ICON = '<path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm7.9 7h-3.4a18 18 0 0 0-1.5-4.4A10 10 0 0 1 19.9 7zM12 2c.9 1.3 1.7 3 2.2 5H9.8c.5-2 1.3-3.7 2.2-5zM2.3 14a10 10 0 0 1 0-4h3.8a20 20 0 0 0 0 4H2.3zm.8 3h3.4c.4 1.6.9 3.1 1.5 4.4A10 10 0 0 1 3.1 17zM6.5 7H3.1a10 10 0 0 1 4.9-4.4C7.4 3.9 6.9 5.4 6.5 7zM12 22c-.9-1.3-1.7-3-2.2-5h4.4c-.5 2-1.3 3.7-2.2 5zm2.6-7H9.4a18 18 0 0 1 0-6h5.2a18 18 0 0 1 0 6zm.4 6.4c.6-1.3 1.1-2.8 1.5-4.4h3.4a10 10 0 0 1-4.9 4.4zM17.9 14a20 20 0 0 0 0-4h3.8a10 10 0 0 1 0 4h-3.8z"/>';

function linkButton(url) {
  if (!url) return '';
  const t = LINK_TYPES.find(t => t.test.test(url)) || { cls: 'web', label: '公式サイトを見る', icon: WEB_ICON };
  return `<a class="link-btn ${t.cls}" href="${escapeHtml(url)}" target="_blank" rel="noopener">
    <svg viewBox="0 0 24 24" aria-hidden="true">${t.icon}</svg>${t.label}</a>`;
}

/* ----- 起動 ----- */
document.addEventListener('DOMContentLoaded', () => {
  renderHeader(document.body.dataset.page);
  renderFooter();
});
// 別のページから「index.html#stage」などで来たとき、画像や文字の読み込みで位置がずれないよう、読み込み後にもう一度移動する
window.addEventListener('load', () => {
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView({ behavior: 'instant' });
});
