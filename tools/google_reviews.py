#!/usr/bin/env python3
"""Holt Google-Bewertungen (Sterne, Anzahl, neueste Rezensionen) über die Google Places API (New)
und schreibt sie in reviews.json. Läuft täglich per GitHub Action (.github/workflows/google-reviews.yml).

Benötigt das Repository-Secret GOOGLE_PLACES_KEY. Ohne Schlüssel passiert nichts.
Google liefert pro Abfrage höchstens 5 Rezensionen; neue werden gesammelt, alte bleiben erhalten.
Zusätzlich wird die Zahl in den Sterne-Daten (JSON-LD reviewCount) aller Seiten und
in den festen Texten der Laser-Seite angepasst. Alles Sichtbare sonst aktualisiert reviews.js im Browser.
"""
import glob, json, os, re, sys, urllib.request, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
KEY = os.environ.get('GOOGLE_PLACES_KEY', '').strip()
QUERY = "Erika's Beauty Loft, Hauptstrasse 16, 8246 Langwiesen"
LANGS = ['de', 'en', 'ru']


def api(url, body=None, mask=''):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None,
                                 method='POST' if body else 'GET')
    req.add_header('X-Goog-Api-Key', KEY)
    req.add_header('X-Goog-FieldMask', mask)
    req.add_header('Content-Type', 'application/json')
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def main():
    if not KEY:
        print('GOOGLE_PLACES_KEY fehlt – nichts zu tun.')
        return
    data = json.load(open('reviews.json', encoding='utf-8'))
    pid = os.environ.get('GOOGLE_PLACE_ID') or data.get('place_id')
    if not pid:
        res = api('https://places.googleapis.com/v1/places:searchText', {'textQuery': QUERY, 'languageCode': 'de'},
                  'places.id,places.displayName,places.formattedAddress')
        places = res.get('places') or []
        if not places:
            sys.exit('Ort nicht gefunden')
        print('Gefunden:', places[0].get('displayName'), places[0].get('formattedAddress'))
        pid = places[0]['id']
    old = {r['id']: r for r in data.get('reviews', [])}
    rating = count = maps = None
    for lang in LANGS:
        p = api(f'https://places.googleapis.com/v1/places/{pid}?languageCode={lang}', mask='rating,userRatingCount,reviews,googleMapsUri')
        if lang == 'de':
            rating, count, maps = p.get('rating'), p.get('userRatingCount'), p.get('googleMapsUri')
        for rv in p.get('reviews', []):
            rid = rv.get('name')
            if not rid:
                continue
            a = rv.get('authorAttribution', {})
            r = old.setdefault(rid, {'id': rid, 'text': {}})
            r.update({'author': a.get('displayName', ''), 'author_uri': a.get('uri', ''),
                      'rating': rv.get('rating', 5), 'time': rv.get('publishTime', ''),
                      'lang': (rv.get('originalText') or {}).get('languageCode', '')})
            txt = (rv.get('text') or rv.get('originalText') or {}).get('text', '')
            if txt:
                r['text'][lang] = txt
    if not count:
        sys.exit('Keine Bewertungsdaten erhalten')
    new = dict(data, rating=rating, count=count, place_id=pid, maps_url=maps or data.get('maps_url'),
               reviews=sorted(old.values(), key=lambda r: r.get('time', ''), reverse=True))
    changed = {k: v for k, v in new.items() if k != 'updated'} != {k: v for k, v in data.items() if k != 'updated'}
    if not changed:
        print('Keine Änderung.')
        return
    new['updated'] = datetime.date.today().isoformat()
    json.dump(new, open('reviews.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print(f'reviews.json: {rating} Sterne, {count} Bewertungen, {len(old)} Rezensionen gespeichert')
    # Sterne-Daten für Google (JSON-LD) in allen Seiten
    for f in glob.glob('*.html') + glob.glob('en/*.html') + glob.glob('ru/*.html'):
        s = open(f, encoding='utf-8').read()
        t = re.sub(r'"reviewCount": "\d+"', f'"reviewCount": "{count}"', s)
        t = re.sub(r'"ratingValue": "[\d.]+"', f'"ratingValue": "{rating:.1f}"', t)
        if f == 'laser-haarentfernung.html':  # nur deutsch, nicht übersetzt
            t = re.sub(r'\b\d{2,5}( Google-Bewertungen| Rezensionen)', lambda m: f'{count}{m.group(1)}', t)
        if t != s:
            open(f, 'w', encoding='utf-8').write(t)


if __name__ == '__main__':
    main()
