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
  /* Schneeflocken-Sprite (6 Arme mit Seitenästen), einmal gezeichnet */
  var S = 64, sp = document.createElement('canvas'); sp.width = sp.height = S;
  var g = sp.getContext('2d'); g.translate(S / 2, S / 2);
  g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineWidth = 3.2;
  g.shadowColor = 'rgba(70,90,120,.8)'; g.shadowBlur = 5;
  for (var a = 0; a < 6; a++) {
    g.save(); g.rotate(a * Math.PI / 3); g.beginPath();
    g.moveTo(0, 0); g.lineTo(0, -26);
    g.moveTo(0, -11); g.lineTo(-7, -18); g.moveTo(0, -11); g.lineTo(7, -18);
    g.moveTo(0, -19); g.lineTo(-5, -24); g.moveTo(0, -19); g.lineTo(5, -24);
    g.stroke(); g.restore();
  }
  var n = W < 700 ? 24 : 50;
  function flake(top) {
    return { x: Math.random() * W, y: top ? -20 : Math.random() * H, r: 9 + Math.random() * 11,
      s: .35 + Math.random() * .75, w: Math.random() * 6.28, o: .6 + Math.random() * .4,
      a: Math.random() * 6.28, v: (Math.random() - .5) * .02 };
  }
  for (var i = 0; i < n; i++) flakes.push(flake(false));
  function tick() {
    if (!run) return;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.s; f.w += .01; f.x += Math.sin(f.w) * .35; f.a += f.v;
      if (f.y > H + 20) flakes[i] = flake(true);
      ctx.save(); ctx.globalAlpha = f.o; ctx.translate(f.x, f.y); ctx.rotate(f.a);
      ctx.drawImage(sp, -f.r / 2, -f.r / 2, f.r, f.r); ctx.restore();
    }
    requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', function () {
    run = !document.hidden; if (run) requestAnimationFrame(tick);
  });
  requestAnimationFrame(tick);
})();
