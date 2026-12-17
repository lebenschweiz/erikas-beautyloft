/* Weihnachts-Schnee: leichter Canvas-Schneefall, blockiert keine Klicks.
   Schaltet sich nach dem 6. Januar automatisch ab. Entfernen: snow.js + <script src="snow.js"> löschen. */
(function () {
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  if (!((m === 11 && d >= 1) || (m === 0 && d <= 6))) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var c = document.createElement('canvas');
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9990';
  document.body.appendChild(c);
  var ctx = c.getContext('2d'), W, H, dpr, flakes = [], run = true;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size(); addEventListener('resize', size);
  var n = W < 700 ? 28 : 60;
  function flake(top) {
    return { x: Math.random() * W, y: top ? -10 : Math.random() * H, r: 1 + Math.random() * 2.6,
      s: .35 + Math.random() * .8, w: Math.random() * 6.28, o: .5 + Math.random() * .45 };
  }
  for (var i = 0; i < n; i++) flakes.push(flake(false));
  function tick() {
    if (!run) return;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.s; f.w += .01; f.x += Math.sin(f.w) * .35;
      if (f.y > H + 5) flakes[i] = flake(true);
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283);
      ctx.fillStyle = 'rgba(255,255,255,' + f.o + ')';
      ctx.shadowColor = 'rgba(150,170,190,.6)'; ctx.shadowBlur = 3;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', function () {
    run = !document.hidden; if (run) requestAnimationFrame(tick);
  });
  requestAnimationFrame(tick);
})();
