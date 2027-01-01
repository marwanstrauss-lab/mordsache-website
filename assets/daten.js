/* ============================================================
   MORDSACHE – alle Inhalte der Landingpage an EINER Stelle.
   Neue Folge? Einfach oben in FOLGEN einen Eintrag ergänzen.
   Leere Links ("") werden automatisch als "bald" angezeigt.
   ============================================================ */

const SEITE = {
  email: "kontakt@mordsachepodcast.de",
  rss: "https://anchor.fm/s/11b8ddd78/podcast/rss", // RSS-Feed des Podcasts (für Suchmaschinen)
  naechsteAkte: "",        // z. B. "Freitag, 9. Januar" – leer = allgemeiner Text
  // Newsletter: Adresse aus dem Formular-Code von Brevo (https://….sibforms.com/serve/…). Leer = Anmeldeknopf gesperrt.
  // Danach seo_bauen.py laufen lassen.
  newsletter: { aktion: "https://e632b398.sibforms.com/serve/MUIFACxhXh2D5dMKky-FEhoLl3leIKOVLEoGXNqsFkahgILFiaarcV_AUmkuGlQes3d3hfGfEdyN2dFgWDJ8UIFJR2UD_6RcJbohAEPHbtxJLQLpM7mvUlDMbU5etx5t6mc3zttFZ8zdClJzJp2zdjnX7nlfWeK_nNmjLvXicf7AbbQYdNbU4EAeeiV9C_rYJLqUVKywqtIaexBTAw==" },
};

const KANAELE = [
  { name: "Instagram",      handle: "@mordsache",          url: "https://www.instagram.com/mordsache/", icon: "insta" },
  { name: "TikTok",         handle: "@mordsache",          url: "https://www.tiktok.com/@mordsache",    icon: "tiktok" },
  { name: "YouTube",        handle: "Folgen hören",        url: "https://www.youtube.com/playlist?list=PLLVXhDW01w8A", icon: "youtube",
    kanal: "https://www.youtube.com/@mordsachepodcast" },  // kanal = Adresse des Kanals (für Suchmaschinen)
  { name: "Spotify",        handle: "Folgen hören",        url: "https://open.spotify.com/show/0ABCPoImMZ1cCyI8AkstCi", icon: "spotify" },
  { name: "Apple Podcasts", handle: "Folgen hören",        url: "https://podcasts.apple.com/de/podcast/mordsache/id6852833051", icon: "apple" },
  { name: "Amazon Music",   handle: "Folgen hören",        url: "https://music.amazon.de/podcasts/b7c3cd85-62aa-4fef-a159-5fe7dc4ca4f1", icon: "amazonmusic" },
];

/* Neueste Folge zuerst. Status "geplant" zeigt eine versiegelte Akte. */
const FOLGEN = [
  {
    nr: "005", status: "geplant", titel: "Akte in Vorbereitung",
  },
  {
    nr: "004",
    status: "online",
    seite: "folgen/004-der-grosse-bruder/",
    datum: "2027-01-01",               // Erscheinungsdatum JJJJ-MM-TT, sobald online
    titel: "Der große Bruder",
    untertitel: "Ein Kriminalfall aus Warendorf im Münsterland",
    ort: "Warendorf",
    bild: "assets/img/folge_004.jpg",
    teaser: "An einem Mittwochmorgen im November 2022 fehlt eine junge Krankenpflegerin bei der Frühschicht. Ihre Mutter wartet auf eine Nachricht.",
    text: "Ein Mittwochmorgen im November 2022, kurz nach sechs. In einem Krankenhaus im Münsterland beginnt die Frühschicht, und eine fehlt. Nele ist zuverlässig, sie kommt nie zu spät, ohne sich zu melden. Die Geschichte dahinter beginnt gut drei Jahre früher, in der Ausbildung, mit einer Mitfahrgelegenheit und einer engen Freundschaft.",
    warnung: "Inhaltswarnung: Mord, schwere sexuelle Gewalt, Stalking, psychischer Druck. Suizid wird kurz erwähnt.",
    links: { spotify: "https://open.spotify.com/show/0ABCPoImMZ1cCyI8AkstCi", apple: "https://podcasts.apple.com/de/podcast/der-gro%C3%9Fe-bruder/id6852833051?i=1000810374843", youtube: "https://www.youtube.com/playlist?list=PLLVXhDW01w8A", instagram: "https://www.instagram.com/mordsache/" },
    quellen: [
      "Landgericht Münster, Urteil vom 31.05.2023, Az. 2 Ks-30 Js 831/22-3/23 (anonymisiert) | https://nrwe.justiz.nrw.de/lgs/muenster/lg_muenster/j2023/2_Ks_30_Js_831_22_3_23_Urteil_20230531.html",
      "Bundesgerichtshof, Pressemitteilung 52/2024 | https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2024/2024052.html",
      "WDR, Lokalzeit MordOrte, Folge 151 (25.11.2024)",
      "Die Glocke: Berichte von November 2022 bis November 2026",
    ],
    hinweis: "Einige Namen in dieser Akte habe ich geändert. Die vollständige Quellenliste steht auf der Seite zur Folge.",
  },
  {
    nr: "003",
    status: "online",
    seite: "folgen/003-fuenfzig-meter/",
    datum: "2026-12-27",               // Erscheinungsdatum JJJJ-MM-TT, sobald online
    titel: "Fünfzig Meter",
    untertitel: "Ein Kriminalfall aus Rickenbach im Hotzenwald",
    ort: "Rickenbach (Hotzenwald)",
    bild: "assets/img/folge_003.jpg",
    teaser: "Kurz vor Heiligabend 2023 haben im Schwarzwald zwei Häuser Licht, fünfzig Meter auseinander. Ein paar Tage später fehlt ein Mann.",
    text: "Ein Samstagabend im Dezember 2023, oben im Hotzenwald. In der Hütte feiert eine große Familie. Im Haus nebenan wohnt Samir, allein. Ein paar Tage später ist er verschwunden, und es dauert, bis es jemand merkt. Der Fall wird gerade neu verhandelt, deshalb endet diese Folge offen.",
    warnung: "Inhaltswarnung: tödliche Gewalt, Umgang mit einem Leichnam, Rassismus. Empfohlen ab 16 Jahren.",
    links: { spotify: "https://open.spotify.com/episode/2tG3OfvFqBPtP7Us2S9xPX", apple: "https://podcasts.apple.com/de/podcast/f%C3%BCnfzig-meter/id6852833051?i=1000809641517", youtube: "https://www.youtube.com/watch?v=RP3yM4iDr3U", instagram: "https://www.instagram.com/mordsache/" },
    quellen: [
      "Bundesgerichtshof, Urteil vom 13.01.2026, Az. 1 StR 216/25 | https://ra.de/bgh/1-str-216-25-2026-01-13",
      "Bundesgerichtshof, Pressemitteilung 7/2026 | https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2026/2026007.html",
      "Legal Tribune Online: Bericht zur Entscheidung (Januar 2026) | https://www.lto.de/recht/nachrichten/n/1str21625-bgh-erfolgreiche-revision-zerstueckelte-leiche-rhein-rassismus-lg-waldshut-tiengen",
      "Stuttgarter Zeitung: Gespräch mit der Schwester (18.12.2026)",
      "taz, Heike Kleffner: Bericht zum neuen Prozess (20.12.2026)",
    ],
    hinweis: "Einige Namen in dieser Akte habe ich geändert. Das Verfahren läuft noch, für den Angeklagten gilt die Unschuldsvermutung. Die vollständige Quellenliste steht auf der Seite zur Folge.",
  },
  {
    nr: "002",
    status: "online",
    seite: "folgen/002-such-nicht-nach-mir/",
    datum: "2026-12-27",               // Erscheinungsdatum JJJJ-MM-TT, sobald online
    titel: "Such nicht nach mir",
    untertitel: "Ein Kriminalfall aus Mainz und Wiesbaden",
    ort: "Mainz und Wiesbaden",
    bild: "assets/img/folge_002.jpg",
    teaser: "Im Mai 2018 kommt eine 14-Jährige nicht nach Hause. Dann bekommt ihre Mutter eine Nachricht, die sie stutzig macht.",
    text: "Lea ist vierzehn und hat in Wiesbaden endlich Freunde gefunden. An einem Dienstagabend im Mai 2018 ruft sie noch zweimal zu Hause an. Am nächsten Tag steht auf dem Handy ihrer Mutter: Mama, such nicht nach mir. Aber Irina weiß, wie ihre Tochter schreibt. Und so schreibt sie nicht.",
    warnung: "Inhaltswarnung: sexualisierte Gewalt und Tötung einer Jugendlichen, Gewalt und Kontrolle in einer Beziehung, sexualisierte Gewalt gegen ein Kind (nur erwähnt), Trauer einer Mutter. Empfohlen ab 18 Jahren.",
    links: { spotify: "https://open.spotify.com/episode/6xV4zYhk0QZw7VR72l3VVH", apple: "https://podcasts.apple.com/de/podcast/such-nicht-nach-mir/id6852833051?i=1000809641408", youtube: "https://www.youtube.com/playlist?list=PLLVXhDW01w8A", instagram: "https://www.instagram.com/mordsache/" },
    quellen: [
      "SPIEGEL, Julia Jüttner: „Es waren ihre ersten richtigen Freunde“ (30.04.2019) | https://www.spiegel.de/panorama/justiz/a-1265200.html",
      "SPIEGEL, Arno Frank: „Noch lange gefährlich“ (Urteilsbegründung, 10.07.2019) | https://www.spiegel.de/panorama/justiz/ali-b-in-wiesbaden-wie-der-richter-das-urteil-im-mordfall-susanna-begruendet-a-1276720.html",
      "taz: Bericht zum Urteil (10.07.2019) | https://taz.de/!5611424/",
      "Bundesgerichtshof, Beschluss vom 28.04.2020, Az. 2 StR 25/20 (nach beck-aktuell, 12.05.2020)",
      "Rebecca Gulowski: Peer Disclosure nach sexualisierter Peer-Gewalt, FORUM Sexualaufklärung 1/2025, S. 69–74 | https://www.sexualaufklaerung.de/fileadmin/user_upload/02_FORUM/FORUM_deutsch/2025/Ausgabe_1/Forum_2025-1_Beitrag_10_peer-disclosure.pdf",
    ],
    hinweis: "Einige Namen in dieser Akte habe ich geändert. Die vollständige Quellenliste steht auf der Seite zur Folge.",
  },
  {
    nr: "001",
    status: "online",
    seite: "folgen/001-was-das-dorf-erzaehlt/",   // eigene Folgenseite (für Google)
    datum: "2026-12-27",               // Erscheinungsdatum JJJJ-MM-TT, sobald online
    titel: "Was das Dorf erzählt",
    untertitel: "Ein Kriminalfall aus Neuburg an der Donau",
    ort: "Neuburg a. d. Donau",
    bild: "assets/img/folge_001.jpg",
    teaser: "Ein Bauer fährt nach einem Abend im Wirtshaus los, danach verliert sich seine Spur. Im Dorf beginnt das Gerede.",
    text: "Oktober 2001: Ein Landwirt aus Neuburg an der Donau fährt nach einem Abend im Wirtshaus los. Danach verliert sich seine Spur. Im Dorf wird geredet, über ihn und über seine Familie auf dem Hof. Und dieses Gerede bleibt nicht folgenlos. Eine Geschichte darüber, wie aus Gerüchten Gewissheiten werden können.",
    warnung: "Inhaltswarnung: ungeklärter Todesfall, ausführlich geschilderte (falsche) Tatgeständnisse mit Gewalt, Vorwürfe sexualisierter Gewalt in der Familie, Umgang der Justiz mit Menschen mit geistiger Beeinträchtigung.",
    links: { spotify: "https://open.spotify.com/episode/0m8PgWVycpR7tbiW5oj3kX", apple: "https://podcasts.apple.com/de/podcast/was-das-dorf-erz%C3%A4hlt/id6852833051?i=1000809641429", youtube: "https://www.youtube.com/watch?v=HA4oGSdrpFw", instagram: "https://www.instagram.com/mordsache/" },
    quellen: [
      "SPIEGEL, Julia Jüttner: Bauer Rudi, ein grausiger Mord und das falsche Geständnis (16.06.2009) | https://www.spiegel.de/panorama/justiz/bayern-bauer-rudi-ein-grausiger-mord-und-das-falsche-gestaendnis-a-630648.html",
      "SPIEGEL, Gisela Friedrichsen: „Man brauchte Geständnisse“ (24.02.2011) | https://www.spiegel.de/panorama/justiz/getoeteter-bauer-man-brauchte-gestaendnisse-a-747535.html",
      "SPIEGEL, Julia Jüttner: Polizeivideos belegen Manipulation der Aussagen (19.03.2012) | https://www.spiegel.de/panorama/justiz/wie-die-polizei-im-fall-rudi-rupp-die-verdaechtigen-unter-druck-setzte-a-822276.html",
      "SPIEGEL, Julia Jüttner: Das Rätsel des Rudolf Rupp (20.10.2010) | https://www.spiegel.de/panorama/justiz/getoeteter-bauer-das-raetsel-des-rudolf-rupp-a-724080.html",
      "Süddeutsche Zeitung, Hans Holzhaider: Erst lange Haftstrafen, jetzt Freisprüche (25.02.2011) | https://www.sueddeutsche.de/bayern/mysterioeser-todesfall-erst-lange-haftstrafen-jetzt-freisprueche-1.1065066",
      "Süddeutsche Zeitung, Hans Holzhaider: Absonderlichkeiten aus der Verhörstube (18.12.2012) | https://www.sueddeutsche.de/bayern/methoden-der-polizei-absonderlichkeiten-aus-der-verhoerstube-1.1554051",
      "SWR: Tote lügen nicht – Das blutige Geheimnis um Bauer Rupp, Doku-Serie (2023, ARD Mediathek) | https://www.ardmediathek.de/serie/tote-luegen-nicht-das-blutige-geheimnis-um-bauer-rupp/staffel-1/Y3JpZDovL3N3ci5kZS9zZGIvc3RJZC8xODQw/1",
      "Cornelius Nestler: Bauer Rupp Reloaded, ZIS 11/2014, S. 594–602 | https://www.zis-online.com/dat/artikel/2014_11_869.pdf",
      "beck-aktuell, Ernst Reuß: Wenn die Justiz versagt: Der verschwundene Bauer (20.02.2026) | https://www.beck-aktuell.de/heute-im-recht/rechtsgeschehen/bauer-rupp-justiz-versagen-gestaendnisse-unschuldig-haft-entschaedigung-2026-02-20",
      "OLG München, Beschluss vom 09.03.2010, Az. 3 Ws 109/10 bis 3 Ws 112/10 (Wiederaufnahme)",
      "EGMR, Entscheidung vom 17.11.2015, Rupp v. Germany, Nr. 60879/12, 60889/12, 60893/12",
      "Renate Volbert: Falsche Geständnisse, Forensische Psychiatrie, Psychologie, Kriminologie 7 (2013), S. 230–239",
      "Saul M. Kassin: False confessions, WIREs Cognitive Science (2017), e1439",
    ],
    hinweis: "Einige Namen in dieser Akte habe ich geändert. Die vollständige Quellenliste steht in der Folgenbeschreibung.",
  },
];
