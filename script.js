// ===== 메인 페이지 전용 =====
$('#track').innerHTML = [...PLUM.prompts, ...PLUM.prompts, ...PLUM.prompts, ...PLUM.prompts].map(p =>
  `<div class="pcard"><span>${p[0]}</span><p>${p[1]}<br>${p[2]}</p></div>`).join('');
$('#schedList').innerHTML = PLUM.schedule.map(s => `<li class="reveal"><b>${s.d}</b><div><strong>${s.t}</strong><span>${s.s}</span></div></li>`).join('');
$('#newsList').innerHTML = PLUM.news.slice(0, 4).map(n => `<li class="reveal"><span class="badge">${n.b}</span><span class="title">${n.t}</span><time>${n.d}</time></li>`).join('');
$('#latestGrid').innerHTML = PLUM.projects.slice(0, 3).map(projCard).join('');
$$('[data-ph]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); alert(a.dataset.ph + ' 링크는 추후 연결됩니다.'); }));

// 히어로 키워드 회전
const words = ['게임 공유', '협업 경험', '네트워킹', '팀원 모집', '동기 부여'], rot = $('#rot');
let wi = 0;
setInterval(() => { rot.classList.add('out'); setTimeout(() => { wi = (wi + 1) % words.length; rot.textContent = words[wi]; rot.classList.remove('out'); }, 300); }, 2200);

// 히어로 배경 파티클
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
initReveal();
