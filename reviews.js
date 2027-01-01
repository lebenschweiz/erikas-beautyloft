/* Google-Bewertungen: Zahl + Sterne aktuell halten und auf bewertungen.html die Rezensionen anzeigen.
   Die Daten kommen aus /reviews.json (eigene Domain, kein Cookie, kein Drittanbieter).
   reviews.json wird täglich von .github/workflows/google-reviews.yml über die Google Places API erneuert. */
(function () {
  var lang = (document.documentElement.lang || 'de').slice(0, 2);
  var L = {
    de: { read: 'Weiterlesen', less: 'Weniger', upd: 'Von Google übernommen am ', stars: ' von 5 Sternen', tr: 'Von Google übersetzt', locale: 'de-CH' },
    en: { read: 'Read more', less: 'Less', upd: 'Imported from Google on ', stars: ' out of 5 stars', tr: 'Translated by Google', locale: 'en-GB' },
    ru: { read: 'Читать дальше', less: 'Свернуть', upd: 'Загружено из Google ', stars: ' из 5 звёзд', tr: 'Переведено Google', locale: 'ru-RU' }
  }[lang] || null;
  if (!L) return;

  function ruPlural(n) {
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return 'отзыв';
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'отзыва';
    return 'отзывов';
  }
  function setCount(el, n, score) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    var t;
    while ((t = walker.nextNode())) {
      var s = t.nodeValue.replace(/\b\d{2,5}\b/g, String(n)).replace(/\b5[,.]0\b/g, score);
      if (lang === 'ru') s = s.replace(/(\d+)(\s+)отзыв(?:ов|а)?(?![а-яё])/g, function (_, d, sp) { return d + sp + ruPlural(+d); });
      if (s !== t.nodeValue) t.nodeValue = s;
    }
  }
  function esc(s) {
    return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function addMore(card) {
    var p = card.querySelector('p');
    if (!p || p.scrollHeight <= p.clientHeight + 2) return;
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'more'; btn.textContent = L.read;
    btn.addEventListener('click', function () {
      btn.textContent = card.classList.toggle('open') ? L.less : L.read;
    });
    p.after(btn);
  }

  fetch('/reviews.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d || !d.count) return;
    var score = Number(d.rating || 5).toFixed(1);
    if (lang !== 'en') score = score.replace('.', ',');
    document.querySelectorAll('.g-score').forEach(function (el) { el.textContent = score; });
    document.querySelectorAll('.g-count, [data-gcount]').forEach(function (el) { setCount(el, d.count, score); });

    var box = document.getElementById('g-reviews');
    var list = (d.reviews || []).filter(function (r) { return r.rating >= 4 && r.text && (r.text[lang] || r.text.de); });
    if (!box || !list.length) return;
    list.sort(function (a, b) { return (b.time || '').localeCompare(a.time || ''); });
    box.innerHTML = list.map(function (r) {
      var text = r.text[lang] || r.text.de;
      var translated = r.lang && r.lang.slice(0, 2) !== lang && r.text[lang];
      var date = r.time ? new Date(r.time).toLocaleDateString(L.locale, { year: 'numeric', month: 'long' }) : '';
      var name = r.author_uri ? '<a href="' + esc(r.author_uri) + '" target="_blank" rel="noopener nofollow">' + esc(r.author) + '</a>' : esc(r.author);
      // keine Profilbilder von Google laden (Datenschutz: keine Anfragen an Google ohne Einwilligung)
      var av = '<span class="avatar">' + esc((r.author || '?').charAt(0)) + '</span>';
      return '<article class="card g-card"><p>' + esc(text).replace(/\n+/g, '<br>') + '</p>' +
        '<div class="g-head">' + av + '<div><div class="g-name">' + name + '</div>' +
        '<span class="stars" aria-label="' + r.rating + L.stars + '">' + '★★★★★'.slice(0, r.rating) + '</span>' +
        '<span class="g-when">' + esc(date) + (translated ? ' · ' + L.tr : '') + '</span></div></div></article>';
    }).join('');
    box.querySelectorAll('.card').forEach(addMore);
    var up = document.getElementById('g-updated');
    if (up && d.updated) {
      up.textContent = L.upd + new Date(d.updated).toLocaleDateString(L.locale, { day: 'numeric', month: 'long', year: 'numeric' });
      up.hidden = false;
    }
  }).catch(function () {});
})();
