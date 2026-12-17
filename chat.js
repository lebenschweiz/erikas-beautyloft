// Chat-Assistentin: beantwortet häufige Fragen direkt auf der Website.
// Kostenlos und ohne fremden Dienst: alle Antworten stehen hier (DE/EN/RU), nichts wird gesendet.
// Bei Preisänderungen auch die Antworten unten anpassen (prices_laser, prices_nails, prices_bio, prices_hydra).
(function () {
  if (document.querySelector('.chat-fab')) return;
  const L = (document.documentElement.lang || 'de').slice(0, 2);
  const lang = L === 'en' || L === 'ru' ? L : 'de';
  const base = lang === 'de' ? '/' : '/' + lang + '/';
  const phone = '41782235962';
  const now = new Date();
  const xmasActive = now < new Date(2027, 0, 1);       // Weihnachtsaktion bis 31.12.2026
  const festive = now < new Date(2027, 0, 7);           // «Frohe Festtage» bis 6. Januar

  const ui = {
    de: {
      fab: 'Fragen? Chatten Sie mit uns', name: 'Erikas Assistentin', sub: 'Antworten rund um die Uhr',
      fest: 'Frohe Festtage!', close: 'Chat schliessen', ph: 'Ihre Frage eingeben …', send: 'Senden',
      hello: 'Hallo! 👋 Ich bin Erikas digitale Assistentin. Wobei darf ich helfen? Tippen Sie auf ein Thema oder schreiben Sie Ihre Frage.',
      miss: 'Dazu habe ich leider keine passende Antwort. Erika beantwortet Ihre Frage aber gerne persönlich, am schnellsten per WhatsApp.',
      wa: 'Frage per WhatsApp an Erika', waText: 'Hallo Erika, ich habe eine Frage: ', more: 'Weitere Themen',
      book: 'Laser-Termin buchen', call: 'Anrufen', note: 'Automatische Antworten. Verbindlich ist die persönliche Beratung.'
    },
    en: {
      fab: 'Questions? Chat with us', name: "Erika's assistant", sub: 'Answers around the clock',
      fest: 'Happy holidays!', close: 'Close chat', ph: 'Type your question …', send: 'Send',
      hello: "Hello! 👋 I'm Erika's digital assistant. How can I help? Tap a topic or type your question.",
      miss: "Sorry, I don't have a good answer to that. Erika is happy to answer you personally, fastest via WhatsApp.",
      wa: 'Ask Erika on WhatsApp', waText: 'Hello Erika, I have a question: ', more: 'More topics',
      book: 'Book laser appointment', call: 'Call', note: 'Automatic answers. Personal advice is binding.'
    },
    ru: {
      fab: 'Есть вопросы? Напишите нам', name: 'Помощница Эрики', sub: 'Ответы круглосуточно',
      fest: 'С праздниками!', close: 'Закрыть чат', ph: 'Напишите ваш вопрос …', send: 'Отправить',
      hello: 'Здравствуйте! 👋 Я цифровая помощница Эрики. Чем могу помочь? Выберите тему или напишите вопрос.',
      miss: 'К сожалению, на этот вопрос у меня нет готового ответа. Эрика с удовольствием ответит лично, быстрее всего в WhatsApp.',
      wa: 'Спросить Эрику в WhatsApp', waText: 'Здравствуйте, Эрика, у меня вопрос: ', more: 'Другие темы',
      book: 'Записаться на лазер', call: 'Позвонить', note: 'Автоматические ответы. Окончательно всё решается на личной консультации.'
    }
  }[lang];

  // Themen: Knopf-Text, Stichwörter (klein geschrieben, Wortanfänge genügen), Antwort (HTML), Folgethemen
  const start0 = ['prices_laser', 'booking', 'sessions', 'prices_bio'];
  const P = base + 'index.html#preise', F = base + 'index.html#faq', B = base + 'behandlungen.html#bio-faq', H = base + 'behandlungen.html#hydra-faq';
  const topics = {
    prices_laser: {
      btn: { de: 'Preise Laser', en: 'Laser prices', ru: 'Цены на лазер' },
      kw: ['preis', 'kost', 'chf', 'franken', 'teuer', 'price', 'cost', 'how much', 'цен', 'стоит', 'стоимост', 'сколько стоит', 'прайс'],
      a: {
        de: `<b>Laser-Haarentfernung</b> (nur für Frauen), pro Sitzung:<ul><li>Achseln 45 CHF</li><li>Bikinizone 45 CHF</li><li>Bikinizone inkl. Intimbereich 65 CHF</li><li>Arme komplett 55 CHF</li><li>Bauch 65 CHF</li><li>Rücken 85 CHF</li><li>Beine bis &amp; inkl. Knie 90 CHF</li><li>Beine komplett 110 CHF</li></ul><b>Pakete:</b> Intim komplett + Achseln 100 CHF · + halbe Beine 170 CHF · + ganze Beine 190 CHF · Ganzer Körper (5 Zonen) 250 CHF.<br><a href="${P}">Alle Preise ansehen</a>`,
        en: `<b>Laser hair removal</b> (women only), per session:<ul><li>Underarms 45 CHF</li><li>Bikini line 45 CHF</li><li>Bikini incl. intimate area 65 CHF</li><li>Full arms 55 CHF</li><li>Abdomen 65 CHF</li><li>Back 85 CHF</li><li>Legs up to &amp; incl. knee 90 CHF</li><li>Full legs 110 CHF</li></ul><b>Packages:</b> full intimate + underarms 100 CHF · + half legs 170 CHF · + full legs 190 CHF · full body (5 zones) 250 CHF.<br><a href="${P}">See all prices</a>`,
        ru: `<b>Лазерная эпиляция</b> (только для женщин), за сеанс:<ul><li>Подмышки 45 CHF</li><li>Бикини 45 CHF</li><li>Глубокое бикини 65 CHF</li><li>Руки полностью 55 CHF</li><li>Живот 65 CHF</li><li>Спина 85 CHF</li><li>Ноги до колена включительно 90 CHF</li><li>Ноги полностью 110 CHF</li></ul><b>Пакеты:</b> глубокое бикини + подмышки 100 CHF · + голени 170 CHF · + ноги полностью 190 CHF · всё тело (5 зон) 250 CHF.<br><a href="${P}">Все цены</a>`
      },
      next: ['xmas', 'sessions', 'booking']
    },
    xmas: {
      btn: { de: 'Weihnachtsaktion', en: 'Christmas offer', ru: 'Рождественская акция' },
      kw: ['aktion', 'rabatt', 'angebot', 'weihnacht', 'prozent', '%', 'discount', 'offer', 'sale', 'christmas', 'promo', 'скидк', 'акци', 'рождеств', 'новогод', 'процент'],
      a: {
        de: xmasActive ? '🎁 <b>Weihnachtsaktion:</b> Bis 31. Dezember erhalten Sie <b>20 % Rabatt</b> auf die Laser-Haarentfernung. Einfach Termin anfragen und die Aktion erwähnen.' : 'Aktuelle Aktionen finden Sie auf der Startseite. Fragen Sie Erika gerne direkt nach Angeboten.',
        en: xmasActive ? '🎁 <b>Christmas offer:</b> until 31 December you get <b>20% off</b> laser hair removal. Just request an appointment and mention the offer.' : 'Current offers are shown on the homepage. Feel free to ask Erika directly.',
        ru: xmasActive ? '🎁 <b>Рождественская акция:</b> до 31 декабря <b>скидка 20 %</b> на лазерную эпиляцию. Просто запишитесь и упомяните акцию.' : 'Актуальные акции на главной странице. Спросите Эрику напрямую.'
      },
      next: ['booking', 'prices_laser', 'voucher']
    },
    booking: {
      btn: { de: 'Termin buchen', en: 'Book appointment', ru: 'Записаться' },
      kw: ['termin', 'buchen', 'reserv', 'anmeld', 'frei', 'book', 'appointment', 'schedule', 'запис', 'запись', 'свободн', 'окошк'],
      a: {
        de: 'Termine vereinbaren Sie am einfachsten per <b>WhatsApp</b>: Zonen auswählen, Wunschzeit angeben, fertig. Erika meldet sich mit einem Terminvorschlag. Telefonisch: <a href="tel:+41782235962">078 223 59 62</a>.',
        en: 'The easiest way to book is via <b>WhatsApp</b>: choose your zones and preferred time, and Erika will reply with a suggested appointment. By phone: <a href="tel:+41782235962">+41 78 223 59 62</a>.',
        ru: 'Записаться проще всего через <b>WhatsApp</b>: выберите зоны и удобное время, Эрика ответит и предложит термин. По телефону: <a href="tel:+41782235962">+41 78 223 59 62</a>.'
      },
      actions: ['book', 'call'],
      next: ['hours', 'location', 'prep']
    },
    hours: {
      btn: { de: 'Öffnungszeiten', en: 'Opening hours', ru: 'Часы работы' },
      kw: ['öffnung', 'offen', 'geöffnet', 'uhr', 'zeit', 'samstag', 'sonntag', 'wann', 'open', 'hours', 'saturday', 'sunday', 'когда', 'час', 'время', 'работа', 'суббот', 'воскрес'],
      a: {
        de: '🕗 <b>Öffnungszeiten</b><br>Montag – Freitag: 8.00 – 20.00<br>Samstag: 9.00 – 14.00<br>Sonntag: geschlossen<br>Termine nach Vereinbarung.',
        en: '🕗 <b>Opening hours</b><br>Monday – Friday: 8:00 – 20:00<br>Saturday: 9:00 – 14:00<br>Sunday: closed<br>By appointment.',
        ru: '🕗 <b>Часы работы</b><br>Понедельник – пятница: 8:00 – 20:00<br>Суббота: 9:00 – 14:00<br>Воскресенье: выходной<br>По предварительной записи.'
      },
      next: ['booking', 'location']
    },
    location: {
      btn: { de: 'Adresse & Parken', en: 'Address & parking', ru: 'Адрес и парковка' },
      kw: ['adresse', 'wo ', 'wo?', 'standort', 'anfahrt', 'park', 'langwiesen', 'feuerthalen', 'where', 'address', 'location', 'где', 'адрес', 'парков', 'найти', 'добрат'],
      a: {
        de: '📍 <b>Erika\'s Beauty Loft</b><br>Hauptstrasse 16, 8246 Langwiesen (Feuerthalen, nahe Schaffhausen)<br>Kostenlose Parkplätze direkt beim Studio.<br><a href="https://maps.google.com/?q=Hauptstrasse+16,+8246+Langwiesen" target="_blank" rel="noopener">In Google Maps öffnen</a>',
        en: '📍 <b>Erika\'s Beauty Loft</b><br>Hauptstrasse 16, 8246 Langwiesen (Feuerthalen, near Schaffhausen)<br>Free parking right at the studio.<br><a href="https://maps.google.com/?q=Hauptstrasse+16,+8246+Langwiesen" target="_blank" rel="noopener">Open in Google Maps</a>',
        ru: '📍 <b>Erika\'s Beauty Loft</b><br>Hauptstrasse 16, 8246 Langwiesen (Фойерталь, рядом с Шаффхаузеном)<br>Бесплатная парковка прямо у студии.<br><a href="https://maps.google.com/?q=Hauptstrasse+16,+8246+Langwiesen" target="_blank" rel="noopener">Открыть в Google Maps</a>'
      },
      next: ['hours', 'booking']
    },
    sessions: {
      btn: { de: 'Wie viele Sitzungen?', en: 'How many sessions?', ru: 'Сколько сеансов?' },
      kw: ['sitzung', 'wie oft', 'wie viele', 'anzahl', 'abstand', 'dauerhaft', 'session', 'how many', 'how often', 'interval', 'permanent', 'сеанс', 'сколько раз', 'сколько процедур', 'как часто', 'интервал', 'навсегда'],
      a: {
        de: 'Im Durchschnitt braucht es <b>8–11 Sitzungen</b>. Die ersten Sitzungen finden alle 4 Wochen statt, danach alle 6–8 Wochen. Der Laser wirkt nur auf Haare in der Wachstumsphase, deshalb sind mehrere Termine nötig. Schon nach der ersten Sitzung reduziert sich die Haarmenge um etwa 10–25 %.',
        en: 'On average it takes <b>8–11 sessions</b>. The first sessions are every 4 weeks, later every 6–8 weeks. The laser only affects hairs in the growth phase, so several sessions are needed. Hair is usually reduced by about 10–25% after the first session.',
        ru: 'В среднем нужно <b>8–11 сеансов</b>. Первые сеансы каждые 4 недели, затем каждые 6–8 недель. Лазер действует только на волосы в фазе роста, поэтому нужно несколько процедур. Уже после первого сеанса волос становится меньше примерно на 10–25 %.'
      },
      next: ['duration', 'pain', 'prices_laser']
    },
    duration: {
      btn: { de: 'Wie lange dauert es?', en: 'How long does it take?', ru: 'Сколько длится?' },
      kw: ['dauer', 'wie lange', 'minuten', 'long', 'minutes', 'duration', 'длит', 'минут', 'долго'],
      a: {
        de: 'Das hängt von der Zone ab: Achseln ca. 5 Minuten, Bikinizone ca. 10 Minuten, Arme ca. 10 Minuten, Beine ca. 20 Minuten. Maniküre mit Gellack dauert etwa 1 Stunde, mit Entfernung des alten Gellacks etwa 1,5 Stunden.',
        en: 'It depends on the zone: underarms about 5 minutes, bikini about 10, arms about 10, legs about 20 minutes. A gel manicure takes about 1 hour, with removal of old gel about 1.5 hours.',
        ru: 'Зависит от зоны: подмышки около 5 минут, бикини около 10, руки около 10, ноги около 20 минут. Маникюр с гель-лаком около 1 часа, со снятием старого покрытия около 1,5 часа.'
      },
      next: ['sessions', 'booking']
    },
    pain: {
      btn: { de: 'Tut es weh?', en: 'Does it hurt?', ru: 'Это больно?' },
      kw: ['schmerz', 'weh', 'tut es', 'brennt', 'angenehm', 'pain', 'hurt', 'painful', 'больн', 'боль', 'неприятн'],
      a: {
        de: 'Die meisten Kundinnen empfinden die Behandlung als <b>nahezu schmerzfrei</b>. Der moderne Diodenlaser kühlt die Haut, und die Energie wird individuell eingestellt. Danach kann die Haut kurz leicht gerötet sein.',
        en: 'Most clients find the treatment <b>almost painless</b>. The modern diode laser cools the skin and the energy is adjusted individually. The skin may be slightly red for a short time afterwards.',
        ru: 'Большинство клиенток ощущают процедуру <b>почти безболезненной</b>. Современный диодный лазер охлаждает кожу, мощность подбирается индивидуально. После процедуры возможно лёгкое покраснение.'
      },
      next: ['prep', 'after', 'safety']
    },
    prep: {
      btn: { de: 'Vorbereitung', en: 'How to prepare', ru: 'Подготовка' },
      kw: ['vorbereit', 'vorher', 'rasier', 'wachs', 'bevor', 'prepare', 'before', 'shave', 'wax', 'подготов', 'перед', 'брить', 'брей', 'воск', 'шугар'],
      a: {
        de: '<ul><li>6–12 Stunden vorher die Zone <b>rasieren</b> (nicht wachsen, epilieren oder Sugaring 3–4 Wochen vorher)</li><li>2 Wochen vorher keine Sonnenbäder und kein Solarium</li><li>3–5 Tage vorher keine aggressiven Peelings</li><li>Am Tag keine Creme und kein Deo auf der Zone</li><li>2 Wochen vorher keine Antibiotika aus der Gruppe der Tetracycline oder Fluorchinolone</li></ul>',
        en: '<ul><li><b>Shave</b> the zone 6–12 hours before (no waxing, epilating or sugaring for 3–4 weeks before)</li><li>No sunbathing or solarium for 2 weeks before</li><li>No harsh scrubs 3–5 days before</li><li>No cream or deodorant on the zone on the day</li><li>No tetracycline or fluoroquinolone antibiotics for 2 weeks before</li></ul>',
        ru: '<ul><li>За 6–12 часов <b>побрить</b> зону (без воска, эпилятора и шугаринга за 3–4 недели)</li><li>За 2 недели не загорать и не ходить в солярий</li><li>За 3–5 дней без агрессивных пилингов</li><li>В день процедуры без крема и дезодоранта на зоне</li><li>За 2 недели не принимать антибиотики группы тетрациклинов или фторхинолонов</li></ul>'
      },
      next: ['after', 'contra', 'booking']
    },
    after: {
      btn: { de: 'Pflege danach', en: 'Aftercare', ru: 'Уход после' },
      kw: ['danach', 'nachher', 'pflege', 'sonne', 'sauna', 'after', 'aftercare', 'sun', 'после', 'уход', 'солнц', 'сауна', 'баня'],
      a: {
        de: '<ul><li>2–3 Wochen keine direkte Sonne und kein Solarium, Sonnencreme mit hohem SPF</li><li>3–7 Tage keine Peelings, Säuren oder Retinoide auf der Zone</li><li>2–3 Tage keine heissen Bäder und keine Sauna</li><li>Haut nicht reiben oder kratzen, leichte Rötung ist normal</li><li>Kein Wachs zwischen den Sitzungen, nur rasieren</li></ul>',
        en: '<ul><li>No direct sun or solarium for 2–3 weeks, use high SPF</li><li>No scrubs, acids or retinoids on the zone for 3–7 days</li><li>No hot baths or sauna for 2–3 days</li><li>Do not rub or scratch, slight redness is normal</li><li>No waxing between sessions, shaving only</li></ul>',
        ru: '<ul><li>2–3 недели без прямого солнца и солярия, крем с высоким SPF</li><li>3–7 дней без пилингов, кислот и ретиноидов на зоне</li><li>2–3 дня без горячей ванны и сауны</li><li>Не тереть и не расчёсывать кожу, лёгкое покраснение нормально</li><li>Между сеансами без воска, только бритьё</li></ul>'
      },
      next: ['sessions', 'booking']
    },
    contra: {
      btn: { de: 'Kontraindikationen', en: 'Contraindications', ru: 'Противопоказания' },
      kw: ['kontraind', 'gegenanzeig', 'krank', 'diabetes', 'medikament', 'allergi', 'muttermal', 'krampfader', 'contraind', 'medication', 'illness', 'allerg', 'противопоказ', 'болезн', 'диабет', 'лекарств', 'аллерги', 'родинк', 'варикоз'],
      a: {
        de: 'Nicht möglich ist die Laser-Haarentfernung z. B. bei ansteckenden Hautkrankheiten, Krebs und Hauttumoren, Diabetes, Thrombophlebitis, dunkler Haut oder sehr tiefer Bräune, auf Tätowierungen und um die Augen. Nach Rücksprache möglich u. a. bei vielen Muttermalen, Krampfadern, Hauterkrankungen oder Neigung zu Keloiden. Unter 18 nur mit schriftlicher Zustimmung der Eltern.<br><a href="${F}">Vollständige Liste</a>',
        en: 'Laser hair removal is not possible e.g. with contagious skin diseases, cancer and skin tumours, diabetes, thrombophlebitis, dark skin or a very deep tan, on tattoos or around the eyes. Possible after consultation with e.g. many moles, varicose veins, skin conditions or a tendency to keloids. Under 18 only with written parental consent.<br><a href="${F}">Full list</a>',
        ru: 'Лазерная эпиляция невозможна, например, при заразных кожных заболеваниях, онкологии и опухолях кожи, диабете, тромбофлебите, тёмной коже или очень сильном загаре, на татуировках и вокруг глаз. После консультации возможна, например, при большом количестве родинок, варикозе, кожных заболеваниях или склонности к келоидам. До 18 лет только с письменного согласия родителей.<br><a href="${F}">Полный список</a>'
      },
      next: ['pregnant', 'tattoo', 'haircolor']
    },
    pregnant: {
      btn: { de: 'Schwangerschaft', en: 'Pregnancy', ru: 'Беременность' },
      kw: ['schwanger', 'stillzeit', 'stillen', 'pregnan', 'breastfeed', 'беремен', 'кормлен', 'кормящ', 'грудн'],
      a: {
        de: 'Während Schwangerschaft und Stillzeit wird die Laser-Haarentfernung <b>nicht empfohlen</b>. Die Haut ist empfindlicher und Hormone beeinflussen das Haarwachstum. Auch Bio-Microneedling machen wir in der Schwangerschaft vorsorglich nicht.',
        en: 'Laser hair removal is <b>not recommended</b> during pregnancy and breastfeeding. The skin is more sensitive and hormones affect hair growth. As a precaution we also do not do bio-microneedling during pregnancy.',
        ru: 'Во время беременности и кормления грудью лазерная эпиляция <b>не рекомендуется</b>. Кожа более чувствительна, а гормоны влияют на рост волос. Биомикронидлинг во время беременности мы также не делаем.'
      },
      next: ['contra', 'booking']
    },
    tattoo: {
      btn: { de: 'Tattoos', en: 'Tattoos', ru: 'Татуировки' },
      kw: ['tattoo', 'tätowier', 'тату', 'татуир'],
      a: {
        de: 'Direkt auf dem Tattoo wird nicht gelasert, sonst könnte es verblassen. Die Haut <b>rund um das Tattoo</b> kann aber behandelt werden: Das Tattoo wird vorher sorgfältig abgedeckt.',
        en: 'We do not laser directly over a tattoo, as it could fade. The skin <b>around the tattoo</b> can be treated: the tattoo is carefully covered beforehand.',
        ru: 'Прямо по татуировке лазер не применяется, иначе она может побледнеть. Кожу <b>вокруг татуировки</b> обработать можно: тату заранее тщательно закрывается.'
      },
      next: ['contra', 'prices_laser']
    },
    haircolor: {
      btn: { de: 'Helle / rote Haare', en: 'Blond / red hair', ru: 'Светлые / рыжие волосы' },
      kw: ['blond', 'helle', 'rot', 'grau', 'weiss', 'red', 'grey', 'gray', 'white', 'light hair', 'светл', 'рыж', 'сед', 'бел'],
      a: {
        de: 'Bei <b>weissen, grauen und roten</b> Haaren wirkt der Laser leider nicht, weil ihnen das dunkle Pigment Melanin fehlt, auf das der Laser zielt. Bei hellen, aber pigmentierten Haaren berät Sie Erika gerne vor Ort.',
        en: 'Unfortunately the laser does not work on <b>white, grey and red</b> hair, because it lacks the dark pigment melanin the laser targets. For light but pigmented hair, Erika will advise you in person.',
        ru: 'На <b>седых, белых и рыжих</b> волосах лазер, к сожалению, не работает: в них нет тёмного пигмента меланина, на который он действует. По светлым, но пигментированным волосам Эрика проконсультирует лично.'
      },
      next: ['sessions', 'booking']
    },
    safety: {
      btn: { de: 'Ist es sicher?', en: 'Is it safe?', ru: 'Это безопасно?' },
      kw: ['sicher', 'schädlich', 'gefährlich', 'risiko', 'strahlung', 'safe', 'harm', 'danger', 'risk', 'radiation', 'безопас', 'вредн', 'опасн', 'риск', 'излучен'],
      a: {
        de: 'Ja. Erika hat den <b>Sachkundenachweis nach V-NISSG</b> (SGMK). Der Laser wirkt nur 2–4 mm tief auf das Haarpigment, gibt nur Licht ab (keine Röntgen- oder ionisierende Strahlung) und das Gerät kühlt die Haut.',
        en: 'Yes. Erika holds the <b>Swiss V-NISSG certificate of competence</b> (SGMK). The laser only acts 2–4 mm deep on the hair pigment, emits only light (no X-ray or ionising radiation), and the device cools the skin.',
        ru: 'Да. У Эрики есть <b>сертификат по V-NISSG</b> (SGMK). Лазер действует только на пигмент волоса на глубине 2–4 мм, излучает только свет (не рентген и не ионизирующее излучение), а аппарат охлаждает кожу.'
      },
      next: ['pain', 'contra']
    },
    men: {
      btn: { de: 'Auch für Männer?', en: 'For men too?', ru: 'Для мужчин?' },
      kw: ['mann', 'männer', 'herren', 'freund', 'men', 'male', 'husband', 'мужч', 'муж', 'парн'],
      a: {
        de: 'Die Laser-Haarentfernung bieten wir <b>nur für Frauen</b> an. Gutscheine für Ihre Partnerin sind natürlich jederzeit möglich. 🎁',
        en: 'We offer laser hair removal <b>for women only</b>. A gift voucher for your partner is always possible. 🎁',
        ru: 'Лазерную эпиляцию мы делаем <b>только для женщин</b>. Подарочный сертификат для вашей спутницы можно оформить в любое время. 🎁'
      },
      next: ['voucher']
    },
    prices_nails: {
      btn: { de: 'Maniküre', en: 'Manicure', ru: 'Маникюр' },
      kw: ['manik', 'nägel', 'nagel', 'gellack', 'gel', 'shellac', 'manicure', 'nail', 'маник', 'ногт', 'гель', 'шеллак', 'покрыт'],
      a: {
        de: '💅 <b>Nägel</b><ul><li>Maniküre mit Gellack inkl. Design: 90 CHF (ca. 1 Stunde)</li><li>Entfernung Gellack + Maniküre mit neuem Gellack inkl. Design: 100 CHF (ca. 1,5 Stunden)</li></ul>',
        en: '💅 <b>Nails</b><ul><li>Gel manicure incl. design: 90 CHF (about 1 hour)</li><li>Gel removal + manicure with new gel incl. design: 100 CHF (about 1.5 hours)</li></ul>',
        ru: '💅 <b>Ногти</b><ul><li>Маникюр с гель-лаком и дизайном: 90 CHF (около 1 часа)</li><li>Снятие гель-лака + маникюр с новым покрытием и дизайном: 100 CHF (около 1,5 часа)</li></ul>'
      },
      actions: ['wa'],
      next: ['booking', 'voucher']
    },
    prices_bio: {
      btn: { de: 'Bio-Microneedling', en: 'Bio-microneedling', ru: 'Биомикронидлинг' },
      kw: ['microneedl', 'needling', 'biopeel', 'gesicht', 'haut', 'poren', 'falten', 'akne', 'face', 'skin', 'pores', 'wrinkle', 'acne', 'лицо', 'лица', 'кож', 'пор', 'морщин', 'акне', 'микронидл', 'биопил'],
      a: {
        de: `✨ <b>Bio-Microneedling BiopeelX</b>: Feine natürliche Spikulen aus Meeresschwämmen werden mit einem Pflege-Liquid sanft einmassiert, ganz ohne Nadeln. Das Hautbild wirkt feiner, glatter und frischer.<ul><li>Premium (grün) für ölige Haut, Poren, Unreinheiten: 120 CHF</li><li>Blue Series (blau) für empfindliche, trockene, fahle Haut: 140 CHF</li></ul>Kur: 4 Termine im Wochenabstand, danach 1× pro Monat. Leichte Rötung bis 3 Tage ist normal. Nicht bei Allergie gegen Meeresbestandteile oder in der Schwangerschaft.<br><a href="${B}">Mehr dazu</a>`,
        en: `✨ <b>Bio-microneedling BiopeelX</b>: fine natural sea-sponge spicules are gently massaged into the skin with a care liquid, no needles at all. The skin looks finer, smoother and fresher.<ul><li>Premium (green) for oily skin, pores, blemishes: 120 CHF</li><li>Blue Series (blue) for sensitive, dry, dull skin: 140 CHF</li></ul>Course: 4 sessions one week apart, then once a month. Slight redness for up to 3 days is normal. Not with an allergy to marine ingredients or during pregnancy.<br><a href="${B}">Learn more</a>`,
        ru: `✨ <b>Биомикронидлинг BiopeelX</b>: мелкие натуральные спикулы морской губки с ухаживающей жидкостью мягко втираются в кожу, без игл. Кожа выглядит ровнее, глаже и свежее.<ul><li>Premium (зелёная серия) для жирной кожи, пор, высыпаний: 120 CHF</li><li>Blue Series (синяя серия) для чувствительной, сухой, тусклой кожи: 140 CHF</li></ul>Курс: 4 процедуры раз в неделю, затем 1 раз в месяц. Лёгкое покраснение до 3 дней нормально. Нельзя при аллергии на морские компоненты и во время беременности.<br><a href="${B}">Подробнее</a>`
      },
      actions: ['wa'],
      next: ['prices_hydra', 'prices_laser']
    },
    prices_hydra: {
      btn: { de: 'Aqua Peel', en: 'Aqua Peel', ru: 'Aqua Peel' },
      kw: ['hydra', 'hydro', 'facial', 'aqua', 'peel', 'аква', 'пилинг', 'tiefenreinigung', 'mitesser', 'feuchtigkeit', 'blackhead', 'moistur', 'гидро', 'фейшл', 'чистк', 'черн', 'увлажн'],
      a: {
        de: `💧 <b>Aqua Peel HydraVisoX</b>: Tiefenreinigung mit Wasser und sanftem Vakuum (Aqua Peel), danach Pflege mit Ultraschall, Radiofrequenz oder Micro Lift. Für Poren, Mitesser, müde oder trockene Haut, ohne Ausfallzeit.<ul><li>Preis: 150 CHF pro Behandlung</li></ul>Kur: 4–6 Behandlungen alle 2–4 Wochen, danach 1× pro Monat.<br><a href="${H}">Mehr dazu</a>`,
        en: `💧 <b>Aqua Peel HydraVisoX</b>: deep cleansing with water and gentle vacuum (Aqua Peel), then care with ultrasound, radio frequency or micro lift. For pores, blackheads, tired or dry skin, no downtime.<ul><li>Price: 150 CHF per treatment</li></ul>Course: 4–6 treatments every 2–4 weeks, then once a month.<br><a href="${H}">Learn more</a>`,
        ru: `💧 <b>Aqua Peel HydraVisoX</b>: глубокое очищение водой и мягким вакуумом (Aqua Peel), затем уход ультразвуком, радиочастотой или микролифтингом. Для пор, чёрных точек, уставшей или сухой кожи, без восстановления.<ul><li>Цена: 150 CHF за процедуру</li></ul>Курс: 4–6 процедур каждые 2–4 недели, затем 1 раз в месяц.<br><a href="${H}">Подробнее</a>`
      },
      actions: ['wa'],
      next: ['prices_bio', 'prices_laser']
    },
    voucher: {
      btn: { de: 'Gutschein', en: 'Gift voucher', ru: 'Подарочный сертификат' },
      kw: ['gutschein', 'geschenk', 'schenken', 'voucher', 'gift', 'present', 'сертификат', 'подар', 'ваучер'],
      a: {
        de: '🎁 <b>Gutscheine</b> gibt es mit frei wählbarem Betrag oder für eine bestimmte Behandlung, als schöne Karte zum Abholen oder digital. Ideal zu Weihnachten! Bestellung per WhatsApp.',
        en: '🎁 <b>Gift vouchers</b> are available for any amount or a specific treatment, as a nice card to pick up or digitally. Perfect for Christmas! Order via WhatsApp.',
        ru: '🎁 <b>Подарочные сертификаты</b> на любую сумму или на определённую процедуру, красивой открыткой или в электронном виде. Отличный подарок на Рождество! Заказ через WhatsApp.'
      },
      actions: ['wa'],
      next: ['xmas', 'prices_laser']
    },
    greet: {
      btn: { de: 'Hallo', en: 'Hello', ru: 'Привет' },
      kw: ['hallo', 'hi', 'hey', 'grüezi', 'guten tag', 'hello', 'good morning', 'привет', 'здравств', 'добрый'],
      a: {
        de: 'Hallo! 😊 Fragen Sie mich einfach, zum Beispiel nach Preisen, Ablauf oder einem Termin.',
        en: "Hello! 😊 Just ask me, for example about prices, the treatment or booking.",
        ru: 'Здравствуйте! 😊 Спрашивайте, например, о ценах, процедуре или записи.'
      },
      next: start0
    },
    thanks: {
      btn: { de: 'Danke', en: 'Thanks', ru: 'Спасибо' },
      kw: ['danke', 'merci', 'thank', 'спасибо', 'благодар'],
      a: {
        de: 'Sehr gerne! 😊 Wir freuen uns auf Ihren Besuch bei Erika.',
        en: "You're welcome! 😊 We look forward to seeing you at Erika's.",
        ru: 'Пожалуйста! 😊 Будем рады видеть вас у Эрики.'
      },
      actions: ['book'],
      next: start0
    },
    contact: {
      btn: { de: 'Kontakt', en: 'Contact', ru: 'Контакты' },
      kw: ['kontakt', 'telefon', 'nummer', 'anrufen', 'whatsapp', 'mail', 'erika', 'mensch', 'contact', 'phone', 'call', 'human', 'контакт', 'телефон', 'номер', 'позвон', 'почт', 'эрик', 'человек'],
      a: {
        de: 'Sie erreichen Erika per WhatsApp oder Telefon <a href="tel:+41782235962">078 223 59 62</a> und per E-Mail <a href="mailto:info@erikas-beautyloft.ch">info@erikas-beautyloft.ch</a>.',
        en: 'You can reach Erika on WhatsApp or by phone at <a href="tel:+41782235962">+41 78 223 59 62</a> and by email at <a href="mailto:info@erikas-beautyloft.ch">info@erikas-beautyloft.ch</a>.',
        ru: 'Связаться с Эрикой можно через WhatsApp или по телефону <a href="tel:+41782235962">+41 78 223 59 62</a>, а также по почте <a href="mailto:info@erikas-beautyloft.ch">info@erikas-beautyloft.ch</a>.'
      },
      actions: ['wa', 'call'],
      next: ['hours', 'location']
    }
  };
  const start = ['prices_laser', 'xmas', 'booking', 'sessions', 'prices_bio', 'prices_nails', 'hours', 'location'].filter(k => k !== 'xmas' || xmasActive);
  const menu = ['prices_laser', 'prices_nails', 'prices_bio', 'prices_hydra', 'booking', 'sessions', 'pain', 'prep', 'after', 'contra', 'pregnant', 'tattoo', 'haircolor', 'safety', 'duration', 'voucher', 'hours', 'location', 'contact'];

  // Aussehen
  const css = `
.chat-fab{position:fixed;right:18px;bottom:18px;z-index:61;display:flex;align-items:center;gap:10px;padding:0 18px 0 6px;height:56px;border:0;border-radius:30px;background:#fff;color:#242424;font:600 13px/1.2 var(--font,Arial,sans-serif);letter-spacing:.3px;box-shadow:0 8px 26px rgba(0,0,0,.22);cursor:pointer;animation:chat-in .5s ease both 1.4s;transition:transform .2s}
.chat-fab:hover{transform:translateY(-2px)}
.chat-fab .chat-av{width:44px;height:44px}
.chat-fab .chat-dot{position:absolute;left:40px;top:6px;width:11px;height:11px;border-radius:50%;background:#25d366;border:2px solid #fff}
.chat-av{flex:0 0 auto;display:grid;place-items:center;border-radius:50%;background:linear-gradient(135deg,#d9b25a,#bb8509 60%,#8a6106);color:#fff;font:400 20px/1 Georgia,serif;letter-spacing:0}
.chat-open .chat-fab{display:none}
.chat-box{position:fixed;right:18px;bottom:18px;z-index:9995;width:380px;max-width:calc(100vw - 24px);height:600px;max-height:calc(100vh - 36px);display:flex;flex-direction:column;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 18px 60px rgba(0,0,0,.28);font-family:var(--font,Arial,sans-serif);color:#242424;opacity:0;transform:translateY(16px) scale(.97);transform-origin:bottom right;pointer-events:none;transition:opacity .25s,transform .25s}
.chat-open .chat-box{opacity:1;transform:none;pointer-events:auto}
.chat-head{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 16px;background:linear-gradient(135deg,#2c2420,#4a3a2c);color:#fff}
.chat-head .chat-av{width:44px;height:44px;box-shadow:0 0 0 2px rgba(242,201,76,.5)}
.chat-head b{display:block;font-size:16px;font-weight:600;letter-spacing:.4px}
.chat-head small{display:flex;align-items:center;gap:6px;font-size:11.5px;opacity:.85;margin-top:3px}
.chat-head small::before{content:"";width:7px;height:7px;border-radius:50%;background:#25d366}
.chat-x{margin-left:auto;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:none;color:#fff;font-size:22px;line-height:1;cursor:pointer}
.chat-x:hover{background:rgba(255,255,255,.12)}
.chat-fest{padding:7px 16px;background:linear-gradient(90deg,#7d1325,#b31f37);color:#f7dc8a;font:italic 600 13px/1.3 Georgia,serif;letter-spacing:.3px}
.chat-fest::before{content:"✦ "}
.chat-log{flex:1;overflow-y:auto;padding:16px 14px 8px;background:#f6f1ed;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.chat-msg{max-width:88%;padding:11px 14px;border-radius:16px;font-size:13.5px;line-height:1.5;letter-spacing:.15px;animation:chat-pop .25s ease both}
.chat-msg.bot{align-self:flex-start;background:#fff;border-bottom-left-radius:5px;box-shadow:0 1px 3px rgba(0,0,0,.06)}
.chat-msg.me{align-self:flex-end;background:#bb8509;color:#fff;border-bottom-right-radius:5px}
.chat-msg ul{margin:6px 0;padding-left:18px}
.chat-msg li{margin:2px 0}
.chat-msg a{color:#9a6c06;text-decoration:underline;font-weight:600}
.chat-typing{align-self:flex-start;display:flex;gap:4px;padding:14px 16px;background:#fff;border-radius:16px;border-bottom-left-radius:5px}
.chat-typing i{width:6px;height:6px;border-radius:50%;background:#bb8509;opacity:.4;animation:chat-dot 1s infinite}
.chat-typing i:nth-child(2){animation-delay:.15s}.chat-typing i:nth-child(3){animation-delay:.3s}
.chat-acts,.chat-chips{display:flex;flex-wrap:wrap;gap:7px;align-self:stretch}
.chat-acts a,.chat-acts button{display:inline-flex;align-items:center;gap:7px;padding:9px 14px;border-radius:22px;border:0;background:#25d366;color:#fff;font:600 12.5px/1.2 var(--font,Arial,sans-serif);cursor:pointer;text-decoration:none}
.chat-acts .alt{background:#2c2420}
.chat-acts svg{width:16px;height:16px;fill:#fff}
.chat-chips button{padding:8px 13px;border-radius:20px;border:1px solid rgba(187,133,9,.55);background:#fff;color:#7a5604;font:500 12.5px/1.2 var(--font,Arial,sans-serif);cursor:pointer;transition:background .15s,color .15s}
.chat-chips button:hover{background:#bb8509;color:#fff}
.chat-chips button.more{border-style:dashed;color:#6b6460}
.chat-form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #eee3d9;background:#fff}
.chat-form input{flex:1;min-width:0;height:44px;padding:0 16px;border:1px solid #ddd3cb;border-radius:22px;font:14px var(--font,Arial,sans-serif);color:#242424;outline:none}
.chat-form input:focus{border-color:#bb8509}
.chat-form button{flex:0 0 44px;height:44px;border-radius:50%;border:0;background:#bb8509;cursor:pointer;display:grid;place-items:center}
.chat-form button svg{width:18px;height:18px;fill:#fff}
.chat-note{padding:0 14px 9px;background:#fff;font-size:10.5px;color:#8c8580;text-align:center}
@keyframes chat-in{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
@keyframes chat-pop{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes chat-dot{50%{opacity:1;transform:translateY(-3px)}}
@media (max-width:1000px){.chat-fab{right:22px;bottom:90px;height:50px;padding:0;width:50px;justify-content:center}.chat-fab .chat-av{width:50px;height:50px}.chat-fab .chat-dot{left:auto;right:1px;top:1px}.chat-fab .chat-lbl{display:none}}
@media (max-width:560px){.chat-box{right:0;bottom:0;width:100vw;max-width:100vw;height:100%;max-height:100%;border-radius:0}.chat-open{overflow:hidden}}
@media (prefers-reduced-motion:reduce){.chat-fab,.chat-msg{animation:none}}`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  const waIcon = '<svg viewBox="0 0 32 32"><path d="M16 3C9 3 3.4 8.6 3.4 15.5c0 2.4.7 4.7 1.9 6.7L3 29l7-2.2c1.9 1 4 1.6 6.1 1.6 7 0 12.6-5.6 12.6-12.5S23 3 16 3zm5.8 15.1c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.6-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>';
  const telIcon = '<svg viewBox="0 0 24 24"><path d="M6.5 3.5l3 .5 1.2 3.6-2 1.4a11 11 0 0 0 6.3 6.3l1.4-2 3.6 1.2.5 3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/></svg>';

  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'chat-fab';
  fab.setAttribute('aria-label', ui.fab);
  fab.innerHTML = '<span class="chat-av" aria-hidden="true">E</span><span class="chat-dot" aria-hidden="true"></span><span class="chat-lbl"></span>';
  fab.querySelector('.chat-lbl').textContent = ui.fab;

  const box = document.createElement('section');
  box.className = 'chat-box';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', ui.name);
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = `<div class="chat-head"><span class="chat-av" aria-hidden="true">E</span><div><b></b><small></small></div><button type="button" class="chat-x">×</button></div>
${festive ? '<div class="chat-fest"></div>' : ''}<div class="chat-log" aria-live="polite"></div>
<form class="chat-form"><input type="text" autocomplete="off" maxlength="300"><button type="submit"><svg viewBox="0 0 24 24"><path d="M3 20.5l18-8.5L3 3.5v6.6l12.5 1.9L3 13.9z"/></svg></button></form><div class="chat-note"></div>`;
  box.querySelector('.chat-head b').textContent = ui.name;
  box.querySelector('.chat-head small').textContent = ui.sub;
  box.querySelector('.chat-x').setAttribute('aria-label', ui.close);
  if (festive) box.querySelector('.chat-fest').textContent = ui.fest;
  box.querySelector('.chat-form input').placeholder = ui.ph;
  box.querySelector('.chat-form input').setAttribute('aria-label', ui.ph);
  box.querySelector('.chat-form button').setAttribute('aria-label', ui.send);
  box.querySelector('.chat-note').textContent = ui.note;
  document.body.append(fab, box);

  const log = box.querySelector('.chat-log');
  const form = box.querySelector('.chat-form');
  const input = form.querySelector('input');
  const track = (name, p) => { try { if (typeof window.gtag === 'function') window.gtag('event', name, p || {}); } catch (e) {} };
  const scroll = () => { log.scrollTop = log.scrollHeight; };
  const add = (cls, html, text) => {
    const m = document.createElement('div');
    m.className = 'chat-msg ' + cls;
    if (text) m.textContent = text; else m.innerHTML = html;
    log.appendChild(m); scroll();
    return m;
  };
  const waLink = q => `https://wa.me/${phone}?text=${encodeURIComponent(ui.waText + (q || ''))}`;
  const actions = (list, q) => {
    const d = document.createElement('div');
    d.className = 'chat-acts';
    list.forEach(a => {
      let el;
      if (a === 'book') {
        el = document.createElement('button'); el.type = 'button';
        el.innerHTML = waIcon + '<span></span>'; el.querySelector('span').textContent = ui.book;
        el.addEventListener('click', () => {
          // öffnet das bestehende Buchungsfenster (Zonen auswählen → WhatsApp)
          const b = document.querySelector('a[href^="https://wa.me/"][href*="?text="]:not(.wa-go)');
          close();
          if (b) b.click(); else window.open(waLink(''), '_blank', 'noopener');
          track('chat_booking');
        });
      } else if (a === 'call') {
        el = document.createElement('a'); el.href = 'tel:+41782235962'; el.className = 'alt';
        el.innerHTML = telIcon + '<span></span>'; el.querySelector('span').textContent = ui.call;
      } else {
        el = document.createElement('a'); el.href = waLink(q); el.target = '_blank'; el.rel = 'noopener';
        el.className = 'wa-go'; // zählt in ads.js als WhatsApp-Kontakt
        el.innerHTML = waIcon + '<span></span>'; el.querySelector('span').textContent = ui.wa;
      }
      d.appendChild(el);
    });
    log.appendChild(d); scroll();
  };
  const chips = (keys, withMore) => {
    const d = document.createElement('div');
    d.className = 'chat-chips';
    keys.forEach(k => {
      const b = document.createElement('button'); b.type = 'button';
      b.textContent = topics[k].btn[lang];
      b.addEventListener('click', () => { d.remove(); ask(topics[k].btn[lang], k); });
      d.appendChild(b);
    });
    if (withMore) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'more';
      b.textContent = ui.more;
      b.addEventListener('click', () => { d.remove(); chips(menu, false); });
      d.appendChild(b);
    }
    log.appendChild(d); scroll();
  };
  const clearChips = () => log.querySelectorAll('.chat-chips').forEach(c => c.remove());

  // Freitext → Thema: Stichwörter zählen, längere Treffer zählen mehr
  const norm = s => ' ' + s.toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}%? ]+/gu, ' ').replace(/\s+/g, ' ') + ' ';
  const match = q => {
    const t = norm(q);
    let best = null, score = 0;
    Object.keys(topics).forEach(k => {
      let s = 0;
      topics[k].kw.forEach(w => {
        const ww = w.toLowerCase().replace(/ё/g, 'е');
        const hit = ww.length <= 4 ? new RegExp('(^|\\s)' + ww.replace(/[?%]/g, '\\$&')).test(t) : t.includes(ww);
        if (hit) s += 1 + ww.length / 10;
      });
      if (s > score) { score = s; best = k; }
    });
    // Laser-Preis vs. Nägel/Bio: Preisfrage mit Nägeln oder Gesicht → dorthin
    if (best === 'prices_laser') {
      if (/manik|nägel|nagel|gel|nail|маник|ногт/.test(t)) best = 'prices_nails';
      else if (/hydra|hydro|facial|aqua|гидро|фейшл/.test(t)) best = 'prices_hydra';
      else if (/needl|biopeel|gesicht|face|лиц|микронид/.test(t)) best = 'prices_bio';
    }
    return best;
  };

  let busy = false;
  const reply = (k, q) => {
    const typing = document.createElement('div');
    typing.className = 'chat-typing'; typing.innerHTML = '<i></i><i></i><i></i>';
    log.appendChild(typing); scroll();
    busy = true;
    setTimeout(() => {
      typing.remove(); busy = false;
      if (k) {
        const tp = topics[k];
        add('bot', tp.a[lang]);
        if (tp.actions) actions(tp.actions, q);
        chips(tp.next, true);
        track('chat_answer', { topic: k });
      } else {
        add('bot', ui.miss);
        actions(['wa', 'call'], q);
        chips(start.slice(0, 4), true);
        track('chat_unanswered');
      }
    }, 550);
  };
  const ask = (q, k) => {
    if (busy) return;
    clearChips();
    add('me', '', q);
    reply(k || match(q), k ? '' : q);
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    ask(q);
  });

  let started = false;
  const open = () => {
    document.documentElement.classList.add('chat-open');
    box.setAttribute('aria-hidden', 'false');
    if (!started) {
      started = true;
      add('bot', '', ui.hello);
      chips(start, true);
      track('chat_open');
    }
    if (matchMedia('(min-width: 561px)').matches) setTimeout(() => input.focus(), 250);
  };
  const close = () => {
    document.documentElement.classList.remove('chat-open');
    box.setAttribute('aria-hidden', 'true');
  };
  fab.addEventListener('click', open);
  box.querySelector('.chat-x').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.documentElement.classList.contains('chat-open')) close(); });
})();
