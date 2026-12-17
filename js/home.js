/* ===== ホーム：画像のディゾルブ切り替え（6秒ごと・1秒かけて重ねて切り替え） =====
   パソコンでは class="pc"、スマホ（画面幅640px以下）では class="sp" の画像を順に表示します */
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  const CYCLE = 6000;   // 切り替えの周期（ミリ秒）。切り替えにかける時間は css/style.css の transition（1秒）
  const sp = window.matchMedia('(max-width: 640px)');
  let slides = [], i = 0;
  const setup = () => {
    hero.querySelectorAll('.slide').forEach(s => s.classList.remove('show'));
    slides = [...hero.querySelectorAll(sp.matches ? '.slide.sp' : '.slide.pc')];
    i = 0;
    if (slides[0]) slides[0].classList.add('show');
  };
  setup();
  sp.addEventListener('change', setup);   // 画面の向きや幅が変わったとき
  setInterval(() => {
    if (slides.length < 2) return;
    slides[i].classList.remove('show');
    i = (i + 1) % slides.length;
    slides[i].classList.add('show');
  }, CYCLE);
});
