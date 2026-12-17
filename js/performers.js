/* ===== 出演者紹介（ステージごと） ===== */

function renderStage(stageId, focusNo) {
  const s = stageById(stageId) || STAGES[0];
  const area = document.getElementById('perf-area');
  area.style.setProperty('--c', s.color);
  area.style.setProperty('--bg-c', s.bg);

  const list = FES_DATA.filter(d => d.stage === s.id);
  const html = festDays().map(day => {
    const cards = list.filter(d => d.day === day).map(d => {
      const photo = d.photo
        ? `<div class="perf-photo"><img src="${d.photo}" alt="${escapeHtml(d.name)}" loading="lazy"></div>`
        : `<div class="perf-photo noimage"><img src="images/eidon.jpg" alt="" loading="lazy"></div>`;
      const intro = d.intro
        ? `<p class="perf-intro">${escapeHtml(d.intro)}</p>`
        : `<p class="perf-intro empty">紹介文は準備中です。</p>`;
      return `<article class="perf-card" id="p${d.no}">
        ${photo}
        <div>
          <p class="perf-meta">${dayLabel(d.day)}　${d.start}〜${d.end}</p>
          <h3>${escapeHtml(d.name)}</h3>
          ${d.genre ? `<span class="genre-badge">${escapeHtml(d.genre)}</span>` : ''}
          ${intro}
          ${linkButton(d.link)}
        </div>
      </article>`;
    }).join('');
    return cards ? `<h3 class="perf-day">${dayLabel(day)}</h3><div class="perf-list">${cards}</div>` : '';
  }).join('');

  area.innerHTML = `
    <div class="stage-banner">
      <h2>${s.name}</h2>
      <p>出演 ${list.length}組</p>
    </div>
    ${html}`;

  if (focusNo) {
    const el = document.getElementById('p' + focusNo);
    if (el) {
      el.classList.add('highlight');
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
      setTimeout(() => el.classList.remove('highlight'), 3000);
    }
  } else {
    window.scrollTo({ top: 0 });
  }
}

// URLの # で表示するステージを決める
//   #greenard など → そのステージ / #p37 など → その出演者のステージを開いて移動
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  const pm = h.match(/^p(\d+)$/);
  if (pm) {
    const d = FES_DATA.find(x => x.no === Number(pm[1]));
    renderStage(d ? d.stage : STAGES[0].id, d ? d.no : null);
  } else {
    renderStage(stageById(h) ? h : STAGES[0].id);
  }
}

document.addEventListener('DOMContentLoaded', route);
window.addEventListener('hashchange', route);
