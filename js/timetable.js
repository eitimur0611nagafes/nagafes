/* ===== タイムテーブル ===== */
const PX_PER_MIN = 2.2;   // 1分あたりの高さ(px)。30分 = 66px（枠は62px）
const MIN_BOX_MIN = 20;   // 短い出演でも時間と団体名が読めるよう、最低20分ぶんの高さを確保
const GAP = 4;            // 枠と枠のすき間(px)

const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const fmt = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

function renderTimetable(day) {
  const items = FES_DATA.filter(d => d.day === day);
  const start = Math.floor(Math.min(...items.map(d => toMin(d.start))) / 30) * 30;
  const end = Math.ceil(Math.max(...items.map(d => toMin(d.end))) / 30) * 30;
  const height = (end - start) * PX_PER_MIN + 20;

  // 時刻の列と横線
  let times = '', lines = '';
  for (let m = start; m <= end; m += 30) {
    const y = (m - start) * PX_PER_MIN;
    times += `<span style="top:${y}px">${fmt(m)}</span>`;
    lines += `<div class="tt-line" style="top:${y}px"></div>`;
  }

  const cols = STAGES.map(s => {
    const list = items.filter(d => d.stage === s.id).sort((a, b) => toMin(a.start) - toMin(b.start));
    const boxes = list.map((d, i) => {
      const st = toMin(d.start), en = toMin(d.end);
      const next = list[i + 1] ? toMin(list[i + 1].start) : Infinity;
      const mins = Math.min(Math.max(en - st, MIN_BOX_MIN), next - st);
      const h = Math.round(mins * PX_PER_MIN - GAP);
      return `<div class="tt-item${h < 58 ? ' short' : ''}" title="${d.start}〜${d.end} ${escapeHtml(d.name)}（${escapeHtml(d.genre)}）" style="top:${(st - start) * PX_PER_MIN}px;height:${h}px">
        <span class="time">${d.start}〜${d.end}</span>
        <a class="name" href="performers.html#p${d.no}">${escapeHtml(d.name)}</a>
        <span class="genre">${escapeHtml(d.genre)}</span>
      </div>`;
    }).join('');
    return `<div class="tt-col" style="--c:${s.color};--bg-c:${s.bg};height:${height}px">${lines}${boxes}</div>`;
  }).join('');

  document.getElementById('tt-area').innerHTML = `
    <h2 class="day-heading">${dayLabel(day)}</h2>
    <div class="tt-scroll">
      <div class="tt">
        <div class="tt-head">
          <div class="time-col">時刻</div>
          ${STAGES.map(s => `<div class="stage-col" style="--c:${s.color}"><a href="performers.html#${s.id}">${s.name}</a></div>`).join('')}
        </div>
        <div class="tt-body">
          <div class="tt-times" style="height:${height}px">${times}</div>
          ${cols}
        </div>
      </div>
    </div>`;

  // 団体名が2行になって枠に収まらないときは、ジャンルの行を隠す（半分切れて見えるのを防ぐ）
  document.querySelectorAll('.tt-item').forEach(el => {
    if (el.scrollHeight > el.clientHeight + 1) el.classList.add('short');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const days = festDays();
  const tabs = document.getElementById('day-tabs');
  tabs.innerHTML = days.map((d, i) =>
    `<button class="day-tab${i === 0 ? ' active' : ''}" data-day="${d}">${dayLabel(d)}</button>`).join('');
  tabs.addEventListener('click', e => {
    const b = e.target.closest('.day-tab'); if (!b) return;
    tabs.querySelectorAll('.day-tab').forEach(x => x.classList.toggle('active', x === b));
    renderTimetable(b.dataset.day);
  });
  renderTimetable(days[0]);
});
