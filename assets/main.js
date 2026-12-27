(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const ICONS = {
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.4 2.3 1.9 3.8 4.2 4v3.2a8 8 0 0 1-4.1-1.3v6.4A6.3 6.3 0 1 1 10.4 9v3.3a3.1 3.1 0 1 0 3 3.1V3h3.2z"/></svg>',
    spotify: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M7 9.5c3.5-1 7-.7 10 1M7.5 12.8c3-.8 5.8-.5 8.3.9M8 16c2.3-.6 4.4-.4 6.3.6"/></svg>',
    apple: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="10" r="2.5"/><path d="M12 14v7"/><path d="M6.3 15.5a7 7 0 1 1 11.4 0"/></svg>',
  };

  /* ---------- Titel Buchstabe für Buchstabe ---------- */
  let zi = 0;
  document.querySelectorAll(".titelzeile").forEach((t) => {
    t.innerHTML = [...t.textContent].map((z) =>
      `<span class="z" style="animation-delay:${0.15 + zi++ * 0.05}s">${z}</span>`).join("");
  });

  /* ---------- Kopfzeile ---------- */
  const kopf = $("#kopf");
  const kopfCheck = () => kopf.classList.toggle("fest", scrollY > 40);

  /* ---------- Neueste Folge ---------- */
  /* Neueste Folge = höchste Nummer mit Status "online" – wird überall automatisch genommen */
  const online = FOLGEN.filter((f) => f.status === "online").sort((x, y) => y.nr.localeCompare(x.nr));
  const neu = online[0];
  if (neu) {
    const az = `Aktenzeichen MS-${neu.nr}`;
    const tp = document.getElementById("tippen"); if (tp) tp.dataset.text = `${az} · Ermittlung läuft`;
    const feld = document.querySelector(".intro-feld"); if (feld) feld.innerHTML = feld.innerHTML.replace(/Aktenzeichen MS-\d+/, az);
  }
  const hoerKnoepfe = (f, klasse = "") => {
    const l = f.links || {};
    const teile = [];
    teile.push(l.spotify ? `<a class="knopf voll ${klasse}" href="${esc(l.spotify)}" target="_blank" rel="noopener">Auf Spotify hören <span class="pfeil">→</span></a>`
                         : `<span class="knopf voll ${klasse}" aria-disabled="true">Bald auf Spotify</span>`);
    teile.push(l.apple ? `<a class="knopf ${klasse}" href="${esc(l.apple)}" target="_blank" rel="noopener">Apple Podcasts</a>`
                       : `<span class="knopf ${klasse}" aria-disabled="true">Bald auf Apple Podcasts</span>`);
    return teile;
  };
  if (neu) {
    $("#akte-bild").src = neu.bild;
    $("#akte-bild").alt = `Zeichnung zu Folge #${neu.nr}: ${neu.titel}`;
    $("#akte-az").textContent = `MS-${neu.nr}`;
    $("#akte-ort").textContent = neu.ort || "";
    $("#akte-nr").innerHTML = `<span class="rot">Folge #${esc(neu.nr)}</span> · ${esc(neu.untertitel || "")}`;
    $("#akte-titel").textContent = neu.titel;
    $("#akte-knoepfe").innerHTML = hoerKnoepfe(neu)[0] +
      `<a class="knopf" href="${esc(neu.seite || "#akten")}" data-folge="${esc(neu.nr)}">Akte lesen</a>`;
  }

  /* ---------- Raster ---------- */
  /* Reihenfolge: nach Nummer absteigend – oben links die nächste (versiegelte) Akte, dann von neu nach alt */
  /* Ganz vorne genau EINE versiegelte Akte (die nächste Folge), dann die neueste, ältere rutschen nach hinten */
  const absteigend = [...FOLGEN].sort((a, b) => b.nr.localeCompare(a.nr));
  const geplant = absteigend.filter((f) => f.status !== "online"), erschienen = absteigend.filter((f) => f.status === "online");
  /* immer mind. 3 Akten im Karussell: fehlen erschienene, rücken weitere versiegelte nach */
  /* links genau EINE versiegelte Akte, Mitte die neueste, rechts die Vorgänger */
  const sortiert = geplant.slice(-1).concat(erschienen);
  $("#raster").innerHTML = sortiert.map((f, i) => {
    if (f.status !== "online") {
      return `<div class="fall zu">
        <div class="bild"><div class="siegel">VERSIEGELT</div></div>
        <div class="text"><div class="mono">Folge #${esc(f.nr)}</div><h3>${esc(f.titel)}</h3><div class="teaser">Bald öffne ich diese Akte.</div></div></div>`;
    }
    return `<a class="fall" href="${esc(f.seite || "#akten")}" data-folge="${esc(f.nr)}">
      ${f === neu ? '<span class="band">NEU</span>' : ""}
      <div class="bild"><img src="${esc(f.bild)}" alt="Zeichnung zu Folge #${esc(f.nr)}: ${esc(f.titel)}" loading="lazy" width="720" height="900"></div>
      <div class="text"><div class="mono rot">Folge #${esc(f.nr)}</div><h3>${esc(f.titel)}</h3>
      <div class="teaser">${esc(f.teaser)}</div><span class="oeffnen">Akte öffnen <span>→</span></span></div></a>`;
  }).join("") + (erschienen.length < 2 ? `<div class="fall archiv" aria-hidden="true">
        <div class="bild"><div class="siegel">ARCHIV</div></div>
        <div class="text"><div class="mono">Ältere Akten</div><h3>Hier landen die Vorgänger</h3></div></div>` : "");
  /* 3D-KARUSSELL: mittlere Akte groß und gerade, Nachbarn links/rechts gedreht; Wischen bringt weitere Akten nach vorn */
  const ras = $("#raster");
  const karten = () => [...ras.children];
  const mitteVon = (k) => k.offsetLeft + k.offsetWidth / 2;
  const aktiv = () => { const m = ras.scrollLeft + ras.clientWidth / 2; return karten().reduce((a, k) => Math.abs(mitteVon(k) - m) < Math.abs(mitteVon(a) - m) ? k : a); };
  const zentriere = (k, sanft = true) => ras.scrollTo({ left: mitteVon(k) - ras.clientWidth / 2, behavior: sanft && !ruhig ? "smooth" : "auto" });
  const drehe = () => {
    const m = ras.scrollLeft + ras.clientWidth / 2, schritt = (ras.firstElementChild?.offsetWidth || 260) * 0.78;
    karten().forEach((k) => {
      const d = Math.max(-2.2, Math.min(2.2, (mitteVon(k) - m) / schritt)), a = Math.abs(d);
      k.style.transform = `perspective(1100px) translateZ(${(-a * 110).toFixed(1)}px) rotateY(${(-Math.sign(d) * Math.min(a, 1) * 42).toFixed(1)}deg)`;
      k.style.zIndex = String(10 - Math.round(a * 3));
      k.style.filter = `brightness(${(1 - Math.min(a, 1.5) * 0.12).toFixed(3)})`;
      k.classList.toggle("vorn", a < 0.5);
    });
  };
  let kTick = 0;
  ras.addEventListener("scroll", () => { if (!kTick) kTick = requestAnimationFrame(() => { kTick = 0; drehe(); pruefe(); }); }, { passive: true });
  addEventListener("resize", () => { drehe(); pruefe(); });
  /* Seitliche Akte antippen = nach vorn holen (erst die vordere öffnet die Akte) */
  ras.addEventListener("click", (e) => { const k = e.target.closest("#raster>*"); if (k && !k.classList.contains("vorn")) { e.preventDefault(); e.stopPropagation(); zentriere(k); } }, true);
  const pz = $("#akten-zurueck"), pv = $("#akten-vor");
  const blaettern = (r) => { const ks = karten(), i = ks.indexOf(aktiv()), z = ks[Math.max(0, Math.min(ks.length - 1, i + r))]; if (z) zentriere(z); };
  const pruefe = () => { if (!pz) return; const ks = karten(), i = ks.indexOf(aktiv()); pz.disabled = i <= 0; pv.disabled = i >= ks.length - 1; };
  if (pz && pv) { pz.addEventListener("click", () => blaettern(-1)); pv.addEventListener("click", () => blaettern(1)); }
  /* Start: neueste Folge in der Mitte, versiegelte Akte links daneben */
  const start = () => { const k = ras.querySelector('[data-folge]') || ras.firstElementChild;   /* neueste Folge mittig */ if (k) zentriere(k, false); drehe(); pruefe(); };
  requestAnimationFrame(start); addEventListener("load", start);

  /* ---------- Detail-Dialog ---------- */
  const dlg = $("#detail");
  const oeffne = (nr) => {
    const f = FOLGEN.find((x) => x.nr === nr);
    if (!f) return;
    const quellen = (f.quellen || []).map((q) => {
      const [t, u] = q.split(" | ");
      return `<li>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>` : esc(t)}</li>`;
    }).join("");
    const k = hoerKnoepfe(f, "klein");
    if (f.links && f.links.instagram) k.push(`<a class="knopf klein" href="${esc(f.links.instagram)}" target="_blank" rel="noopener">Karussell auf Instagram</a>`);
    $("#detail-innen").innerHTML = `
      <img src="${esc(f.bild)}" alt="Zeichnung zu Folge #${esc(f.nr)}: ${esc(f.titel)}">
      <div>
        <div class="mono rot">Folge #${esc(f.nr)} · ${esc(f.ort || "")}</div>
        <h3 id="detail-titel">${esc(f.titel)}</h3>
        <p><b>${esc(f.untertitel || "")}</b></p>
        <p>${esc(f.text)}</p>
        <p class="warnung">${esc(f.warnung || "")}</p>
        <div class="knoepfe">${k.join("")}</div>
        <p style="font-size:13.5px;color:var(--grau)">${esc(f.hinweis || "")}</p>
        ${f.seite ? `<a class="knopf klein" href="${esc(f.seite)}">Ganze Akte lesen: Kapitel und alle Quellen <span class="pfeil">→</span></a>` : ""}
        <details><summary>Quellen (Auswahl)</summary><ul>${quellen}</ul></details>
      </div>`;
    dlg.showModal();
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-folge]");
    /* echte Links für Google und „in neuem Tab öffnen“; der normale Klick öffnet weiter den Dialog */
    if (!b || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); oeffne(b.dataset.folge);
  });
  $("#detail-zu").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  const LOGOS = {
    insta: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    spotify: '<svg viewBox="0 0 24 24"><path fill="#1ED760" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>',
    apple: '<svg viewBox="0 0 24 24"><defs><linearGradient id="apg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F452FF"/><stop offset="1" stop-color="#832BC1"/></linearGradient></defs><path fill="url(#apg)" d="M5.34 0A5.328 5.328 0 000 5.34v13.32A5.328 5.328 0 005.34 24h13.32A5.328 5.328 0 0024 18.66V5.34A5.328 5.328 0 0018.66 0zm6.525 2.568c2.336 0 4.448.902 6.056 2.587 1.224 1.272 1.912 2.619 2.264 4.392.12.59.12 2.2.007 2.864a8.506 8.506 0 01-3.24 5.296c-.608.46-2.096 1.261-2.336 1.261-.088 0-.096-.091-.056-.46.072-.592.144-.715.48-.856.536-.224 1.448-.874 2.008-1.435a7.644 7.644 0 002.008-3.536c.208-.824.184-2.656-.048-3.504-.728-2.696-2.928-4.792-5.624-5.352-.784-.16-2.208-.16-3 0-2.728.56-4.984 2.76-5.672 5.528-.184.752-.184 2.584 0 3.336.456 1.832 1.64 3.512 3.192 4.512.304.2.672.408.824.472.336.144.408.264.472.856.04.36.03.464-.056.464-.056 0-.464-.176-.896-.384l-.04-.03c-2.472-1.216-4.056-3.274-4.632-6.012-.144-.706-.168-2.392-.03-3.04.36-1.74 1.048-3.1 2.192-4.304 1.648-1.737 3.768-2.656 6.128-2.656zm.134 2.81c.409.004.803.04 1.106.106 2.784.62 4.76 3.408 4.376 6.174-.152 1.114-.536 2.03-1.216 2.88-.336.43-1.152 1.15-1.296 1.15-.023 0-.048-.272-.048-.603v-.605l.416-.496c1.568-1.878 1.456-4.502-.256-6.224-.664-.67-1.432-1.064-2.424-1.246-.64-.118-.776-.118-1.448-.008-1.02.167-1.81.562-2.512 1.256-1.72 1.704-1.832 4.342-.264 6.222l.413.496v.608c0 .336-.027.608-.06.608-.03 0-.264-.16-.512-.36l-.034-.011c-.832-.664-1.568-1.842-1.872-2.997-.184-.698-.184-2.024.008-2.72.504-1.878 1.888-3.335 3.808-4.019.41-.145 1.133-.22 1.814-.211zm-.13 2.99c.31 0 .62.06.844.178.488.253.888.745 1.04 1.259.464 1.578-1.208 2.96-2.72 2.254h-.015c-.712-.331-1.096-.956-1.104-1.77 0-.733.408-1.371 1.112-1.745.224-.117.534-.176.844-.176zm-.011 4.728c.988-.004 1.706.349 1.97.97.198.464.124 1.932-.218 4.302-.232 1.656-.36 2.074-.68 2.356-.44.39-1.064.498-1.656.288h-.003c-.716-.257-.87-.605-1.164-2.644-.341-2.37-.416-3.838-.218-4.302.262-.616.974-.966 1.97-.97z"/></svg>',
    amazonmusic: '<svg viewBox="0 0 24 24"><path fill="#25D1DA" d="M14.8454 9.4083c-1.3907 1.0194-3.405 1.563-5.1424 1.563a9.333 9.333 0 0 1-6.2768-2.3835c-.1313-.117-.0143-.277.1415-.1846a12.693 12.693 0 0 0 6.285 1.6574c1.5384 0 3.2348-.318 4.7917-.9764.2359-.0985.4328.1538.203.324h-.002zm.5784-.6564c-.1784-.2257-1.1753-.1087-1.6225-.0554-.1374.0164-.158-.1026-.0349-.1867.796-.5558 2.0984-.3958 2.2502-.2092.1539.1867-.041 1.4872-.7856 2.1087-.1149.0964-.2236.0451-.1723-.082.1682-.4165.5436-1.3498.3651-1.5754zm-1.5917-4.1702v-.5394c0-.082.0615-.1375.1374-.1375h2.4348c.078 0 .1395.0554.1395.1354v.4636c0 .078-.0656.1805-.1846.3405L15.0997 6.635c.4677-.0102.9641.0595 1.3887.2974.0964.0534.123.1334.1292.2113v.5744c0 .082-.0882.1723-.1784.123a2.8163 2.8163 0 0 0-2.5723.0062c-.0861.0451-.1743-.0451-.1743-.1251v-.5477c0-.0882.002-.238.0902-.3713l1.4626-2.0881h-1.2718c-.078 0-.1415-.0534-.1436-.1354l.002.002zm4.808-.7466c1.0995 0 1.6944.9395 1.6944 2.1333 0 1.1528-.6564 2.0676-1.6943 2.0676-1.079 0-1.6656-.9395-1.6656-2.1087 0-1.1774.5948-2.0922 1.6656-2.0922zm.0062.7713c-.5456 0-.5805.7384-.5805 1.202 0 .4615-.0061 1.4481.5744 1.4481.5743 0 .601-.7958.601-1.282 0-.318-.0144-.6994-.1108-1.001-.082-.2625-.2482-.3671-.4841-.3671zm-6.008 3.3414c-.0493.041-.1395.0451-.1744.0164-.2543-.1949-.4246-.4923-.4246-.4923-.4061.4123-.6954.5374-1.2225.5374-.6215 0-1.1077-.3835-1.1077-1.1486a1.2512 1.2512 0 0 1 .7897-1.2041c.402-.1764.9641-.2072 1.3928-.2564 0 0 .0349-.4615-.0902-.6297a.521.521 0 0 0-.4164-.1908c-.2728 0-.5395.1477-.5928.4328-.0144.082-.0739.1518-.1395.1436L9.945 5.08a.1292.1292 0 0 1-.1108-.1537c.1641-.8657.9498-1.1282 1.6554-1.1282.361 0 .8307.0964 1.1158.3671.359.3344.3262.7795.3262 1.2677v1.1487c0 .3446.1436.4964.279.681.0471.0677.0574.1477-.002.197-.1519.125-.5703.4881-.5703.4881zm-.7467-1.7969v-.16c-.5353 0-1.1015.115-1.1015.7426 0 .318.1662.5333.4513.5333.2051 0 .3938-.1272.5128-.3344.1436-.2564.1374-.4943.1374-.7815zM2.9278 7.948c-.0472.041-.1375.045-.1723.0163-.2544-.1949-.4246-.4923-.4246-.4923-.4082.4123-.6954.5374-1.2226.5374-.6235 0-1.1076-.3835-1.1076-1.1486a1.2512 1.2512 0 0 1 .7897-1.2041c.402-.1764.964-.2072 1.3928-.2564 0 0 .0348-.4615-.0903-.6297a.521.521 0 0 0-.4164-.1908c-.2748 0-.5395.1477-.5928.4328-.0143.082-.0759.1518-.1395.1436L.2345 5.08a.1292.1292 0 0 1-.1087-.1537c.162-.8657.9497-1.1282 1.6553-1.1282.361 0 .8308.0964 1.1159.3671.359.3344.324.7795.324 1.2677v1.1487c0 .3446.1437.4964.279.681.0472.0677.0575.1477-.002.197-.1518.125-.5702.4881-.5702.4881zm-.7446-1.797v-.16c-.5354 0-1.1015.115-1.1015.7426 0 .318.164.5333.4512.5333.2052 0 .3939-.1272.5128-.3344.1436-.2564.1375-.4943.1375-.7815zm2.9127-.3343v2.002a.1379.1379 0 0 1-.1395.1374H4.218a.1374.1374 0 0 1-.1395-.1374v-3.766a.1379.1379 0 0 1 .1395-.1375h.6913a.1374.1374 0 0 1 .1374.1374v.482h.0143c.1805-.4758.519-.6994.9744-.6994.4636 0 .7528.2236.962.6995a1.0523 1.0523 0 0 1 1.0215-.6995c.3118 0 .6502.1272.8574.4143.236.318.1867.7795.1867 1.1857v2.3855c0 .076-.0636.1354-.1436.1354H8.181a.1374.1374 0 0 1-.1334-.1354v-2.004c0-.16.0144-.558-.0205-.7077-.0554-.2564-.2215-.3282-.4369-.3282a.4923.4923 0 0 0-.441.3118c-.076.1908-.0698.5087-.0698.724v2.0041c0 .076-.0635.1354-.1435.1354h-.7385a.1374.1374 0 0 1-.1333-.1354v-2.004c0-.4226.0677-1.042-.4574-1.042-.5334 0-.5128.603-.5128 1.042h.002zm16.8077 2.002a.1374.1374 0 0 1-.1374.1374h-.7405a.1374.1374 0 0 1-.1374-.1374v-3.766a.1374.1374 0 0 1 .1374-.1375h.683c.0821 0 .1396.0636.1396.1067v.5764h.0143c.2051-.517.4964-.7631 1.0092-.7631.3323 0 .6564.119.8636.4451.1928.3036.1928.8123.1928 1.1774V7.837a.1395.1395 0 0 1-.1415.119h-.7426a.1395.1395 0 0 1-.1313-.119V5.552c0-.763-.2933-.7856-.4635-.7856-.197 0-.357.1538-.4246.2953a1.7025 1.7025 0 0 0-.1231.722l.002 2.0349zM.1914 20.0582c-.1271 0-.1907-.0615-.1907-.1907v-4.4491c0-.1272.0636-.1908.1907-.1908H.616c.0616 0 .1129.0144.1477.039.0349.0246.0595.0738.0718.1436l.0575.3035c.6133-.4184 1.2102-.6276 1.7907-.6276.5948 0 .9969.2256 1.2081.6769.6318-.4513 1.2636-.677 1.8954-.677.441 0 .7794.1231 1.0153.3693.236.2502.3549.603.3549 1.0584v3.3538c0 .1271-.0656.1907-.1928.1907h-.5641c-.1272 0-.1928-.0615-.1928-.1907v-3.085c0-.318-.0616-.5539-.1805-.7057-.1231-.1538-.3139-.2297-.5744-.2297-.4677 0-.9353.1436-1.4092.4307a.997.997 0 0 1 .0103.1416v3.448c0 .1272-.0636.1908-.1908.1908H3.297c-.1272 0-.1908-.0615-.1908-.1907v-3.085c0-.318-.0615-.5539-.1825-.7057-.1231-.1538-.3139-.2297-.5744-.2297-.4861 0-.9517.1395-1.399.4205v3.5999c0 .1271-.0615.1907-.1907.1907H.1914zm9.731.1436c-.4533 0-.8-.1272-1.044-.3815-.242-.2544-.3631-.6133-.3631-1.0769v-3.321c0-.1292.0615-.1927.1908-.1927h.564c.1293 0 .1929.0635.1929.1907v3.0215c0 .3425.0656.5948.201.7569.1333.162.3487.242.642.242.4595 0 .923-.1518 1.3887-.4574v-3.565c0-.1272.0615-.1908.1908-.1908h.564c.1293 0 .1929.0636.1929.1908v4.4511c0 .1252-.0636.1887-.1928.1887h-.4103c-.0636 0-.1149-.0123-.1497-.0369-.0349-.0266-.0575-.0738-.0718-.1436l-.0657-.3323c-.5948.437-1.204.6564-1.8297.6564zm5.4399 0c-.5374 0-1.0195-.0882-1.4461-.2666a.3754.3754 0 0 1-.158-.1047c-.0287-.039-.043-.0984-.043-.1805v-.2687c0-.1148.0369-.1723.1148-.1723.0452 0 .1231.0205.238.0575.4225.1333.8615.199 1.3128.199.3138 0 .5517-.0616.7138-.1806.164-.121.244-.2954.244-.523a.4923.4923 0 0 0-.1476-.3734 1.606 1.606 0 0 0-.5415-.285l-.8144-.3037c-.7097-.2605-1.0625-.7056-1.0625-1.3333 0-.4143.16-.7487.484-1.001.3221-.2543.7447-.3815 1.2677-.3815a3.487 3.487 0 0 1 1.2164.2195c.076.0246.1313.0574.1641.0985.0308.041.0472.1025.0472.1846v.2584c0 .1149-.041.1723-.123.1723a.8615.8615 0 0 1-.2216-.0472 3.5495 3.5495 0 0 0-1.0359-.1538c-.6112 0-.919.2072-.919.6195 0 .164.0514.2953.154.3897.1025.0964.3035.201.603.3159l.7466.2872c.3774.1436.6482.318.8144.519.1661.1989.2482.4574.2482.7753 0 .4513-.1682.8102-.5067 1.0769-.3385.2666-.7877.4-1.3497.4v.002zm3.0645-.1436c-.1272 0-.1928-.0615-.1928-.1907v-4.4491c0-.1272.0656-.1908.1928-.1908h.5641c.1272 0 .1928.0636.1928.1908v4.4511c0 .1251-.0656.1887-.1928.1887h-.564zm.2872-5.688c-.1846 0-.3303-.0513-.437-.1559a.558.558 0 0 1-.1579-.4143c0-.1724.0534-.3098.158-.4144a.5907.5907 0 0 1 .4369-.158c.1846 0 .3282.0534.4349.158.1066.1026.1579.242.1579.4144 0 .1702-.0513.3076-.158.4143-.1046.1026-.2502.1559-.4348.1559zm4.002 5.7926c-.7529 0-1.3293-.2133-1.7272-.642-.4-.4307-.599-1.0502-.599-1.8625 0-.8061.2052-1.4318.6175-1.8728.4102-.441.9948-.6625 1.7476-.6625.3446 0 .683.0615 1.0154.1825.0697.0247.119.0554.1477.0944s.043.1026.043.1908v.2564c0 .1271-.041.1907-.123.1907-.0329 0-.082-.0082-.1539-.0287a2.8307 2.8307 0 0 0-.7959-.1128c-.5353 0-.923.1333-1.1589.404s-.3528.6996-.3528 1.2924v.123c0 .5764.119 1.001.359 1.2718.24.2687.6174.404 1.1343.404.2666 0 .5538-.043.8615-.1332.0718-.0206.119-.0288.1436-.0288.082 0 .1251.0636.1251.1908v.2585c0 .082-.0123.1435-.039.1805-.0246.0369-.0759.0718-.1518.1025-.3138.1354-.6769.201-1.0933.201z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path fill="#FF0000" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
    pocketcasts: '<svg viewBox="0 0 24 24"><path fill="#F43E37" d="M12,0C5.372,0,0,5.372,0,12c0,6.628,5.372,12,12,12c6.628,0,12-5.372,12-12 C24,5.372,18.628,0,12,0z M15.564,12c0-1.968-1.596-3.564-3.564-3.564c-1.968,0-3.564,1.595-3.564,3.564 c0,1.968,1.595,3.564,3.564,3.564V17.6c-3.093,0-5.6-2.507-5.6-5.6c0-3.093,2.507-5.6,5.6-5.6c3.093,0,5.6,2.507,5.6,5.6H15.564z M19,12c0-3.866-3.134-7-7-7c-3.866,0-7,3.134-7,7c0,3.866,3.134,7,7,7v2.333c-5.155,0-9.333-4.179-9.333-9.333 c0-5.155,4.179-9.333,9.333-9.333c5.155,0,9.333,4.179,9.333,9.333H19z"/></svg>',
  };
  /* ---------- Kanäle mit Original-Logos ---------- */
  $("#marken").innerHTML = KANAELE.map((k, i) => {
    const tag = k.url ? "a" : "div";
    const attr = k.url ? `href="${esc(k.url)}" target="_blank" rel="noopener"` : 'aria-disabled="true"';
    return `<${tag} class="marke zeig ${k.url ? "" : "bald"}" ${attr} style="transition-delay:${i * 0.1}s">
      <div class="logo logo-${k.icon}">${LOGOS[k.icon]}</div>
      <b>${esc(k.name)}</b></${tag}>`;
  }).join("");

  /* ---------- Nächste Akte / Mail ---------- */
  if (SEITE.naechsteAkte) $("#naechste-text").innerHTML = `Die nächste Akte öffne ich<br><span class="rot">${esc(SEITE.naechsteAkte)}.</span>`;
  const mk = $("#mail-knopf");
  if (SEITE.email) mk.href = `mailto:${SEITE.email}?subject=${encodeURIComponent("Fallvorschlag für Mordsache")}`;
  else mk.style.display = "none";
  $("#jahr").textContent = new Date().getFullYear();

  /* ---------- Einblenden beim Scrollen ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("da"); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll(".zeig").forEach((el) => io.observe(el));

  /* ---------- Scroll-Szenen ---------- */
  /* Schlagworte: ploppen nacheinander auf, sobald der Abschnitt sichtbar wird */
  const worte = $("#worte");
  const wio = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { worte.classList.add("los"); wio.disconnect(); }
  }), { threshold: 0.2 });
  wio.observe(worte);
  /* Jedes Wort ploppt erst, wenn es selbst gut im Bild ist (untere 42 % ausgenommen),
     und mit mind. 0,5 s Abstand zum vorigen – so sieht man den Effekt auch beim schnellen Wischen */
  let naechstesPlop = 0;
  const pio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    pio.unobserve(e.target);
    const jetzt = performance.now(), wann = Math.max(jetzt, naechstesPlop);
    naechstesPlop = wann + 500;
    setTimeout(() => e.target.classList.add("plop"), wann - jetzt);
  }), { rootMargin: "0px 0px -42% 0px", threshold: 1 });
  worte.querySelectorAll(".wort").forEach((w) => pio.observe(w));
  const sektion = $("#neu"), akte = $("#akte"), info = $("#akte-info");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const fort = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const map = (p, a, b) => ease(clamp((p - a) / (b - a)));

  const szene = () => {
    kopfCheck();
    if (ruhig) return;
    // Akte: aufrichten -> Deckel auf -> Blatt raus -> Stempel -> Info
    const q = fort(sektion);
    akte.style.setProperty("--p", map(q, 0, 0.25).toFixed(3));
    akte.style.setProperty("--auf", map(q, 0.15, 0.5).toFixed(3));
    akte.style.setProperty("--raus", map(q, 0.5, 0.7).toFixed(3));
    akte.style.setProperty("--stempel", map(q, 0.68, 0.78).toFixed(3));
    const ip = map(q, 0.72, 0.88);
    akte.style.setProperty("--klein", ip.toFixed(3));
    info.style.opacity = ip; info.style.transform = `translateY(${(1 - ip) * 20}px)`;
    info.style.pointerEvents = ip > 0.5 ? "auto" : "none";
  };
  if (ruhig) {
    akte.style.cssText += "--p:1;--auf:1;--raus:1;--stempel:1";
    info.style.opacity = 1; info.style.transform = "none"; info.style.position = "relative";
  }
  /* Roter Faden zwischen Schlagworten und Akte */
  const ueb = $("#uebergang");
  const faden = () => {
    if (!ueb || ruhig) return;
    const r = ueb.getBoundingClientRect(), f = clamp((innerHeight * 0.92 - r.top) / (r.height + innerHeight * 0.3));
    ueb.style.setProperty("--f", f.toFixed(3));
    ueb.style.setProperty("--s", clamp((f - 0.15) / 0.7).toFixed(3));
  };
  addEventListener("scroll", faden, { passive: true }); faden();
  let tick = false;
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(() => { szene(); tick = false; }); } }, { passive: true });
  addEventListener("resize", szene);
  szene();

  /* ---------- Portrait folgt dem Zeiger leicht ---------- */
  const pk = $("#portrait");
  if (!ruhig && matchMedia("(pointer:fine)").matches) {
    addEventListener("pointermove", (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      pk.style.transform = `rotate(2.5deg) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
  }
})();

/* Antippen auf dem Handy: Logo leuchtet kurz in Originalfarbe auf */
document.addEventListener("touchstart", (e) => {
  const m = e.target.closest(".marke"); if (!m) return;
  m.classList.add("an"); setTimeout(() => m.classList.remove("an"), 900);
}, { passive: true });
