// Trámites Seguros: ES/EN toggle, WhatsApp message builder, live office hours, sample call, scroll road.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WA = "14706618929";

  /* ---------- language ---------- */
  const EN = {
    skip: "Skip to content", nav1: "Services", nav2: "Get a quote", nav3: "Offices", call: "Call",
    h1: "Insurance and paperwork made easy, in Spanish or English.",
    lead: "We quote you on WhatsApp in minutes, comparing several insurers. No appointment, no hassle.",
    ctaWa: "Quote on WhatsApp", ctaCall: "Call", t1: "3 offices in the Atlanta area", t2: "We compare several insurers", t3: "Hablamos español",
    heroAlt: "A smiling family next to their car in front of a Trámites Seguros office",
    svcT: "How can we help?", svcS: "Tap a service and we'll write the WhatsApp message for you.",
    s1: "Auto insurance", s1d: "For your car and your family, at the best price.", s2: "Commercial auto", s2d: "Work trucks and pickups.",
    s3: "Business insurance", s4: "Plates and titles", s4d: "Renewals, registration and title transfers.",
    s5: "Start your business", s5d: "LLC, EIN (Tax ID) and registration.", s6: "Notary", s6d: "We notarize your documents.",
    qT: "Build your message and send it on WhatsApp", qS: "Pick what you need. You'll see the message before you send it, and we'll reply with your price.",
    qL1: "What do you need?", qName: "Your first name", phName: "e.g. Maria", qZip: "ZIP code", qOffice: "Closest office", qAny: "Any",
    qSend: "Open WhatsApp with this message", qFine: "The message opens in your WhatsApp. Nothing is sent until you send it.",
    online: "Replies during office hours", bubIn: "Hi! How can we help you today?",
    howT: "This easy", h1t: "Message us", h1d: "Send us a WhatsApp or a text.", h2t: "We send your price", h2d: "We compare several insurers and give you the best option.",
    h3t: "Done, you're covered", h3d: "Pay by phone or at the nearest office.", carr: "We work with",
    revT: "What our clients say", gr: "Google review", revAll: "See all reviews on Google",
    offT: "Visit us", offS: "Three offices, no appointment needed. Status updates with Atlanta time.",
    clT: "Ready for a quote?", clS: "Message us now. We reply during office hours.", orCall: "or call", or: "or",
    tag: "Your ally every step of the way.", demo: "Demo site prepared by Auto-Mate Labs."
  };
  const ES = {};
  $$("[data-i18n]").forEach((el) => { ES[el.dataset.i18n] ??= el.innerHTML; });
  $$("[data-i18n-ph]").forEach((el) => { ES[el.dataset.i18nPh] ??= el.placeholder; });
  $$("[data-i18n-alt]").forEach((el) => { ES[el.dataset.i18nAlt] ??= el.alt; });

  let lang = "es";
  try { if (localStorage.getItem("ts-lang") === "en") lang = "en"; } catch (e) {}
  const t = (k) => (lang === "en" ? EN[k] : ES[k]) ?? ES[k];
  const setLang = (l) => {
    lang = l;
    try { localStorage.setItem("ts-lang", l); } catch (e) {}
    document.documentElement.lang = l;
    $$("[data-i18n]").forEach((el) => { const v = t(el.dataset.i18n); if (v != null) el.innerHTML = v; });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $$("[data-i18n-alt]").forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    renderDetail(); renderPreview(); renderOffices();
  };
  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

  /* ---------- WhatsApp message builder ---------- */
  const form = $("[data-qform]"), preview = $("[data-preview]");
  const dLabel = $("[data-detail-label]"), dInput = $("[data-detail-input]");
  const SVC = {
    auto:      { es: ["Año, marca y modelo", "Ej. 2019 Toyota Camry", "Quiero cotizar un seguro de auto.", "Vehículo"], en: ["Year, make and model", "e.g. 2019 Toyota Camry", "I'd like a quote for auto insurance.", "Vehicle"] },
    comercial: { es: ["Vehículo y tipo de trabajo", "Ej. F-150, jardinería", "Quiero cotizar un seguro de auto comercial.", "Vehículo y trabajo"], en: ["Vehicle and type of work", "e.g. F-150, landscaping", "I'd like a quote for commercial auto insurance.", "Vehicle and work"] },
    negocio:   { es: ["Tipo de negocio", "Ej. construcción, 3 empleados", "Quiero información de seguro para mi negocio.", "Negocio"], en: ["Type of business", "e.g. construction, 3 employees", "I'd like information on insurance for my business.", "Business"] },
    placas:    { es: ["¿Qué trámite necesita?", "Ej. renovar placa, cambio de título", "Necesito ayuda con placas o título de mi vehículo.", "Trámite"], en: ["Which transaction?", "e.g. plate renewal, title transfer", "I need help with my vehicle's plates or title.", "Transaction"] },
    llc:       { es: ["Nombre o tipo de negocio", "Ej. limpieza de casas", "Quiero abrir mi negocio (LLC o EIN).", "Negocio"], en: ["Business name or type", "e.g. house cleaning", "I'd like to start my business (LLC or EIN).", "Business"] },
    notaria:   { es: ["¿Qué documento?", "Ej. carta poder", "Necesito notarizar un documento.", "Documento"], en: ["Which document?", "e.g. power of attorney", "I need a document notarized.", "Document"] }
  };
  const svc = () => form.svc.value;
  function renderDetail() {
    const [lab, ph] = SVC[svc()][lang];
    dLabel.textContent = lab; dInput.placeholder = ph;
  }
  function message() {
    const d = new FormData(form), s = SVC[svc()][lang];
    const name = (d.get("name") || "").trim(), det = (d.get("detail") || "").trim(), zip = (d.get("zip") || "").trim(), off = d.get("office");
    const L = lang === "en"
      ? [name ? `Hi, I'm ${name}. ${s[2]}` : `Hi, I saw your website. ${s[2]}`]
      : [name ? `Hola, soy ${name}. ${s[2]}` : `Hola, vi su página web. ${s[2]}`];
    if (det) L.push(`${s[3]}: ${det}`);
    if (zip) L.push(`${lang === "en" ? "ZIP" : "Código postal"}: ${zip}`);
    if (off) L.push(`${lang === "en" ? "Closest office" : "Oficina"}: ${off}`);
    return L.join("\n");
  }
  const waBtn = $("[data-wa]");
  function renderPreview() { const m = message(); preview.textContent = m; waBtn.href = `https://wa.me/${WA}?text=${encodeURIComponent(m)}`; }
  form.addEventListener("input", (e) => { if (e.target.name === "svc") { renderDetail(); dInput.value = ""; } if (e.target.name === "zip") e.target.value = e.target.value.replace(/\D/g, ""); renderPreview(); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    waBtn.click();
  });
  // service cards preselect the builder
  $$("[data-pick]").forEach((b) => b.addEventListener("click", () => {
    const r = $(`input[name="svc"][value="${b.dataset.pick}"]`, form);
    r.checked = true; renderDetail(); dInput.value = ""; renderPreview();
    $("#cotizar").scrollIntoView({ behavior: MOTION ? "smooth" : "auto" });
    setTimeout(() => form.name.focus({ preventScroll: true }), MOTION ? 600 : 0);
  }));

  /* ---------- offices with live status (Atlanta time) ---------- */
  // hours[day] = [open, close] in 24h; 0 = Sunday
  const WK = [11, 19];
  const OFFICES = [
    { n: "Doraville", a: "6761 Peachtree Industrial Blvd, Ste 180<br>Doraville, GA 30360", sat: [11, 17], dir: "https://www.google.com/maps/dir/?api=1&destination=Tramites+Seguros%2C+6761+Peachtree+Industrial+Blvd%2C+Doraville%2C+GA+30360&destination_place_id=ChIJRaRf3cen9YgRBsPwBbcysQs" },
    { n: "Sandy Springs", a: "120 Northwood Dr<br>Sandy Springs, GA 30342", sat: [10, 16], dir: "https://www.google.com/maps/dir/?api=1&destination=120+Northwood+Dr%2C+Sandy+Springs%2C+GA+30342" },
    { n: "Lilburn", a: "1040 Indian Trail-Lilburn Rd NW, Ste C2<br>Lilburn, GA 30047", sat: [10, 18], dir: "https://www.google.com/maps/dir/?api=1&destination=1040+Indian+Trail+Lilburn+Rd+NW%2C+Lilburn%2C+GA+30047" }
  ];
  const hoursFor = (o, day) => (day === 0 ? null : day === 6 ? o.sat : WK);
  const DAYS = { es: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"], en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] };
  const fmt = (h) => `${h % 12 || 12}:00 ${h < 12 ? "AM" : "PM"}`;
  const short = (h) => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;
  function atlNow() {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), h: +p.hour + +p.minute / 60 };
  }
  function status(o, now) {
    const today = hoursFor(o, now.day);
    if (today && now.h >= today[0] && now.h < today[1]) return { open: true, close: today[1] };
    for (let i = 0; i < 8; i++) {
      const d = (now.day + i) % 7, hh = hoursFor(o, d);
      if (hh && (i > 0 || now.h < hh[0])) return { open: false, day: d, at: hh[0], i };
    }
  }
  function statusText(s) {
    if (s.open) return lang === "en" ? `Open now · until ${short(s.close)}` : `Abierto · cierra a las ${short(s.close)}`;
    const when = s.i === 0 ? (lang === "en" ? "today" : "hoy") : s.i === 1 ? (lang === "en" ? "tomorrow" : "mañana") : (lang === "en" ? DAYS.en[s.day] : `el ${DAYS.es[s.day]}`);
    return lang === "en" ? `Closed · opens ${when} at ${short(s.at)}` : `Cerrado · abre ${when} a las ${short(s.at)}`;
  }
  function renderOffices() {
    const now = atlNow(), box = $("[data-offices]");
    const rowsL = lang === "en" ? ["Monday to Friday", "Saturday", "Sunday", "Closed", "Get directions"] : ["Lunes a viernes", "Sábado", "Domingo", "Cerrado", "Cómo llegar"];
    const tag = now.day === 0 ? 2 : now.day === 6 ? 1 : 0;
    const st = OFFICES.map((o) => status(o, now));
    box.innerHTML = OFFICES.map((o, i) => `
      <li class="office">
        <h3>${o.n}</h3>
        <span class="status${st[i].open ? " open" : ""}">${statusText(st[i])}</span>
        <address>${o.a}</address>
        <dl class="hours">
          <div${tag === 0 ? ' class="today"' : ""}><dt>${rowsL[0]}</dt><dd>${fmt(WK[0])} – ${fmt(WK[1])}</dd></div>
          <div${tag === 1 ? ' class="today"' : ""}><dt>${rowsL[1]}</dt><dd>${fmt(o.sat[0])} – ${fmt(o.sat[1])}</dd></div>
          <div${tag === 2 ? ' class="today"' : ""}><dt>${rowsL[2]}</dt><dd>${rowsL[3]}</dd></div>
        </dl>
        <a class="btn btn-navy" href="${o.dir}" target="_blank" rel="noopener">${rowsL[4]}</a>
      </li>`).join("");
    // hero chip: the soonest answer to "are you open right now?"
    const chip = $("[data-now]"), txt = $("[data-now-text]");
    const openOnes = st.map((s, i) => [s, OFFICES[i]]).filter(([s]) => s.open);
    if (openOnes.length) {
      const late = Math.max(...openOnes.map(([s]) => s.close));
      chip.classList.add("open");
      txt.textContent = lang === "en" ? `Open now · until ${short(late)}` : `Abierto ahora · hasta las ${short(late)}`;
    } else {
      const next = st.slice().sort((a, b) => a.i - b.i || a.at - b.at)[0];
      chip.classList.remove("open");
      txt.textContent = statusText(next).replace(lang === "en" ? "Closed" : "Cerrado", lang === "en" ? "Closed now" : "Cerrado ahora");
    }
  }
  setInterval(renderOffices, 60000);

  /* ---------- sample call ---------- */
  const au = $("[data-audio]");
  if (au) {
    const play = $("[data-play]"), icon = $("[data-icon]"), bar = $("[data-bar]"), box = $("[data-lines]"), rows = $$("li", box);
    const P = '<path d="M8 5v14l11-7z"/>', S = '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>';
    play.addEventListener("click", () => (au.paused ? au.play() : au.pause()));
    au.addEventListener("play", () => { icon.innerHTML = S; play.setAttribute("aria-label", "Pausar"); });
    au.addEventListener("pause", () => { icon.innerHTML = P; play.setAttribute("aria-label", "Reproducir llamada de muestra"); });
    let last = -1;
    au.addEventListener("timeupdate", () => {
      const tt = au.currentTime;
      bar.style.width = (au.duration ? (tt / au.duration) * 100 : 0).toFixed(1) + "%";
      let on = -1; rows.forEach((r, i) => { if (tt >= +r.dataset.t) on = i; });
      if (on === last) return;
      last = on; rows.forEach((r, i) => r.classList.toggle("on", i === on));
      if (on >= 0) box.scrollTo({ top: rows[on].offsetTop - box.offsetTop - 8, behavior: MOTION ? "smooth" : "auto" });
    });
    au.addEventListener("ended", () => { rows.forEach((r) => r.classList.remove("on")); bar.style.width = "0"; last = -1; });
  }

  /* ---------- road: the car drives across as the closing section scrolls by ---------- */
  const road = $("[data-road]");
  let tick = false;
  const upd = () => {
    tick = false;
    const r = road.getBoundingClientRect();
    const p = MOTION ? Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height * 0.6))) : 0.5;
    road.style.setProperty("--p", p.toFixed(3));
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener("resize", upd);

  /* ---------- floating WhatsApp button hides where it would cover a WhatsApp button ---------- */
  const fab = $(".fab"), hideOn = new Set();
  new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? hideOn.add(e.target) : hideOn.delete(e.target)));
    fab.classList.toggle("hide", hideOn.size > 0);
  }).observe($(".hero .cta-row"));
  const io2 = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? hideOn.add(e.target) : hideOn.delete(e.target)));
    fab.classList.toggle("hide", hideOn.size > 0);
  }, { rootMargin: "0px 0px -20% 0px" });
  [$("#cotizar"), $(".close"), $(".foot")].forEach((el) => io2.observe(el));

  setLang(lang);
  upd();
})();
