/* BiòSS — interazioni */
(function () {
  const root = document.documentElement;
  root.classList.add('js');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Logo: dal centro della pagina all'header (Bruno) ---------- */
  const brand = document.getElementById('brand');
  const header = document.getElementById('header');
  const hero = document.querySelector('.hero');
  // stile del logo in apertura (impostato in testi.js): "bruno" oppure "scorrimento"
  const scrollMode = !!hero && /^scorr/i.test(String(window.LOGO_STILE || 'bruno'));
  root.classList.toggle('logo-scroll', scrollMode);
  // sfondo del sito (impostato in testi.js): "carta" oppure "instagram"
  root.classList.toggle('bg-ig', /^insta/i.test(String(window.SFONDO || '')));
  // versione del logo al centro dell'apertura (impostata in testi.js)
  const apertura = String(window.LOGO_APERTURA || 'completo').toLowerCase();
  if (hero) {
    root.classList.add('ap-' + apertura);
    if (apertura === 'icona-bioss') brand.querySelector('.brand__word use').setAttribute('href', '#logo-bioss');
    if (apertura === 'verticale') {
      // BiòSS sopra, "Le bollicine di Castelvetro" nella fascia sotto: esce quando la scritta sale
      brand.querySelector('.brand__word').innerHTML =
        '<svg class="brand__ink bw-v-bioss" aria-hidden="true" focusable="false"><use href="#logo-v-bioss"/></svg>' +
        '<span class="bw-v-clip"><svg class="brand__ink bw-v-motto" aria-hidden="true" focusable="false"><use href="#logo-v-motto"/></svg></span>';
    }
    if (apertura === 'icona-bioss-bollicine') {
      // due livelli: BiòSS sopra, "Le bollicine di Castelvetro" in una fascia che lo nasconde finché non esce da sotto
      brand.querySelector('.brand__word').innerHTML =
        '<svg class="brand__ink bw-bioss" aria-hidden="true" focusable="false"><use href="#logo-word-bioss"/></svg>' +
        '<span class="bw-clip"><svg class="brand__ink bw-motto" aria-hidden="true" focusable="false"><use href="#logo-word-motto"/></svg></span>';
    }
  }
  const mark = brand.querySelector('.brand__mark');
  const word = brand.querySelector('.brand__word');
  let W = 0, Mw = 0;
  let H = 0, vh = 0, headerH = 64, target = 36;

  function measure() {
    vh = window.innerHeight;
    H = brand.offsetHeight;
    W = brand.offsetWidth;
    Mw = mark.offsetWidth;
    headerH = header.offsetHeight;
    target = window.innerWidth < 860 ? 30 : 38;
    // posiziona la frase del hero subito sotto il logo
    if (hero) hero.style.setProperty('--logo-offset', (H / 2 + 28) + 'px');
  }

  const clamp01 = v => Math.min(1, Math.max(0, v));
  const easeOut = t => 1 - (1 - t) * (1 - t);   // parte alla stessa velocità della pagina, poi rallenta
  const smooth = t => t * t * (3 - 2 * t);      // morbida all'inizio e alla fine
  let L = 1;                                    // quanti pixel di scorrimento servono per arrivare nell'header

  // Un unico movimento, legato allo scorrimento:
  // il logo sale insieme alla pagina mentre la scritta BiòSS si apre accanto all'icona,
  // poi rallenta e si posa nell'header. Nelle pagine dei vini è già nell'header.
  function render(y) {
    // il centro del logo va dal centro dello schermo al centro dell'header
    const startC = vh / 2;
    const endC = headerH / 2;
    const D = Math.max(1, startC - endC);
    L = 2 * D;                                  // con easeOut, all'inizio il centro sale 1:1 con la pagina
    const p = hero ? easeOut(clamp01(y / L)) : 1;
    const r = hero ? smooth(clamp01(y / (L * 0.65))) : 1;
    const s = 1 + (target / H - 1) * p;
    const ty = startC - D * p - H * s / 2;
    const rw = r * (1 - p);                       // apertura effettiva della scritta
    const dx = (1 - rw) * (W - Mw) / 2 * s;     // l'icona resta al centro quando la scritta è chiusa
    brand.style.transform = `translate(-50%, ${ty.toFixed(2)}px) translateX(${dx.toFixed(2)}px) scale(${s.toFixed(4)})`;
    word.style.setProperty('--r', (r * (1 - p)).toFixed(4));   // nella testata resta solo l'icona
  }

  // la posizione mostrata "insegue" quella reale: niente scatti con la rotella del mouse
  let shown = window.scrollY, raf = 0, last = 0;
  function tick(now) {
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;
    const y = window.scrollY;
    shown += (y - shown) * (reduced ? 1 : 1 - Math.exp(-dt / 110));
    if (Math.abs(y - shown) < 0.3) shown = y;
    if (scrollMode) {
      render(shown);
      header.classList.toggle('is-solid', y > L * 0.95);
      hero.classList.toggle('is-leaving', y > vh * 0.04);
    } else {
      shown = y;
      headroom(y);
    }
    parallax();
    if (shown !== y) raf = requestAnimationFrame(tick);
    else { raf = 0; last = 0; }
  }
  // Testata come bruno.co: sparisce scorrendo giù, ricompare tornando su.
  // Il logo piccolo nella testata compare quando il logo grande è uscito dallo schermo.
  let lastY = window.scrollY, upAcc = 0, hidden = false;
  function headroom(y) {
    const dy = y - lastY;
    lastY = y;
    const menuOpen = document.getElementById('menuBtn').getAttribute('aria-expanded') === 'true';
    if (y < 60 || menuOpen) { hidden = false; upAcc = 0; }
    else if (dy > 0) { hidden = true; upAcc = 0; }
    else if (dy < 0) { upAcc -= dy; if (upAcc > 60) hidden = false; }
    header.classList.toggle('is-hidden', hidden);
    header.classList.toggle('is-solid', y > 60);
    header.classList.toggle('show-logo', !hero || y > vh * 0.5);
  }
  function update() { shown = window.scrollY; tick(performance.now()); }
  function onScroll() { if (!raf) raf = requestAnimationFrame(tick); }

  /* ---------- Apertura: l'icona si disegna, poi BiòSS esce dall'icona ---------- */
  // Il contorno di ogni linea dell'icona viene tracciato progressivamente (come disegnato in quel momento),
  // poi le linee si riempiono; infine la scritta scorre fuori dall'icona e il logo intero si ricentra.
  // Se INTRO_PAUSA_GIORNI (testi.js) è maggiore di 0, dopo la prima visita il logo compare già composto per quei giorni.
  // Il browser ricorda solo la data dell'ultima volta (nessun cookie, nessun dato inviato).
  const INTRO_KEY = 'bioss-intro', INTRO_PAUSA = (+window.INTRO_PAUSA_GIORNI || 0) * 24 * 60 * 60 * 1000;
  function introGiaVista() {
    if (!INTRO_PAUSA) return false;   // pausa spenta: l'animazione parte a ogni visita
    if (/[?&]intro\b/.test(location.search)) return false;   // index.html?intro = rivedila sempre (per le prove)
    try {
      const t = +localStorage.getItem(INTRO_KEY);
      if (t && Date.now() - t < INTRO_PAUSA) return true;
      localStorage.setItem(INTRO_KEY, String(Date.now()));
    } catch (e) {}
    return false;
  }
  // PROVA: apertura lunga "racconto" (solo con il logo verticale); RAC = di quanto slitta il disegno del marchio
  const racconto = !!window.INTRO_RACCONTO && apertura === 'verticale', RAC = 8450;
  (function introLogo() {
    if (!hero || scrollMode || reduced) return;
    if (introGiaVista()) { root.classList.add('intro-vista'); return; }
    const sym = document.getElementById('logo-mark');
    const svg = mark.querySelector('svg');
    if (!sym || !svg) return;
    const NS = 'http://www.w3.org/2000/svg';
    const d = sym.querySelector('path').getAttribute('d');
    svg.setAttribute('viewBox', sym.getAttribute('viewBox'));
    svg.textContent = '';
    const fill = document.createElementNS(NS, 'path');
    fill.setAttribute('d', d); fill.setAttribute('fill-rule', 'evenodd'); fill.setAttribute('class', 'intro-fill');
    svg.appendChild(fill);
    d.split(/(?=M )/).forEach(sub => {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', sub.trim()); p.setAttribute('pathLength', '1'); p.setAttribute('class', 'intro-line');
      svg.appendChild(p);
    });
    root.classList.add('intro');
    if (racconto) { root.classList.add('intro-racconto'); root.style.setProperty('--rac', RAC + 'ms'); raccontoPrelude(svg); }
    else lorenzPrelude();
    // la scritta c'è: all'inizio l'icona sta al centro, poi si sposta mentre BiòSS esce
    const hasWord = getComputedStyle(word).display !== 'none';
    if (hasWord) brand.style.setProperty('--shift', (apertura === 'verticale' ? (brand.offsetHeight - mark.offsetHeight) / 2 : (brand.offsetWidth - mark.offsetWidth) / 2) + 'px');
  })();

  /* ---------- Preludio: l'attrattore di Lorenz che "cristallizza" nell'icona ---------- */
  // Una sola linea sottile percorre la traiettoria vera dell'attrattore (sigma 10, rho 28, beta 8/3),
  // ruotando un poco in 3D; poi si stringe sulle proporzioni dell'icona e svanisce mentre l'icona si disegna.
  function lorenzPrelude() {
    const cv = document.createElement('canvas');
    cv.className = 'intro-lorenz'; cv.setAttribute('aria-hidden', 'true');
    mark.appendChild(cv);
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const color = getComputedStyle(root).getPropertyValue('--logo-color').trim() || '#171513';
    // traiettoria
    const N = 5200, pts = new Float32Array(N * 3);
    let x = 0.1, y = 0, z = 0; const dt = 0.0065;
    for (let i = -400; i < N; i++) {
      const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - (8 / 3) * z;
      x += dx * dt; y += dy * dt; z += dz * dt;
      if (i >= 0) { pts[i * 3] = x; pts[i * 3 + 1] = y; pts[i * 3 + 2] = z; }
    }
    const DRAW = 2100, MORPH0 = 1500, END = 2700;   // ms
    const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const clamp = v => Math.min(1, Math.max(0, v));
    let W = 0, H = 0, dpr = 1, Hm = 1;
    function size() {
      Hm = mark.offsetHeight; dpr = Math.min(2, window.devicePixelRatio || 1);
      W = Hm * 2.6; H = Hm * 1.9;
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    }
    size();
    const t0 = performance.now();
    function frame(now) {
      const t = now - t0;
      const draw = easeIO(clamp(t / DRAW));          // quanto della traiettoria è tracciato
      const m = easeIO(clamp((t - MORPH0) / (END - MORPH0)));   // passaggio al logo
      const th = (1 - easeIO(clamp(t / 2300))) * 1.1;          // rotazione 3D che si ferma
      const sc = (Hm / 40) * (1.35 - 0.45 * m);       // si stringe verso l'icona
      const kx = 1 - 0.45 * m;                        // e prende le proporzioni dell'icona
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = 1 - m;
      ctx.strokeStyle = color; ctx.lineWidth = 1.15; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      const n = Math.max(2, Math.floor(draw * N)), CH = 14, step = Math.ceil(n / CH);
      const cx = W / 2, cy = H / 2, c = Math.cos(th), s = Math.sin(th);
      for (let k = 0; k < CH; k++) {                  // la parte più recente è più intensa (scia)
        const a = Math.max(0, k * step - 1), b = Math.min(n, (k + 1) * step); if (b - a < 2) continue;
        ctx.globalAlpha = (1 - m) * (0.22 + 0.73 * (k + 1) / CH);
        ctx.beginPath();
        for (let i = a; i < b; i++) {
          const px = pts[i * 3], py = pts[i * 3 + 1], pz = pts[i * 3 + 2];
          const xr = px * c - py * s;                 // rotazione attorno all'asse z
          const sx = cx - (pz - 24) * sc * kx, sy = cy + xr * sc;   // lobi uno sopra l'altro, come nell'icona
          if (i === a) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
      if (t < END) requestAnimationFrame(frame); else cv.remove();
    }
    requestAnimationFrame(frame);
  }

  /* ---------- PROVA: apertura "racconto" (INTRO_RACCONTO in testi.js) ---------- */
  // Sei momenti, come nello schema: il tempo crea (primo anello dell'attrattore), affina (la farfalla),
  // cambia (la linea diventa bottiglia); tempo e spazio formano lo spaziotempo (bollicine nel cubo);
  // la gravità lo altera; insieme fanno BiòSS (le bollicine cadono sulle linee del marchio, che si disegna).
  // Un tocco, un tasto o lo scorrimento saltano il racconto.
  function raccontoPrelude(markSvg) {
    const TX = window.TESTI || {};
    let li = 0;
    li = ({ it: 0, en: 1, de: 2 })[document.documentElement.lang] || 0;
    const tx = k => { const v = TX[k]; return v ? (v[li] != null ? v[li] : v[0]) : ''; };
    const CAP = [1, 2, 3, 4, 5, 6].map(n => [tx('rac.' + n), tx('rac.' + n + 's')]);

    const box = document.createElement('div');
    box.className = 'rac'; box.setAttribute('aria-hidden', 'true');
    const cv = document.createElement('canvas');
    const cap = document.createElement('p');
    cap.className = 'rac__cap';
    box.append(cv, cap);
    brand.parentElement.insertBefore(box, brand);
    const ctx = cv.getContext('2d');
    if (!ctx) { box.remove(); return; }
    const cs = getComputedStyle(root);
    const INK = cs.getPropertyValue('--ink').trim() || '#171513';
    const MUTED = cs.getPropertyValue('--muted').trim() || '#5C554D';
    const RED = cs.getPropertyValue('--red').trim() || '#C6212A';

    // tempi (millisecondi)
    const T1 = 1800, T2 = 3700, T3 = 5500, T4 = 7300, T5 = 9000, DRAW0 = RAC + 1550, CAPEND = RAC + 3050, END = DRAW0 + 1000;
    const START = [0, T1, T2, T3, T4, T5], STOP = [T1, T2, T3, T4, T5, CAPEND];
    const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const easeO = t => 1 - Math.pow(1 - t, 3);
    const clamp = v => Math.min(1, Math.max(0, v));
    const lerp = (a, b, k) => a + (b - a) * k;

    // misure
    const Hm = mark.offsetHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.min(window.innerWidth - 16, Hm * 3.2), H = Hm * 1.9, cx = W / 2, cy = H / 2;
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cap.style.top = (cy + Hm * 0.9) + 'px';

    // 1-2) traiettoria: parte accanto a un punto fisso, gira su un solo lobo (l'anello), poi apre la farfalla
    const C0 = Math.sqrt(72), dt = 0.0065, tmp = [];
    let x = C0 + 0.8, y = C0 + 0.8, z = 27, n1 = -1;
    for (let i = 0; i < 9000; i++) {
      const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - (8 / 3) * z;
      x += dx * dt; y += dy * dt; z += dz * dt;
      tmp.push(x, y, z);
      if (n1 < 0 && x < 0) n1 = i;
      if (n1 >= 0 && i > n1 + 4200) break;
    }
    if (n1 < 0) n1 = Math.floor(tmp.length / 9);
    const N = tmp.length / 3, pts = Float32Array.from(tmp);

    // 3) bottiglia: la stessa linea passa più volte sul profilo, come un segno a pennello
    const KEYS = [[-1, .115], [-.93, .14], [-.86, .115], [-.45, .12], [-.2, .22], [0, .34], [.1, .365], [.9, .365], [.97, .33], [1, .25]];
    const wAt = yy => {
      for (let k = 1; k < KEYS.length; k++) if (yy <= KEYS[k][0]) {
        const a = KEYS[k - 1], b = KEYS[k], u = (yy - a[0]) / (b[0] - a[0]);
        return lerp(a[1], b[1], (1 - Math.cos(Math.PI * u)) / 2);
      }
      return KEYS[KEYS.length - 1][1];
    };
    const BH = Hm * 0.72, out = [];
    for (let k = 0; k <= 120; k++) { const yy = -1 + 2 * k / 120; out.push([wAt(yy) * BH, yy * BH]); }
    for (let k = 1; k < 16; k++) out.push([lerp(.25, -.25, k / 16) * BH, BH]);
    for (let k = 0; k <= 120; k++) { const yy = 1 - 2 * k / 120; out.push([-wAt(yy) * BH, yy * BH]); }
    for (let k = 1; k < 10; k++) out.push([lerp(-.115, .115, k / 10) * BH, -BH]);
    const cum = [0];
    for (let k = 1; k <= out.length; k++) { const a = out[k - 1], b = out[k % out.length]; cum.push(cum[k - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
    const PER = cum[cum.length - 1], TURNS = 5, bx = new Float32Array(N), by = new Float32Array(N), jit = Hm / 300;
    for (let i = 0, k = 0; i < N; i++) {
      const u = (i / N * TURNS) % 1 * PER;
      if (u < cum[k]) k = 0;
      while (cum[k + 1] < u) k++;
      const a = out[k], b = out[(k + 1) % out.length], f = (u - cum[k]) / (cum[k + 1] - cum[k] || 1);
      const turn = Math.floor(i / N * TURNS), s = 1 + 0.03 * Math.sin(turn * 2.4 + 1);
      bx[i] = lerp(a[0], b[0], f) * s + jit * (2.4 * Math.sin(i * 0.013 + 1.7) + 1.4 * Math.sin(i * 0.0041));
      by[i] = lerp(a[1], b[1], f) * (1 + 0.012 * Math.sin(turn * 1.7)) + jit * (2.0 * Math.sin(i * 0.011 + 0.4) + 1.2 * Math.sin(i * 0.0047 + 2));
    }

    // 4-5) bollicine nel cubo (posizioni fisse, sempre uguali)
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const NB = 44, bub = [];
    for (let j = 0; j < NB; j++) bub.push({
      p: [rnd() * 1.7 - .85, rnd() * 1.7 - .85, rnd() * 1.7 - .85], r: 0.035 + 0.1 * rnd() * rnd(),
      sx: (rnd() - .5) * 0.5 * BH, sy: (0.1 + rnd() * 0.75) * BH, rot: rnd() * Math.PI, st: 0.4 + 0.6 * rnd(), d: rnd()
    });
    const V = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
    const E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    const S = Hm * 0.5;
    function p3(p, w, t, a) {
      let X = p[0], Y = p[1], Z = p[2];
      if (w > 0) {
        const ph = t * 0.0012;
        const dX = 0.20 * Math.sin(2.2 * Y + 1.4 * Z + ph), dY = 0.17 * Math.sin(2.0 * X - 1.2 * Z + 1.3 + ph * 0.8), dZ = 0.18 * Math.sin(1.8 * X + 2.1 * Y + 2.1);
        const pull = 1 - 0.22 * w * Math.exp(-(X * X + Y * Y + Z * Z) * 0.6);
        X = (X + w * dX) * pull; Y = (Y + w * dY) * pull; Z = (Z + w * dZ) * pull;
      }
      const ca = Math.cos(a), sa = Math.sin(a), x1 = X * ca + Z * sa, z1 = -X * sa + Z * ca;
      const cb = Math.cos(0.3), sb = Math.sin(0.3), y2 = Y * cb - z1 * sb, z2 = Y * sb + z1 * cb;
      const f = 3.4 / (3.4 + z2);
      return [cx + x1 * S * f, cy + y2 * S * f, f];
    }

    // 6) arrivo sulle linee del marchio
    let targets = null;
    function markTargets() {
      const lines = [...markSvg.querySelectorAll('.intro-line')], lens = lines.map(l => l.getTotalLength());
      const tot = lens.reduce((a, b) => a + b, 0), r = markSvg.getBoundingClientRect(), c = cv.getBoundingClientRect();
      const vb = markSvg.viewBox.baseVal, kx = r.width / vb.width, ky = r.height / vb.height;
      targets = bub.map((b, j) => {
        let u = (j + 0.5) / NB * tot, k = 0;
        while (k < lens.length - 1 && u > lens[k]) { u -= lens[k]; k++; }
        const p = lines[k].getPointAtLength(Math.min(u, lens[k]));
        return [r.left - c.left + (p.x - vb.x) * kx, r.top - c.top + (p.y - vb.y) * ky];
      });
    }

    let done = false, lastCap = -1;
    const EV = ['pointerdown', 'keydown', 'wheel', 'touchstart'];
    function fine() { done = true; box.remove(); EV.forEach(e => window.removeEventListener(e, salta)); }
    function salta() { if (done) return; root.classList.add('intro-skip'); fine(); }
    EV.forEach(e => window.addEventListener(e, salta, { passive: true }));

    const FISSO = +((location.search.match(/[?&]rac=(\d+)/) || [])[1] || 0);   // per le prove: index.html?intro&rac=4500 ferma il racconto a 4,5 secondi
    const t0 = performance.now();
    function frame(now) {
      if (done) return;
      const t = FISSO || now - t0;
      // didascalia
      const ci = t < T1 ? 0 : t < T2 ? 1 : t < T3 ? 2 : t < T4 ? 3 : t < T5 ? 4 : 5;
      if (ci !== lastCap) { lastCap = ci; cap.innerHTML = CAP[ci][0] + (CAP[ci][1] ? '<small>' + CAP[ci][1] + '</small>' : ''); }
      cap.style.opacity = (clamp((t - START[ci] - 80) / 300) * clamp((STOP[ci] - t) / 250)).toFixed(3);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // linea: anello -> farfalla -> bottiglia
      const lineA = 1 - clamp((t - T3) / 700);
      if (lineA > 0) {
        const n = t < T1 ? Math.max(2, Math.floor(n1 * easeIO(clamp(t / (T1 - 250)))))
                         : Math.floor(n1 + (N - n1) * easeIO(clamp((t - T1) / (T2 - T1 - 350))));
        const pan = easeIO(clamp((t - T1) / 1000)), th = -0.42 * (1 - easeIO(clamp(t / T2)));
        const c = Math.cos(th), s = Math.sin(th), sc = lerp(Hm / 17, Hm / 30, pan);
        const camx = C0 * (c - s) * (1 - pan), camz = lerp(27, 25, pan);
        const m = easeIO(clamp((t - T2) / 1100));
        ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        const CH = 14, step = Math.ceil(n / CH);
        for (let k = 0; k < CH; k++) {
          const a = Math.max(0, k * step - 1), b = Math.min(n, (k + 1) * step); if (b - a < 2) continue;
          ctx.globalAlpha = lineA * lerp(0.22 + 0.73 * (k + 1) / CH, 0.8, m);
          ctx.beginPath();
          for (let i = a; i < b; i++) {
            const xr = pts[i * 3] * c - pts[i * 3 + 1] * s;
            let sx = cx + (xr - camx) * sc, sy = cy - (pts[i * 3 + 2] - camz) * sc;
            if (m > 0) { sx = lerp(sx, cx + bx[i], m); sy = lerp(sy, cy + by[i], m); }
            if (i === a) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
          }
          ctx.stroke();
        }
        const lab = clamp((t - T2 - 950) / 400) * lineA;   // la piccola etichetta rossa
        if (lab > 0) { ctx.globalAlpha = lab; ctx.fillStyle = RED; ctx.fillRect(cx - BH * 0.1, cy + BH * 0.36, BH * 0.2, BH * 0.085); }
      }

      // cubo e bollicine
      if (t > T3) {
        const tt = t - T3, a = 0.55 + 0.00012 * tt, w = easeIO(clamp((t - T4) / 1200));
        const g6 = t > T5;
        if (g6 && !targets) markTargets();
        const cubeA = clamp(tt / 500) * (1 - clamp((t - T5) / 700)), grow = easeIO(clamp(tt / 1100));
        const shrink = 1 - 0.35 * easeIO(clamp((t - T5) / 900));
        if (cubeA > 0) {
          ctx.globalAlpha = cubeA * 0.85; ctx.strokeStyle = MUTED; ctx.lineWidth = 1;
          for (const e of E) {
            const A = V[e[0]], B = V[e[1]], SEG = 14, upto = Math.max(1, Math.round(SEG * grow));
            ctx.beginPath();
            for (let k = 0; k <= upto; k++) {
              const u = k / SEG, q = p3([lerp(A[0], B[0], u) * shrink, lerp(A[1], B[1], u) * shrink, lerp(A[2], B[2], u) * shrink], w, t, a);
              if (k === 0) ctx.moveTo(q[0], q[1]); else ctx.lineTo(q[0], q[1]);
            }
            ctx.stroke();
          }
        }
        const fade = 1 - clamp((t - DRAW0) / 800);
        ctx.fillStyle = INK;
        for (let j = 0; j < NB; j++) {
          const b = bub[j], q = easeO(clamp((tt - b.d * 500) / 900));
          if (q <= 0) continue;
          const P = p3(b.p, w, t, a);
          let X = lerp(cx + b.sx, P[0], q), Y = lerp(cy + b.sy, P[1], q), R = b.r * S * P[2] * q;
          let rx = R * (1 + 0.55 * w * b.st), ry = R * (1 - 0.3 * w * b.st);
          if (g6) {
            const g = easeIO(clamp((t - T5 - b.d * 250) / 850));
            X = lerp(X, targets[j][0], g); Y = lerp(Y, targets[j][1], g);
            rx = lerp(rx, 1.3, g); ry = lerp(ry, 1.3, g);
          }
          ctx.globalAlpha = fade * clamp(q * 3);
          ctx.beginPath(); ctx.ellipse(X, Y, Math.max(.1, rx), Math.max(.1, ry), b.rot, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (t < CAPEND + 300) requestAnimationFrame(frame); else fine();
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Parallasse leggera sulle colonne sfalsate ---------- */
  const parallaxEls = reduced ? [] : [...document.querySelectorAll('[data-parallax]')];
  const bleedImgs = reduced ? [] : [...document.querySelectorAll('.bleed__img, .quote__img')];
  function parallax() {
    for (const el of parallaxEls) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const k = parseFloat(el.dataset.parallax) || 0.1;
      const c = r.top + r.height / 2 - vh / 2;
      el.style.transform = `translateY(${(-c * k).toFixed(1)}px)`;
    }
    for (const el of bleedImgs) {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      const c = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.transform = `translateY(${(c * 7).toFixed(2)}%)`;
    }
  }

  measure(); update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { measure(); update(); });
  if (document.fonts) document.fonts.ready.then(() => { measure(); update(); });

  /* ---------- Pagina visite: pulsante di prenotazione ---------- */
  // con un link di pagamento in testi.js (LINK_PRENOTAZIONE) porta lì; altrimenti ai messaggi Instagram
  const prenota = document.getElementById('prenotaDegustazione');
  if (prenota) {
    const link = String(window.LINK_PRENOTAZIONE || '').trim();
    if (link) prenota.href = link;
  }

  /* ---------- Foto: caricate in anticipo ---------- */
  // Le foto con loading="lazy" partono da sole solo quando sono quasi sullo schermo (in Firefox molto tardi).
  // Qui le facciamo partire quando mancano circa due schermate, e le decodifichiamo subito:
  // quando ci si arriva scorrendo sono già pronte.
  const lazyImgs = [...document.querySelectorAll('img[loading="lazy"]')];
  function warm(img) {
    if (img.dataset.warm) return;
    img.dataset.warm = '1';
    img.loading = 'eager';
    if (img.decode) img.decode().catch(() => {});
  }
  if ('IntersectionObserver' in window) {
    const pio = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { warm(e.target); pio.unobserve(e.target); }
    }, { rootMargin: '200% 0px 200% 0px' });
    lazyImgs.forEach(img => pio.observe(img));
  }
  // a pagina caricata, quando il browser è libero, scarica piano piano anche tutte le altre
  window.addEventListener('load', () => {
    const idle = window.requestIdleCallback || (cb => setTimeout(cb, 400));
    let i = 0;
    (function next() { if (i >= lazyImgs.length) return; warm(lazyImgs[i++]); idle(next); })();
  });

  /* ---------- Rivelazioni allo scroll ---------- */
  // una foto si apre solo quando è davvero pronta (scaricata e decodificata), così non si apre mai sul vuoto
  function imgReady(el) {
    const img = el.querySelector('img');
    if (!img || (img.complete && img.naturalWidth)) return Promise.resolve();
    warm(img);
    return new Promise(res => {
      const done = () => res();
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
      setTimeout(done, 2500);              // rete di sicurezza: non aspettare all'infinito
    }).then(() => img.decode ? img.decode().catch(() => {}) : null);
  }
  function reveal(el) {
    if (el.dataset.revealing) return;
    el.dataset.revealing = '1';
    io.unobserve(el);
    if (el.classList.contains('reveal-img')) imgReady(el).then(() => el.classList.add('is-in'));
    else el.classList.add('is-in');
  }
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) reveal(e.target);
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  const revealEls = [...document.querySelectorAll('.reveal, .reveal-img, .grapes-bars')];
  revealEls.forEach(el => io.observe(el));
  // rete di sicurezza: se un elemento è già sullo schermo ma non è stato rivelato, lo mostro comunque
  function revealCheck() {
    for (const el of revealEls) {
      if (el.dataset.revealing) continue;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95 && r.bottom > 0) reveal(el);
    }
  }
  window.addEventListener('scroll', revealCheck, { passive: true });
  window.addEventListener('load', revealCheck);
  setTimeout(revealCheck, 1500);
  // righe del manifesto, una dopo l'altra
  const lines = document.querySelectorAll('.manifesto .line');
  const lio = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) {
      lines.forEach((l, i) => setTimeout(() => l.classList.add('is-in'), reduced ? 0 : i * 180));
      lio.disconnect();
    }
  }, { rootMargin: '0px 0px -15% 0px' });
  if (lines.length) lio.observe(lines[0]);

  /* ---------- Voce di menu attiva ---------- */
  const navLinks = [...document.querySelectorAll('.nav--left a')];
  const sio = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) {
      navLinks.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id ? 'true' : 'false'));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['chi-siamo', 'identita', 'storia', 'oggi', 'vini', 'contatti'].forEach(id => { const s = document.getElementById(id); if (s) sio.observe(s); });

  /* ---------- Menu mobile ---------- */
  const menu = document.getElementById('menu');
  const menuBtn = document.getElementById('menuBtn');
  const menuLabel = menuBtn.querySelector('span');
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
      menu.querySelector('a').focus();
    } else {
      menu.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(() => { if (menuBtn.getAttribute('aria-expanded') === 'false') menu.hidden = true; }, 350);
    }
    menuLabel.textContent = open ? t('nav.close') : t('nav.menu');
  }
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- Ultime foto da Instagram (feed Behold, impostato in testi.js) ---------- */
  const instaGrid = document.getElementById('instaGrid');
  const feed = String(window.INSTAGRAM_FEED || '').trim();
  if (instaGrid && feed && window.fetch) {
    const url = /^https?:\/\//.test(feed) ? feed : 'https://feeds.behold.so/' + feed;
    const count = Math.max(1, Math.min(12, parseInt(window.INSTAGRAM_FOTO, 10) || 4));
    fetch(url)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(data => {
        const posts = (Array.isArray(data) ? data : data.posts || [])
          .filter(p => p && p.permalink)
          .slice(0, count);
        if (!posts.length) return;
        instaGrid.innerHTML = '';
        for (const p of posts) {
          const src = (p.sizes && (p.sizes.medium || p.sizes.small || p.sizes.large) || {}).mediaUrl
            || (p.mediaType === 'VIDEO' ? p.thumbnailUrl : p.mediaUrl);
          if (!src) continue;
          const caption = String(p.prunedCaption || p.caption || '').replace(/\s+/g, ' ').trim();
          const li = document.createElement('li');
          const a = document.createElement('a');
          a.href = p.permalink; a.target = '_blank'; a.rel = 'noopener';
          a.setAttribute('aria-label', 'Instagram: ' + (caption.slice(0, 80) || '@bioss.wine'));
          const img = document.createElement('img');
          img.src = src; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
          a.appendChild(img); li.appendChild(a); instaGrid.appendChild(li);
        }
      })
      .catch(() => { /* feed non raggiungibile: restano le foto di riserva */ });
  }

  /* ---------- Lingua IT / EN / DE ---------- */
  // i testi stanno in testi.js (window.TESTI = { nome: [italiano, inglese, tedesco] });
  // quelli scritti nell'HTML restano come riserva se testi.js manca
  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const TESTI = window.TESTI || {};
  const IT = { 'nav.menu': 'Menu', 'nav.close': 'Chiudi' }, EN = {}, DE = {};
  nodes.forEach(n => { IT[n.dataset.i18n] = n.innerHTML; });
  for (const k in TESTI) { IT[k] = TESTI[k][0]; EN[k] = TESTI[k][1]; if (TESTI[k][2] != null) DE[k] = TESTI[k][2]; }
  const dict = { it: IT, en: EN, de: DE };
  let lang = 'it';
  function t(key) { return dict[lang][key] ?? EN[key] ?? IT[key] ?? key; }

  // menu a tendina delle lingue
  const langToggle = document.getElementById('langToggle');
  const langList = document.getElementById('langList');
  const langCurrent = document.getElementById('langCurrent');
  function langMenu(open) {
    if (!langToggle || !langList) return;
    langToggle.setAttribute('aria-expanded', String(open));
    langList.hidden = !open;
  }
  if (langToggle) {
    langToggle.addEventListener('click', (e) => { e.stopPropagation(); langMenu(langList.hidden); });
    document.addEventListener('click', (e) => { if (!langList.hidden && !e.target.closest('.lang')) langMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !langList.hidden) { langMenu(false); langToggle.focus(); } });
  }

  function setLang(l) {
    lang = dict[l] ? l : 'it';
    root.lang = lang;
    nodes.forEach(n => { n.innerHTML = t(n.dataset.i18n); });
    document.querySelectorAll('.lang [data-lang]').forEach(b => { if (b.dataset.lang === lang) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    if (langCurrent) langCurrent.textContent = lang.toUpperCase();
    menuLabel.textContent = menuBtn.getAttribute('aria-expanded') === 'true' ? t('nav.close') : t('nav.menu');
  }
  // ogni lingua ha le sue pagine (/, /en/, /de/): il menu delle lingue è fatto di link normali,
  // qui si scrivono solo i testi della lingua della pagina (presi da testi.js, così restano aggiornati)
  setLang(root.lang || 'it');
})();

/* PROVA: scheda organolettica, scelta dell'annata */
document.querySelectorAll('[data-annata]').forEach((sel) => {
  const box = sel.closest('.orga');
  const mostra = () => box.querySelectorAll('[data-anno]').forEach((p) => { p.hidden = p.dataset.anno !== sel.value; });
  sel.addEventListener('change', mostra);
  mostra();
});

/* PROVA: Mulsum in numeri — i numeri si scrivono nel formato della lingua scelta (500.000 / 500,000) */
(() => {
  const els = [...document.querySelectorAll(".mu-num [data-num]")];
  if (!els.length) return;
  const scrivi = () => {
    const l = document.documentElement.lang, loc = l === "en" ? "en-GB" : l === "de" ? "de-DE" : "it-IT";
    els.forEach((e) => { e.textContent = (+e.dataset.num).toLocaleString(loc); });
  };
  new MutationObserver(scrivi).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  scrivi();
})();
