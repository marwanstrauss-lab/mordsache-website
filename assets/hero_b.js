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


  /* ---------- SPLITTER: jeder Buchstabe wird in Scherben zerlegt ---------- */
  const zufall = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  let scherben = [], gebaut = false;
  const baueScherben = () => {
    const hr = h1.getBoundingClientRect(), hmx = hr.left + hr.width / 2;
    zs.forEach((z, zi) => {
      z.classList.add("splitterbar");
      const zr = z.getBoundingClientRect(), seite = (zr.left + zr.width / 2 - hmx) / (hr.width / 2 || 1);
      const cx = 30 + zufall(zi + 1) * 40, cy = 30 + zufall(zi + 7) * 40;
      const rand = [];
      const n = 11;
      for (let k = 0; k < n; k++) {               // Punkte rundum am Rand, leicht zufällig
        const u = (k + zufall(zi * 31 + k) * 0.7) / n * 4;
        const s = Math.floor(u), f = (u - s) * 100;
        rand.push(s === 0 ? [f, -2] : s === 1 ? [102, f] : s === 2 ? [100 - f, 102] : [-2, 100 - f]);
      }
      for (let k = 0; k < n; k++) {
        const a = rand[k], b = rand[(k + 1) % n];
        const sp = document.createElement("span");
        sp.className = "scherbe"; sp.setAttribute("aria-hidden", "true"); sp.textContent = z.textContent;
        sp.style.clipPath = `polygon(${cx}% ${cy}%, ${a[0]}% ${a[1]}%, ${b[0]}% ${b[1]}%)`;
        const mx = (cx + a[0] + b[0]) / 3 - 50, my = (cy + a[1] + b[1]) / 3 - 50, l = Math.hypot(mx, my) || 1;
        const sd = zi * 97 + k;
        const weit = 260 + zufall(sd) * 620;
        z.appendChild(sp);
        scherben.push({ el: sp,
          dx: (mx / l * 0.55 + seite * 0.9 + (zufall(sd + 3) - 0.5) * 0.5) * weit,
          dy: (my / l * 0.8 + (zufall(sd + 5) - 0.6)) * weit * 0.75,
          rz: (zufall(sd + 9) - 0.5) * 540, rx: (zufall(sd + 11) - 0.5) * 220, ry: (zufall(sd + 13) - 0.5) * 220,
          tz: (zufall(sd + 15) - 0.3) * 500, v: 0.75 + zufall(sd + 17) * 0.5 });
      }
    });
    gebaut = true;
  };
  setTimeout(baueScherben, (1.1 + zs.length * 0.08 + 0.6) * 1000);
  const splitter = (sy) => {
    if (!gebaut) return;
    const p = Math.max(0, Math.min(1, sy / (innerHeight * 0.42)));   // schon nach wenigen Zentimetern Scrollen voll zersplittert
    const an = p > 0.004;
    if (!an) { if (h1.classList.contains("zersplittert")) { h1.classList.remove("zersplittert"); scherben.forEach((s) => { s.el.style.transform = ""; s.el.style.opacity = ""; }); } return; }
    h1.classList.add("zersplittert");
    const e = 1 - Math.pow(1 - p, 2.2);
    scherben.forEach((s) => {
      const q = Math.min(1, e * s.v);
      s.el.style.transform = `translate3d(${(s.dx * q).toFixed(1)}px, ${(s.dy * q).toFixed(1)}px, ${(s.tz * q).toFixed(1)}px) rotateX(${(s.rx * q).toFixed(1)}deg) rotateY(${(s.ry * q).toFixed(1)}deg) rotate(${(s.rz * q).toFixed(1)}deg)`;
      s.el.style.opacity = (1 - Math.max(0, (p - 0.55) / 0.45)).toFixed(3);
    });
  };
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
    // Schriftzug zersplittert schon beim leichten Scrollen in viele Scherben
    splitter(sy);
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
