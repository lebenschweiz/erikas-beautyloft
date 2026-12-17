/* Weihnachts-Schnee: leichter Canvas-Schneefall, blockiert keine Klicks.
   Schaltet sich nach dem 6. Januar automatisch ab. Entfernen: snow.js + <script src="snow.js"> löschen. */
(function () {
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  if (!((m === 11 && d >= 1) || (m === 0 && d <= 6))) return;
  document.documentElement.classList.add('xmas');
  var NS = 'http://www.w3.org/2000/svg';

  /* 1. Lichterkette unter dem Menü */
  var header = document.querySelector('.header');
  if (header) {
    var gar = document.createElement('div');
    gar.className = 'xm-garland'; gar.setAttribute('aria-hidden', 'true');
    header.appendChild(gar);
    var drawGarland = function () {
      var w = header.clientWidth, step = w < 700 ? 90 : 140, n = Math.ceil(w / step), sag = w < 700 ? 10 : 13, sv = '', p = 'M0 2', dots = '';
      for (var i = 0; i < n; i++) {
        var x0 = i * step, cx = x0 + step / 2, x1 = x0 + step;
        p += ' Q' + cx + ' ' + (2 + sag * 2) + ' ' + x1 + ' 2';
        for (var k = 1; k < 7; k++) {
          var t = k / 7, u = 1 - t, x = u * u * x0 + 2 * u * t * cx + t * t * x1, y = u * u * 2 + 2 * u * t * (2 + sag * 2) + t * t * 2;
          dots += '<circle class="xm-led" cx="' + x.toFixed(1) + '" cy="' + (y + 1.6).toFixed(1) + '" r="' + (k % 3 ? 1.6 : 2.2) + '" style="animation-delay:' + (((i * 7 + k) * .43) % 3).toFixed(2) + 's"/>';
        }
      }
      sv = '<defs><linearGradient id="xmg" x1="0" x2="1"><stop offset="0" stop-color="#b8892a"/><stop offset=".5" stop-color="#f3d27a"/><stop offset="1" stop-color="#b8892a"/></linearGradient></defs>' +
        '<path d="' + p + '" fill="none" stroke="url(#xmg)" stroke-width="1"/>' + dots;
      gar.innerHTML = '<svg xmlns="' + NS + '" width="' + (n * step) + '" height="34" viewBox="0 0 ' + (n * step) + ' 34">' + sv + '</svg>';
    };
    drawGarland(); addEventListener('resize', drawGarland);
  }

  /* 2. Weihnachtsmütze auf dem Logo */
  var wm = document.querySelector('.header .wordmark .wm-name');
  if (wm) {
    var hat = document.createElement('span');
    hat.className = 'xm-hat'; hat.setAttribute('aria-hidden', 'true');
    hat.innerHTML = '<svg viewBox="0 0 64 56"><path d="M8 40 C10 18 26 4 44 6 C52 7 58 14 60 24 L54 26 C50 18 44 16 40 20 C34 26 36 34 38 40 Z" fill="#d3203a" stroke="#7a0a1d" stroke-width="1.5"/><rect x="4" y="36" width="40" height="11" rx="5.5" fill="#fff" stroke="#d6d6d6" stroke-width="1.2"/><circle cx="57" cy="27" r="6.5" fill="#fff" stroke="#d6d6d6" stroke-width="1.2"/></svg>';
    wm.appendChild(hat);
  }

  /* 3. Tannenzweige mit Kugeln am Gutschein-Block */
  var gs = document.querySelector('.gutschein');
  if (gs) {
    var branch = function () {
      var o = '', P = function (t) { var u = 1 - t; return [u * u * 0 + 2 * u * t * 80 + t * t * 190, u * u * 6 + 2 * u * t * 10 + t * t * 46]; };
      var gc = ['#1f5b35', '#2c7a47', '#185030', '#3a8f57'];
      for (var t = 0; t <= 1.001; t += .018) {
        var a = P(t), len = 24 - t * 13, k = Math.round(t * 1000) % 4, g = gc[k], j = (k - 1.5) * 1.5;
        for (var q = -1; q <= 1; q += 2) {
          o += '<path d="M' + a[0] + ' ' + a[1] + 'q' + (len * .15 + j) + ' ' + (q * len * .5) + ' ' + (len * .45 + j) + ' ' + (q * len * .95) + '" stroke="' + g + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
        }
      }
      o = '<path d="M0 6 Q80 10 190 46" fill="none" stroke="#5b3a1e" stroke-width="3"/>' + o;
      var balls = [[60, 12, 34, 11, '#d3203a'], [112, 22, 56, 14, '#e2b546'], [160, 36, 40, 10, '#b5162f']];
      balls.forEach(function (b) {
        var y = b[1] + b[2];
        o += '<g class="xm-ball"><path d="M' + b[0] + ' ' + b[1] + 'V' + (y - b[3]) + '" stroke="#a8770a" stroke-width="1"/>' +
          '<rect x="' + (b[0] - 3.5) + '" y="' + (y - b[3] - 4) + '" width="7" height="5" rx="1" fill="#c9a14a"/>' +
          '<circle cx="' + b[0] + '" cy="' + y + '" r="' + b[3] + '" fill="' + b[4] + '"/>' +
          '<circle cx="' + (b[0] - b[3] * .35) + '" cy="' + (y - b[3] * .35) + '" r="' + (b[3] * .3) + '" fill="#fff" opacity=".55"/></g>';
      });
      return '<svg viewBox="0 -14 200 120">' + o + '</svg>';
    };
    ['l', 'r'].forEach(function (side) {
      var b = document.createElement('div');
      b.className = 'xm-branch xm-branch-' + side; b.setAttribute('aria-hidden', 'true');
      b.innerHTML = branch(); gs.appendChild(b);
    });
  }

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
