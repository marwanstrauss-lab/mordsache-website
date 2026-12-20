/* Hintergrund-Zeichnungen: entstehen Strich für Strich, sobald ein Abschnitt ins Bild kommt.
   Neue Zeichnung? Unten in Z ergänzen und in ORTE einem Abschnitt zuweisen. */
(() => {
  const Z = {
    tatortskizze: `
      <path d="M65 160 H20 V30 H180 V160 H95"/><path d="M95 160 V130"/><path d="M95 130 A30 30 0 0 0 65 160" class="d"/>
      <path d="M100 26 H150"/><path d="M100 34 H150"/>
      <rect x="38" y="56" width="52" height="34" rx="2"/><circle cx="52" cy="49" r="5"/><circle cx="76" cy="49" r="5"/><circle cx="64" cy="97" r="5"/>
      <rect x="140" y="120" width="34" height="34" rx="2"/><path d="M140 137 h34"/>
      <path d="M118 98 l16 16" class="r"/><path d="M134 98 l-16 16" class="r"/>
      <path d="M150 104 l5 -10 l5 10 z" class="r"/>
      <path d="M20 178 H180"/><path d="M20 172 v12"/><path d="M180 172 v12"/>
      <text x="100" y="194">4,20 m</text>`,
    pinnwand: `
      <rect x="10" y="20" width="180" height="150" rx="3"/>
      <rect x="24" y="34" width="46" height="56" transform="rotate(-4 47 62)"/>
      <rect x="112" y="38" width="56" height="42" transform="rotate(3 140 59)"/>
      <rect x="64" y="108" width="54" height="44" transform="rotate(-2 91 130)"/>
      <path d="M126 112 h46 M126 122 h40 M126 132 h44 M126 142 h30"/>
      <circle cx="47" cy="36" r="3.5" class="r"/><circle cx="140" cy="40" r="3.5" class="r"/><circle cx="91" cy="110" r="3.5" class="r"/>
      <path d="M47 36 L91 110 L140 40 Z" class="r"/>`,
    lampe: `
      <path d="M10 186 H190"/><path d="M52 182 q22 -12 44 0"/>
      <path d="M74 176 L60 112 L108 72"/><circle cx="60" cy="112" r="4"/><circle cx="108" cy="72" r="4"/>
      <path d="M100 62 l30 -12 l15 22 l-30 12 z"/>
      <path d="M128 82 L172 178" class="d"/><path d="M116 88 L128 180" class="d"/>
      <path d="M118 182 l10 -12 h52 l-10 12 z"/><path d="M134 176 h22"/>`,
    aktenschrank: `
      <rect x="50" y="22" width="100" height="164" rx="3"/>
      <path d="M50 78 H150"/><path d="M50 132 H150"/>
      <rect x="38" y="42" width="100" height="46" rx="2"/><path d="M50 22 L38 42"/><path d="M150 22 L138 42"/>
      <path d="M48 42 v-11 h16 v11"/><path d="M70 42 v-15 h16 v15"/><path d="M96 42 v-9 h16 v9"/><path d="M116 42 v-13 h14 v13"/>
      <path d="M76 66 h24"/><rect x="78" y="50" width="20" height="8"/>
      <path d="M88 108 h24"/><rect x="90" y="92" width="20" height="8"/>
      <path d="M88 162 h24"/><rect x="90" y="146" width="20" height="8"/>
      <text x="100" y="58" class="rt">2001</text>`,
    kamera: `
      <rect x="30" y="74" width="140" height="80" rx="8"/><path d="M30 92 H170"/>
      <circle cx="100" cy="116" r="30"/><circle cx="100" cy="116" r="19"/><circle cx="100" cy="116" r="6"/>
      <rect x="44" y="60" width="30" height="14" rx="2"/>
      <path d="M128 74 V48 h34 v26"/><circle cx="145" cy="60" r="9"/>
      <path d="M30 100 q-18 30 0 70"/><path d="M170 100 q18 30 0 70"/>`,
    marker: `
      <path d="M22 176 l14 -36 h22 l14 36 z"/><text x="47" y="168">1</text>
      <path d="M108 176 l12 -30 h18 l12 30 z"/><text x="129" y="170">2</text>
      <path d="M20 190 H180"/><path d="M40 190 v-6 M60 190 v-6 M80 190 v-9 M100 190 v-6 M120 190 v-6 M140 190 v-9 M160 190 v-6"/>
      <path d="M160 120 l14 14" class="r"/><path d="M174 120 l-14 14" class="r"/>`,
    schreibmaschine: `
      <path d="M65 96 V28 H135 V96"/><path d="M76 44 h48 M76 54 h42 M76 64 h48 M76 74 h28"/>
      <rect x="34" y="94" width="132" height="14" rx="7"/><path d="M166 100 l18 -10"/>
      <path d="M30 172 L46 110 H154 L170 172 Z"/>
      <circle cx="62" cy="134" r="4"/><circle cx="78" cy="134" r="4"/><circle cx="94" cy="134" r="4"/><circle cx="110" cy="134" r="4"/><circle cx="126" cy="134" r="4"/><circle cx="142" cy="134" r="4"/>
      <circle cx="70" cy="150" r="4"/><circle cx="86" cy="150" r="4"/><circle cx="102" cy="150" r="4"/><circle cx="118" cy="150" r="4"/><circle cx="134" cy="150" r="4"/>
      <path d="M80 162 h40"/>`,
    telefon: `
      <path d="M40 172 Q40 122 70 116 H130 Q160 122 160 172 Z"/>
      <path d="M30 100 Q30 80 50 80 H150 Q170 80 170 100 L160 108 Q150 95 140 95 H60 Q50 95 40 108 Z"/>
      <circle cx="100" cy="146" r="22"/><circle cx="100" cy="146" r="7"/>
      <circle cx="100" cy="130" r="3"/><circle cx="112" cy="134" r="3"/><circle cx="116" cy="146" r="3"/><circle cx="112" cy="158" r="3"/><circle cx="88" cy="158" r="3"/><circle cx="84" cy="146" r="3"/><circle cx="88" cy="134" r="3"/>
      <path d="M40 160 q-14 4 -8 12 t-8 12 t-8 12 t-6 10"/>`,
  };

  /* Abschnitt → Zeichnungen mit Position (CSS-Werte) */
  const ORTE = [
    ["#worte .buehne", [["tatortskizze", "left:2%;top:8%;width:clamp(180px,26vw,340px)", "-6deg"], ["pinnwand", "right:2%;bottom:6%;width:clamp(170px,24vw,320px)", "4deg", "breit"]]],
    ["#neu .buehne", [["lampe", "left:3%;bottom:4%;width:clamp(170px,22vw,300px)", "0deg"]]],
    ["#akten", [["aktenschrank", "right:2%;top:60px;width:clamp(160px,20vw,280px)", "3deg"]]],
    ["#kanaele", [["kamera", "left:3%;top:40px;width:clamp(160px,20vw,280px)", "-5deg"], ["marker", "right:3%;bottom:30px;width:clamp(150px,18vw,260px)", "0deg", "breit"]]],
    ["#kontakt", [["schreibmaschine", "left:1%;top:30px;width:clamp(160px,20vw,280px)", "-4deg"], ["telefon", "right:2%;bottom:20px;width:clamp(150px,18vw,260px)", "5deg", "breit"]]],
  ];

  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("an"); io.unobserve(e.target); }
  }), { threshold: 0.35 });

  ORTE.forEach(([sel, liste]) => {
    const ziel = document.querySelector(sel);
    if (!ziel) return;
    if (getComputedStyle(ziel).position === "static") ziel.style.position = "relative";
    liste.forEach(([name, pos, dreh, nurBreit]) => {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 200 200");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("class", "zg zg-" + name + (nurBreit ? " nur-breit" : "") + (ruhig ? " an" : ""));
      svg.style.cssText = pos + `;--dreh:${dreh}`;
      svg.innerHTML = Z[name];
      [...svg.querySelectorAll("path,rect,circle")].forEach((el, i) => {
        el.setAttribute("pathLength", "1");
        el.style.setProperty("--i", i);
      });
      ziel.prepend(svg);
      io.observe(svg);
    });
  });

  /* Lampe verschwindet, sobald Titel und Knöpfe der Akte erscheinen */
  const neu = document.getElementById("neu"), lampe = document.querySelector(".zg-lampe");
  if (neu && lampe) {
    const pruef = () => {
      const r = neu.getBoundingClientRect();
      const q = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      lampe.style.opacity = (0.24 * (1 - Math.min(1, Math.max(0, (q - 0.55) / 0.15)))).toFixed(3);
    };
    addEventListener("scroll", pruef, { passive: true }); pruef();
  }
})();
