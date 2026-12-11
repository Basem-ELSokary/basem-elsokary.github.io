let _raf = 0, _rs = null;
addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.card'); if (!c) return;
  const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
});
function fx() {
  cancelAnimationFrame(_raf); if (_rs) removeEventListener('resize', _rs);
  const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (!ed && !rm && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .1});
    document.querySelectorAll('.sh,.card,details,.qb').forEach(el => { el.classList.add('rv'); io.observe(el); });
  }
  const cv = document.getElementById('net'); if (!cv || rm) return;
  const ctx = cv.getContext('2d'), css = getComputedStyle(document.documentElement), m = {x: -999, y: -999}; let W, H, P = [];
  const size = () => { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; P = Array.from({length: Math.min(80, Math.round(W * H / 15000))}, () => ({x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4})); };
  _rs = size; addEventListener('resize', size); size();
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; });
  cv.addEventListener('pointerleave', () => { m.x = m.y = -999; });
  const loop = () => {
    const cy = css.getPropertyValue('--cy').trim() || '#00E5FF', gd = css.getPropertyValue('--gold').trim() || '#D4AF37';
    ctx.clearRect(0, 0, W, H);
    for (const p of P) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
    ctx.fillStyle = cy; ctx.lineWidth = 1;
    for (let i = 0; i < P.length; i++) {
      const a = P[i]; ctx.globalAlpha = .8; ctx.beginPath(); ctx.arc(a.x, a.y, 1.7, 0, 6.3); ctx.fill();
      for (let j = i + 1; j < P.length; j++) { const b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 130) { ctx.globalAlpha = (1 - d / 130) * .35; ctx.strokeStyle = cy; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
      const dm = Math.hypot(a.x - m.x, a.y - m.y); if (dm < 170) { ctx.globalAlpha = (1 - dm / 170) * .8; ctx.strokeStyle = gd; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(m.x, m.y); ctx.stroke(); }
    }
    _raf = requestAnimationFrame(loop);
  };
  loop();
}
