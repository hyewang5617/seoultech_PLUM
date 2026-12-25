const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page;

// ===== 공통 헤더/푸터 =====
const L = PLUM.links;
$('#site-header').outerHTML = `
<header class="nav" id="nav">
  <a href="index.html" class="logo"><span class="logo-mark">P</span>PLUM</a>
  <button class="menu-btn" id="menuBtn" aria-label="메뉴 열기" aria-expanded="false"><span></span><span></span></button>
  <nav id="menu">
    <a href="intro.html" class="${page==='intro'?'active':''}">동아리 소개</a>
    <a href="archive.html" class="${page==='archive'?'active':''}">게임 아카이빙</a>
    <a href="newsletter.html" class="${page==='newsletter'?'active':''}">PLUM 소식지</a>
    <a href="index.html#cta" class="cta">JOIN US</a>
  </nav>
</header>`;
$('#site-footer').outerHTML = `
<footer class="footer"><div class="wrap foot">
  <div><a href="index.html" class="logo"><span class="logo-mark">P</span>PLUM</a>
    <p>서울과학기술대학교 게임개발동아리</p>
    <p class="addr">동아리방 · 미래관 222호<br><span lang="en">Room 222, Mirae Hall, SeoulTech</span></p></div>
  <div class="links"><a href="${L.instagram}">Instagram</a><a href="${L.youtube}">YouTube</a><a href="${L.mail}">Mail</a></div>
  <small>Copyright © PLUM. All rights reserved. · 본 사이트의 내용은 임시(더미) 데이터입니다.</small>
</div></footer>`;

const nav = $('#nav'), menu = $('#menu'), btn = $('#menuBtn');
const onScroll = () => nav.classList.toggle('scrolled', scrollY > 20);
onScroll(); addEventListener('scroll', onScroll, {passive:true});
btn.addEventListener('click', () => btn.setAttribute('aria-expanded', menu.classList.toggle('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });

// ===== 스크롤 등장 & 카운트 =====
function initReveal(){
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12});
  $$('.reveal:not(.in)').forEach(el => io.observe(el));
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, t0 = performance.now();
    (function tick(t){ const k = Math.min((t - t0)/1200, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); })(t0);
  }), {threshold:.6});
  $$('[data-count]').forEach(el => cio.observe(el));
}
const projCard = p => `
  <article class="proj reveal" data-id="${p.id}" tabindex="0">
    <div class="thumb" style="background:linear-gradient(135deg,${p.c[0]},${p.c[1]})">${p.title[0]}</div>
    <div class="proj-body"><small>${p.year} · ${p.badge}</small><h3>${p.title}</h3>
    <p>${p.event} [장르] ${p.genre}</p><span class="more">자세히 보기 →</span></div>
  </article>`;
