// ===== 더미 데이터 (실제 내용으로 교체하세요) =====
const projects = [
  {name:'Moonlight Garden',type:'pc',tag:'PC · 2D PLATFORMER',desc:'달빛 아래 정원을 가꾸며 퍼즐을 푸는 2D 플랫포머.',c:['#6d28d9','#db2777']},
  {name:'Circuit Runner',type:'mobile',tag:'MOBILE · RUNNER',desc:'회로 위를 달리는 원터치 러너. 앱 스토어 출시 준비 중.',c:['#0ea5e9','#6366f1']},
  {name:'48H: Last Signal',type:'jam',tag:'GAME JAM · 2026',desc:'교내 게임잼 대상작. 마지막 신호를 추적하는 어드벤처.',c:['#f59e0b','#ef4444']},
  {name:'Plum Knights',type:'pc',tag:'PC · ACTION RPG',desc:'자두 왕국을 지키는 쿼터뷰 액션 RPG.',c:['#a855f7','#ec4899']},
  {name:'Dot Dungeon',type:'mobile',tag:'MOBILE · ROGUELIKE',desc:'도트 감성의 한 손 로그라이크 던전 크롤러.',c:['#10b981','#0891b2']},
  {name:'Echo of Seoul',type:'jam',tag:'GAME JAM · 2025',desc:'서울의 소리로 길을 찾는 사운드 퍼즐 게임.',c:['#8b5cf6','#06b6d4']}
];
const members = [
  {n:'김플럼',r:'회장',d:'총괄 · 프로그래밍',c:'#8b5cf6'},
  {n:'이자두',r:'부회장',d:'기획 · 운영',c:'#ec4899'},
  {n:'박도트',r:'기술팀장',d:'Unity · 서버',c:'#0ea5e9'},
  {n:'최팔레트',r:'아트팀장',d:'픽셀 · 일러스트',c:'#f59e0b'},
  {n:'정레벨',r:'기획팀장',d:'레벨 · 시스템 디자인',c:'#10b981'},
  {n:'한비트',r:'사운드팀장',d:'BGM · 효과음',c:'#6366f1'},
  {n:'오스프라이트',r:'홍보팀장',d:'SNS · 영상',c:'#f43f5e'},
  {n:'윤총무',r:'총무',d:'회계 · 행사',c:'#14b8a6'}
];
const news = [
  {b:'모집',t:'2027 상반기 신입 부원 모집 안내',d:'2026.12.18'},
  {b:'행사',t:'겨울방학 게임잼 "Winter Jam" 참가자 모집',d:'2026.12.10'},
  {b:'수상',t:'교내 창업경진대회 장려상 수상 (Plum Knights)',d:'2026.11.28'},
  {b:'세미나',t:'11월 정기 세미나: Unity ECS 입문',d:'2026.11.05'},
  {b:'전시',t:'2026 PLUM 게임 전시회 후기',d:'2026.10.22'}
];

// ===== 렌더링 =====
const $ = s => document.querySelector(s);
const grid = $('#projectGrid');
grid.innerHTML = projects.map(p => `
  <article class="proj reveal" data-type="${p.type}">
    <div class="thumb" style="background:linear-gradient(135deg,${p.c[0]},${p.c[1]})">${p.name[0]}</div>
    <div class="proj-body"><small>${p.tag}</small><h3>${p.name}</h3><p>${p.desc}</p></div>
  </article>`).join('');
$('#memberGrid').innerHTML = members.map(m => `
  <article class="card member reveal">
    <div class="avatar" style="background:${m.c}33;color:${m.c}">${m.n[0]}</div>
    <h3>${m.n}</h3><div class="role">${m.r}</div><p>${m.d}</p>
  </article>`).join('');
$('#newsList').innerHTML = news.map(n => `
  <li class="reveal"><span class="badge">${n.b}</span><span class="title">${n.t}</span><time>${n.d}</time></li>`).join('');

// ===== 프로젝트 필터 =====
$('#filters').addEventListener('click', e => {
  const btn = e.target.closest('button'); if (!btn) return;
  document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('on', b === btn));
  const f = btn.dataset.f;
  grid.querySelectorAll('.proj').forEach(el => el.classList.toggle('hide', f !== 'all' && el.dataset.type !== f));
});

// ===== 네비게이션 =====
const nav = $('#nav'), menu = $('#menu'), btn = $('#menuBtn');
const onScroll = () => nav.classList.toggle('scrolled', scrollY > 20);
onScroll(); addEventListener('scroll', onScroll, {passive:true});
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });

// ===== 스크롤 등장 & 숫자 카운트 =====
document.querySelectorAll('.card,.section h2,.about-text,.info').forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, t0 = performance.now();
  (function tick(t){ const k = Math.min((t - t0)/1200, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); })(t0);
}), {threshold:.6});
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

// ===== 히어로 배경: 떠다니는 픽셀 파티클 =====
const cv = $('#bg'), ctx = cv.getContext('2d');
let W, H, dots = [];
function resize(){ W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight;
  dots = Array.from({length: Math.min(70, W/18|0)}, () => ({x:Math.random()*W, y:Math.random()*H, s:4+Math.random()*10|0, v:.15+Math.random()*.5, a:.1+Math.random()*.35, h:Math.random()<.5?270:320})); }
resize(); addEventListener('resize', resize);
(function loop(){
  ctx.clearRect(0,0,W,H);
  for (const d of dots){ d.y -= d.v; if (d.y < -d.s) { d.y = H + d.s; d.x = Math.random()*W; }
    ctx.fillStyle = `hsla(${d.h},80%,65%,${d.a})`; ctx.fillRect(d.x|0, d.y|0, d.s, d.s); }
  requestAnimationFrame(loop);
})();

// ===== 히어로 단어 회전 =====
const words = ['게임','기획','코드','아트','사운드','도전'], rot = $('#rot');
let wi = 0;
setInterval(() => { rot.classList.add('out'); setTimeout(() => { wi = (wi + 1) % words.length; rot.textContent = words[wi]; rot.classList.remove('out'); }, 300); }, 2200);
