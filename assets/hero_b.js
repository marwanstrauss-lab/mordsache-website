(() => {
  const $ = (s) => document.querySelector(s);
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const maus = matchMedia("(pointer:fine)").matches;

  /* ---------- Intro: Aktendeckel ---------- */
  const intro = $("#intro");
  const oeffnen = () => { intro.classList.add("weg"); setTimeout(() => intro.remove(), 1600); };
  if (ruhig) intro.remove(); else { setTimeout(oeffnen, 950); intro.addEventListener("click", oeffnen); }

  /* ---------- Titel: Buchstaben werden gestempelt ---------- */
  const zs = [...document.querySelectorAll(".hb h1 .z")];
  zs.forEach((z, i) => {
    z.style.setProperty("--d", `${1.1 + i * 0.08}s`);
    z.style.setProperty("--r", `${(Math.random() * 30 - 15).toFixed(1)}deg`);
    z.style.animationDelay = "";
  });
  const h1 = $(".hb h1");
  if (!ruhig) setTimeout(() => h1.classList.add("wackeln"), (1.1 + zs.length * 0.08 + 0.3) * 1000);

  /* ---------- Schreibmaschine ---------- */
  const tp = $("#tippen"), txt = tp.dataset.text;
  if (ruhig) tp.textContent = txt;
  else { let i = 0; setTimeout(function t() { tp.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(t, 38 + Math.random() * 60); }, 1000); }

  /* ---------- Absperrbänder ---------- */
  const fuell = (el, worte) => {
    const teil = worte.map((w) => `<span>${w}</span><span class="stern">✕</span>`).join("");
    el.innerHTML = teil.repeat(8);
  };
  const neu = (typeof FOLGEN !== "undefined" && FOLGEN.filter((f) => f.status === "online").sort((x, y) => y.nr.localeCompare(x.nr))[0]) || {};
  fuell($("#lauf-a"), ["NEUE AKTE", `#${neu.nr || ""} ${(neu.titel || "").toUpperCase()}`, "JETZT HÖREN"]);
  fuell($("#lauf-b"), ["ECHTE FÄLLE", "DEUTSCHLAND · ÖSTERREICH · SCHWEIZ", "MORDSACHE."]);

  /* ---------- Roter Faden zwischen Foto, Marker und Lupe ---------- */
  const hero = $("#hero"), svg = $("#faden"), pfad = $("#faden-pfad");
  const mitte = (el, dx = 0.5, dy = 0.5) => {
    const r = el.getBoundingClientRect(), h = hero.getBoundingClientRect();
    return [r.left - h.left + r.width * dx, r.top - h.top + r.height * dy];
  };
  const faden = () => {
    const pin = $(".pin"), s4 = $(".s4"), s1 = $(".s1");
    if (!pin || getComputedStyle(s4).display === "none") return;
    const [ax, ay] = mitte(s1, 0.4, 0.4), [bx, by] = mitte(s4, 0.5, 0.15), [cx, cy] = mitte(pin);
    const durch = (x1, y1, x2, y2) => `Q ${(x1 + x2) / 2} ${Math.max(y1, y2) + 60} ${x2} ${y2}`;
    pfad.setAttribute("d", `M ${ax} ${ay} ${durch(ax, ay, bx, by)} ${durch(bx, by, cx, cy)}`);
  };

  /* ---------- Bewegung: Zeiger, Scroll, Schweben ---------- */
  const spuren = [...document.querySelectorAll(".spur")];
  const la = $("#lauf-a"), lb = $("#lauf-b");
  let mx = 0, my = 0, zx = 0, zy = 0, pos = 0, tempo = 0, letztY = scrollY, t0 = performance.now();
  if (maus) addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
  const lupe = $("#lupe");
  let lx = innerWidth / 2, ly = innerHeight / 2, ex = lx, ey = ly;
  if (maus && !ruhig) {
    hero.addEventListener("pointerenter", () => lupe.classList.add("an"));
    hero.addEventListener("pointerleave", () => lupe.classList.remove("an"));
    addEventListener("pointermove", (e) => { ex = e.clientX; ey = e.clientY; });
    hero.style.cursor = "none";
  }

  let pfadLaenge = 0, fadenStart = null;
  const schleife = (t) => {
    const sec = (t - t0) / 1000;
    zx += (mx - zx) * 0.06; zy += (my - zy) * 0.06;
    const sy = scrollY, hh = hero.offsetHeight, raus = Math.min(1, sy / hh);
    tempo += ((sy - letztY) - tempo) * 0.1; letztY = sy;

    spuren.forEach((s, i) => {
      const tiefe = parseFloat(s.dataset.t);
      const fx = Math.sin(sec * 0.6 + i) * 6, fy = Math.cos(sec * 0.5 + i * 1.7) * 8;
      s.style.transform = `translate(${zx * tiefe * 3 + fx}px, ${zy * tiefe * 3 + fy - sy * tiefe * 0.02}px) rotate(${Math.sin(sec * 0.4 + i) * 4 + tiefe * raus}deg)`;
    });
    // Buchstaben fliegen beim Rausscrollen auseinander
    zs.forEach((z, i) => {
      if (raus <= 0.001) { z.style.translate = ""; z.style.rotate = ""; return; }
      const r = Math.sin(i * 12.9898) * 1;
      z.style.translate = `${r * raus * 120}px ${-raus * (60 + Math.abs(r) * 200)}px`;
      z.style.rotate = `${r * raus * 40}deg`;
    });
    $("#portrait-wrap").style.translate = `0 ${raus * -80}px`;
    $("#portrait-wrap").style.rotate = `${raus * 8}deg`;
    // Bänder laufen, beim Scrollen schneller
    pos += 0.6 + Math.abs(tempo) * 0.8;
    const w = la.scrollWidth / 8;
    la.style.transform = `translateX(${-(pos % w)}px)`;
    lb.style.transform = `translateX(${-w + (pos % w)}px)`;
    // Lupe
    lx += (ex - lx) * 0.18; ly += (ey - ly) * 0.18;
    lupe.style.transform = `translate(${lx}px, ${ly}px) rotate(${(ex - lx) * 0.3}deg)`;
    // Faden zeichnen, sobald das Foto gelandet ist
    if (sec > 2.2) {
      if (fadenStart === null) { faden(); pfadLaenge = pfad.getTotalLength(); fadenStart = sec; pfad.style.strokeDasharray = pfadLaenge; }
      pfad.style.strokeDashoffset = pfadLaenge * (1 - Math.min(1, (sec - fadenStart) / 1.4));
      if (raus < 1) faden();
    }
    requestAnimationFrame(schleife);
  };
  if (!ruhig) requestAnimationFrame(schleife); else { addEventListener("load", faden); }
  addEventListener("resize", faden);
})();
