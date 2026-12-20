/* ============================================================
   MORDSACHE – alle Inhalte der Landingpage an EINER Stelle.
   Neue Folge? Einfach oben in FOLGEN einen Eintrag ergänzen.
   Leere Links ("") werden automatisch als "bald" angezeigt.
   ============================================================ */

const SEITE = {
  email: "kontakt@mordsachepodcast.de",
  naechsteAkte: "",        // z. B. "Freitag, 9. Januar" – leer = allgemeiner Text
};

const KANAELE = [
  { name: "Instagram",      handle: "@mordsache",          url: "https://www.instagram.com/mordsache/", icon: "insta" },
  { name: "TikTok",         handle: "@mordsache",          url: "https://www.tiktok.com/@mordsache",    icon: "tiktok" },
  { name: "Spotify",        handle: "Folgen hören",        url: "",                                     icon: "spotify" },
  { name: "Apple Podcasts", handle: "Folgen hören",        url: "",                                     icon: "apple" },
];

/* Neueste Folge zuerst. Status "geplant" zeigt eine versiegelte Akte. */
const FOLGEN = [
  {
    nr: "004", status: "geplant", titel: "Akte in Vorbereitung",
  },
  {
    nr: "003", status: "geplant", titel: "Akte in Vorbereitung",
  },
  {
    nr: "002", status: "geplant", titel: "Akte in Vorbereitung",
  },
  {
    nr: "001",
    status: "online",
    seite: "folgen/001-der-verschwundene-bauer-von-neuburg/",   // eigene Folgenseite (für Google)
    datum: "",               // Erscheinungsdatum JJJJ-MM-TT, sobald online
    titel: "Der verschwundene Bauer von Neuburg",
    untertitel: "Ein Justizirrtum an der Donau",
    ort: "Neuburg a. d. Donau",
    bild: "assets/img/folge_001.jpg",
    teaser: "Ein Bauer verschwindet nach einem Abend im Wirtshaus. Seine Familie gesteht einen Mord und wird verurteilt. Dann taucht sein Auto in der Donau auf.",
    text: "Oktober 2001: Ein Landwirt aus Neuburg an der Donau fährt aus dem Wirtshaus los und verschwindet. Gut zwei Jahre später gestehen seine Frau, seine Töchter und der Freund einer Tochter, ihn getötet zu haben. Ohne Leiche werden sie verurteilt. Doch 2009 gibt die Donau etwas frei, das nicht zu ihren Geständnissen passt. Einer der bekanntesten Justizirrtümer Deutschlands – und die Frage: Wie entstehen falsche Geständnisse?",
    warnung: "Inhaltswarnung: ungeklärter Todesfall, ausführlich geschilderte (falsche) Tatgeständnisse mit Gewalt, Vorwürfe sexualisierter Gewalt in der Familie, Umgang der Justiz mit Menschen mit geistiger Beeinträchtigung.",
    links: { spotify: "", apple: "", instagram: "https://www.instagram.com/mordsache/" },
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
