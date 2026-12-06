// 3D 뷰어 iframe: 다 불러온 뒤 서서히 보이게 (load가 안 와도 4초 뒤엔 보이게)
function reveal(f) {
  const on = () => f.classList.add('ready');
  f.addEventListener('load', on, { once: true });
  setTimeout(on, 4000);
}

// 히어로: 3D로 기록한 장소를 바로 체험 — 좌우 화살표 · 점 · 키보드
// 처음에는 포스터만 보이고, "3D 공간으로 들어가기"를 누르면 superspl.at 뷰어를 띄운다.
// 한 번 들어간 뒤에는 좌우로 넘길 때마다 다음 장소의 3D 뷰어로 바로 바뀐다.
(function () {
  const root = document.getElementById('reel');
  if (!root) return;
  const view = document.getElementById('reelView');
  const cap = document.getElementById('reelCap');
  const open = document.getElementById('reelOpen');
  const dots = [...root.querySelectorAll('.reel-dots button')];
  const play = view.querySelector('.reel-play');
  const pad = n => String(n).padStart(2, '0');
  const url = id => `https://superspl.at/s?id=${id}`;
  let i = 0, live = false;

  function mount() {
    const d = dots[i].dataset;
    const f = document.createElement('iframe');
    f.src = url(d.id);
    f.title = `${d.n} — 3D Gaussian Splatting`;
    f.allow = 'fullscreen; xr-spatial-tracking';
    f.allowFullscreen = true;
    reveal(f);
    view.replaceChildren(f);
    view.classList.add('live');
  }
  function show(n) {
    i = (n + dots.length) % dots.length;
    const d = dots[i].dataset;
    const apply = () => {
      dots.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
      cap.innerHTML = `<b>${pad(i + 1)} / ${pad(dots.length)}</b>${d.n} <em>${d.e}</em>`;
      open.href = url(d.id);
      view.style.setProperty('--poster', `url(${d.poster})`);
    };
    if (live) { apply(); mount(); }
    else if (document.startViewTransition) document.startViewTransition(apply); // 포스터만 부드럽게 교차 전환
    else apply();
  }
  play.addEventListener('click', () => { live = true; mount(); });
  root.querySelector('.reel-btn.prev').addEventListener('click', () => show(i - 1));
  root.querySelector('.reel-btn.next').addEventListener('click', () => show(i + 1));
  dots.forEach((b, k) => b.addEventListener('click', () => show(k)));
  root.addEventListener('keydown', e => {
    if (e.target.tagName === 'IFRAME') return;
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  // 포스터 미리 불러오기 (넘길 때 깜빡임 방지)
  dots.forEach(b => { const im = new Image(); im.src = b.dataset.poster; });
})();

// 빛 실험 — 전후 비교 슬라이더
(function () {
  const box = document.getElementById('lightCmp');
  if (!box) return;
  const input = box.querySelector('input');
  input.addEventListener('input', () => box.style.setProperty('--x', input.value + '%'));
})();

// 카페 마당의 하루 — 시간대 슬라이더
(function () {
  const range = document.getElementById('todRange');
  if (!range) return;
  const imgs = document.querySelectorAll('#tod .tod-stage img');
  const label = document.getElementById('todLabel');
  const names = [['새벽·아침', 'Dawn'], ['오전', 'Morning'], ['한낮', 'Noon'], ['해질녘', 'Sunset'], ['초저녁', 'Dusk'], ['한밤', 'Night']];
  range.addEventListener('input', () => {
    const n = +range.value;
    imgs.forEach((im, k) => im.classList.toggle('on', k === n));
    label.innerHTML = `${names[n][0]} <span>${names[n][1]}</span>`;
  });
})();

// Splat Gallery — 클릭하면 superspl.at 뷰어를 불러온다 (6개를 한 번에 띄우지 않도록)
document.querySelectorAll('.embed[data-src]').forEach(box => {
  box.querySelector('button').addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = box.dataset.src;
    f.title = box.closest('.splat').querySelector('h3').textContent;
    f.allow = 'fullscreen; xr-spatial-tracking';
    f.allowFullscreen = true;
    reveal(f);
    box.replaceChildren(f);
    box.classList.add('loaded');
  });
});
