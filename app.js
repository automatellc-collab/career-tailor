// Cakes by Marie: theme gallery with filters, cake planner that previews tiers and builds the request, frosting pour at the end.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PHONE = ""; // Marie's number, e.g. "+14045550100"; until set, the request is shown to copy.
  const CDN = "https://d2ol7oe51mr4n9.cloudfront.net/user_3GWGoVq9cQ93A6ZqLG4JkrqcG1f/";

  const CAKES = [
    { id: "dinosaur", name: "Dino volcano", f: "kids", img: "57896f93-3e6f-47a9-b374-382dbab7146a", c: "#cfe6d4", alt: "Two-tier mint dinosaur cake with a chocolate volcano topper" },
    { id: "unicorn", name: "Unicorn dream", f: "kids", img: "ede7c0e1-e1ab-4ef7-94b3-94e9e941393a", c: "#fbe2ea", alt: "White unicorn cake with a gold horn and pastel buttercream flower mane" },
    { id: "space", name: "Rocket to the stars", f: "kids", img: "286f0d77-775e-4ba7-91ee-b26229144c96", c: "#6f84c4", alt: "Navy galaxy cake with a rocket, planets and white stars" },
    { id: "rainbow", name: "Rainbow drip", f: "kids", img: "33b2f957-c43a-488a-a8bf-8462b3e0e6bd", c: "#fff1c9", alt: "Funfetti cake with a rainbow drip, sprinkles and swirl lollipops" },
    { id: "mermaid", name: "Under the sea", f: "kids", img: "bda26aec-28a9-486d-9aae-e7393dcc7969", c: "#8fd3d0", alt: "Ombre teal mermaid cake with a shimmering tail and white chocolate shells" },
    { id: "safari", name: "Jungle safari", f: "kids", img: "751e840c-446e-4910-8dd3-23bf2daf6012", c: "#cde3c2", alt: "Sage green safari cake with a lion, giraffe and elephant peeking over the top" },
    { id: "gummy", name: "Gummy bear party", f: "kids", img: "5c546c39-8c57-4827-9cdc-3cf678379dec", c: "#f9cdd6", alt: "Pink cake covered in colorful gummy bears" },
    { id: "trucks", name: "Little builders", f: "kids", img: "e7c00ce2-a6ec-431c-81ce-67f2db2866aa", c: "#f7e08f", alt: "Yellow and grey construction cake with cookie dirt, a dump truck and cones" },
    { id: "butterfly", name: "Butterfly garden", f: "kids", img: "e4861556-9c42-4f16-9687-adc071470910", c: "#f8dbd8", alt: "Blush cake with pressed flowers and wafer paper butterflies" },
    { id: "baby", name: "Little bear baby shower", f: "shower", img: "c0a01554-f0ef-4ede-b9d9-a1d3c15798c4", c: "#dbe8d3", alt: "Two-tier sage and cream baby shower cake with a teddy bear and clouds" },
    { id: "vintage", name: "Vintage heart", f: "grown", img: "3a67a38c-173e-47d9-9e97-9c89b906298d", c: "#f7cbd3", alt: "Pink heart cake with ornate piped frills and cherries" },
    { id: "wedding", name: "White roses wedding", f: "grown", img: "d505faf9-463e-41d6-a7b8-6d865b1910da", c: "#f7f2ea", alt: "Three-tier white wedding cake with cascading white roses on a gold stand" },
  ];
  const OCC_IDS = ["kids", "shower", "grown", "other"];
  const FLAV_IDS = ["vanilla", "chocolate", "funfetti", "redvelvet", "strawberry", "unsure"];
  const ES_NAMES = {"dinosaur": "Volcán de dinosaurios", "unicorn": "Sueño de unicornio", "space": "Cohete a las estrellas", "rainbow": "Goteo arcoíris", "mermaid": "Bajo el mar", "safari": "Safari en la selva", "gummy": "Fiesta de ositos de goma", "trucks": "Pequeños constructores", "butterfly": "Jardín de mariposas", "baby": "Baby shower de osito", "vintage": "Corazón vintage", "wedding": "Boda de rosas blancas"};

  /* ---------- English / Español ---------- */
  const ES = {
    nav1: "Temas", nav2: "Planea tu pastel", nav3: "Cómo funciona", nav4: "Conoce a Marie", order: "Pedir",
    pill: "Pasteles personalizados para fiestas infantiles y toda celebración",
    h1: "El pastel del que hablarán después de la fiesta.",
    lede: "Dinosaurios, unicornios, cohetes, sirenas o tu propia idea. Cuéntale a Marie el tema y la fecha, y ella diseñará un pastel que combine con la fiesta y sepa aún mejor de lo que se ve.",
    cta1: "Planea tu pastel", cta2: "Ver temas",
    themesH: "Elige un tema o trae el tuyo.",
    themesP: "Estos son los temas que más piden los papás. Cada pastel se hace por encargo, así que los colores, nombres, edades y adornos se adaptan a tu fiesta.",
    fAll: "Todos", fKids: "Cumpleaños infantiles", fShower: "Baby showers", fGrown: "Eventos para adultos",
    sampleNote: "Diseños de muestra mientras se fotografía el portafolio de Marie.",
    planH: "Planea tu pastel en un minuto.",
    planP: "Elige lo básico y Marie recibe una solicitud clara para cotizar. ¿No estás seguro de algo? Déjalo, y ella te ayuda a decidir.",
    lOcc: "Ocasión", lTheme: "Tema", lGuests: "Invitados", lFlav: "Sabor", lDate: "Fecha de la fiesta", lWrite: "Nombre y edad en el pastel",
    lName: "Tu nombre", lPhone: "Teléfono", lNotes: "Algo más",
    phWrite: "¡Feliz 5, Leo!", phNotes: "Colores, alergias, una foto que te guste, recoger o entrega",
    send: "Enviar mi solicitud", ready: "<b>Tu solicitud está lista.</b> El número de Marie se agregará cuando el sitio esté en línea. Por ahora, cópiala:",
    copy: "Copiar solicitud",
    howH: "De la idea a las velitas.",
    s1h: "Cuéntale a Marie de tu fiesta", s1p: "Tema, fecha, cuántos invitados y cualquier foto que te encante. El planificador de arriba lo envía todo junto.",
    s2h: "Recibe tu diseño y cotización", s2p: "Marie confirma los detalles, sugiere tamaños y sabores, y te envía el precio antes de hornear.",
    s3h: "Recógelo, listo para sorprender", s3p: "Tu pastel se hace fresco para tu fecha y va empacado para llegar seguro a la fiesta.",
    flavH: "Sabores", flavNote: "Lista de sabores de muestra para la demo; Marie confirmará su menú.",
    cap: "Marie, pastelera y diseñadora de pasteles",
    marieH: "Hola, soy Marie.",
    m1: "Hago pasteles para los momentos que las familias recuerdan: un primer cumpleaños, un niño de cinco años fanático de los dinosaurios, un bebé en camino. Cada pastel empieza con tu historia, y lo diseño según la fiesta que planeas, hasta los colores de las invitaciones.",
    m2: "Escríbeme con tu idea, aunque sea solo una foto y una fecha. Lo demás lo resolvemos juntas.",
    start: "Empieza tu pastel",
    pourH: "Los fines de semana de fiesta se llenan rápido.", pourP: "Envía tu fecha ahora y aparta tu lugar.",
    footP: "Pasteles personalizados para cumpleaños, baby showers, bodas y celebraciones. Hechos por encargo.",
    footNote: "Sitio de demostración preparado por Auto-Mate Labs. Las fotos de pasteles son diseños de muestra; el retrato de Marie fue editado con IA a partir de su propia foto.",
  };
  const FLAV_LIST_ES = ["Vainilla", "Chocolate fudge", "Red velvet", "Funfetti", "Fresa", "Dulce de leche", "Limón", "Galleta y crema"];
  const T = {
    en: { occ: ["Kids' birthday", "Baby shower", "Grown-up party", "Something else"], flav: ["Vanilla", "Chocolate", "Funfetti", "Red velvet", "Strawberry", "Not sure yet"], own: "My own idea", plan: "Plan this",
      size: (n, t) => `About ${n} servings · ${t} ${t === 1 ? "tier" : "tiers"}`, need: "Please add your name, phone and party date.", opening: "Opening your messages app…", copied: "Copied", sel: "Select the text to copy",
      msg: ["Hi Marie! I'd like a cake.", "Occasion", "Theme", "Guests: about", "Flavor", "Party date", "On the cake", "Notes", "From"] },
    es: { occ: ["Cumpleaños infantil", "Baby shower", "Fiesta para adultos", "Otra ocasión"], flav: ["Vainilla", "Chocolate", "Funfetti", "Red velvet", "Fresa", "Aún no sé"], own: "Mi propia idea", plan: "Planear",
      size: (n, t) => `Aprox. ${n} porciones · ${t} ${t === 1 ? "piso" : "pisos"}`, need: "Agrega tu nombre, teléfono y la fecha de la fiesta.", opening: "Abriendo tus mensajes…", copied: "Copiado", sel: "Selecciona el texto para copiar",
      msg: ["¡Hola Marie! Quiero un pastel.", "Ocasión", "Tema", "Invitados: aprox.", "Sabor", "Fecha de la fiesta", "En el pastel", "Notas", "De"] },
  };
  let lang = "en";
  try { if (localStorage.getItem("marie-lang") === "es") lang = "es"; } catch {}
  const EN = {}, EN_PH = {};
  $$("[data-i18n]").forEach((el) => { EN[el.dataset.i18n] = el.innerHTML; });
  $$("[data-i18n-ph]").forEach((el) => { EN_PH[el.dataset.i18nPh] = el.placeholder; });
  const flavUl = $("[data-flavlist]"), FLAV_LIST_EN = $$("li", flavUl).map((li) => li.textContent);

  /* ---------- theme gallery ---------- */
  const grid = $("[data-grid]");
  const nm = (k) => (lang === "es" ? ES_NAMES[k.id] : k.name);
  grid.innerHTML = CAKES.map((k) => `<li data-f="${k.f}"><img src="${CDN + k.img}.webp" alt="${k.alt}" width="1200" height="900" loading="lazy"><div class="t"><h3 data-name="${k.id}">${k.name}</h3><button type="button" data-pick="${k.id}">Plan this</button></div></li>`).join("");
  $$("[data-chips] button").forEach((b) => b.addEventListener("click", () => {
    $$("[data-chips] button").forEach((x) => x.setAttribute("aria-selected", x === b));
    $$("li", grid).forEach((li) => { li.hidden = b.dataset.f !== "all" && li.dataset.f !== b.dataset.f; });
  }));

  /* ---------- planner ---------- */
  const form = $("[data-form]"), cake = $("[data-cake]"), sizeOut = $("[data-size]");
  const sel = $("[data-theme-select]"), guests = $("[data-guests]"), gOut = $("[data-guests-out]");
  const state = { occ: "kids", flav: "vanilla" };
  const fillSelect = () => { const v = sel.value; sel.innerHTML = CAKES.map((k) => `<option value="${k.id}">${nm(k)}</option>`).join("") + `<option value="own">${T[lang].own}</option>`; if (v) sel.value = v; };
  const segs = (el, ids, labels, key) => {
    el.innerHTML = ids.map((v, i) => `<button type="button" data-v="${v}" aria-pressed="${v === state[key]}">${labels[i]}</button>`).join("");
    $$("button", el).forEach((b) => b.addEventListener("click", () => { state[key] = b.dataset.v; $$("button", el).forEach((x) => x.setAttribute("aria-pressed", x === b)); paint(); }));
  };
  const occEl = $("[data-occ]"), flavEl = $("[data-flav]");
  const renderPlanner = () => { fillSelect(); segs(occEl, OCC_IDS, T[lang].occ, "occ"); segs(flavEl, FLAV_IDS, T[lang].flav, "flav"); };
  renderPlanner();

  // General guide only: roughly 20 servings a tier up to 3 tiers; Marie confirms real sizes.
  const tiersFor = (n) => (n <= 24 ? 1 : n <= 60 ? 2 : 3);
  function paint() {
    const n = +guests.value, t = tiersFor(n), k = CAKES.find((x) => x.id === sel.value);
    gOut.textContent = n;
    cake.dataset.tiers = t;
    $$("i", cake).forEach((i) => i.style.setProperty("--c", k ? k.c : "#f6c9d0"));
    sizeOut.textContent = T[lang].size(n, t);
  }
  guests.addEventListener("input", paint);
  sel.addEventListener("change", paint);
  grid.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pick]"); if (!b) return;
    const k = CAKES.find((x) => x.id === b.dataset.pick);
    sel.value = k.id; state.occ = k.f;
    $$("[data-occ] button").forEach((x) => x.setAttribute("aria-pressed", x.dataset.v === k.f));
    paint();
    $("#plan").scrollIntoView({ behavior: MOTION ? "smooth" : "auto" });
  });
  paint();

  const msg = $("[data-msg]"), sum = $("[data-summary]"), sumText = $("[data-summary-text]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const L = T[lang], M = L.msg;
    if (!d.name || !d.phone || !d.date) { msg.textContent = L.need; return; }
    const occ = L.occ[OCC_IDS.indexOf(state.occ)], theme = sel.options[sel.selectedIndex].text, flav = L.flav[FLAV_IDS.indexOf(state.flav)];
    const body = [M[0], `${M[1]}: ${occ}`, `${M[2]}: ${theme}`, `${M[3]} ${d.guests}`, `${M[4]}: ${flav}`, `${M[5]}: ${d.date}`]
      .concat(d.writing ? [`${M[6]}: ${d.writing}`] : [], d.notes ? [`${M[7]}: ${d.notes}`] : [], [`${M[8]}: ${d.name}, ${d.phone}`]).join("\n");
    if (PHONE) { msg.textContent = L.opening; location.href = `sms:${PHONE}?&body=${encodeURIComponent(body)}`; return; }
    msg.textContent = "";
    sumText.textContent = body; sum.hidden = false;
  });
  $("[data-copy]").addEventListener("click", async (e) => {
    try { await navigator.clipboard.writeText(sumText.textContent); e.target.textContent = T[lang].copied; } catch { e.target.textContent = T[lang].sel; }
  });

  const btnLang = $("[data-lang]");
  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    $$("[data-i18n]").forEach((el) => { const k = el.dataset.i18n; el.innerHTML = l === "es" && ES[k] ? ES[k] : EN[k]; });
    $$("[data-i18n-ph]").forEach((el) => { const k = el.dataset.i18nPh; el.placeholder = l === "es" ? ES[k] : EN_PH[k]; });
    flavUl.innerHTML = (l === "es" ? FLAV_LIST_ES : FLAV_LIST_EN).map((f) => `<li>${f}</li>`).join("");
    $$("[data-name]", grid).forEach((h) => { const k = CAKES.find((c) => c.id === h.dataset.name); h.textContent = nm(k); });
    $$("[data-pick]", grid).forEach((b) => { b.textContent = T[l].plan; b.setAttribute("aria-label", (l === "es" ? "Planear el pastel " : "Plan the cake ") + nm(CAKES.find((c) => c.id === b.dataset.pick))); });
    renderPlanner(); paint();
    if (!sum.hidden) form.requestSubmit();
    btnLang.textContent = l === "es" ? "EN" : "ES";
    btnLang.setAttribute("aria-label", l === "es" ? "View in English" : "Ver en español");
    document.title = l === "es" ? "Cakes by Marie · Pasteles para fiestas" : "Cakes by Marie · Custom party cakes";
    try { localStorage.setItem("marie-lang", l); } catch {}
  }
  btnLang.addEventListener("click", () => setLang(lang === "es" ? "en" : "es"));
  setLang(lang);

  /* ---------- Pour Scroll: drips lengthen as the last section scrolls in ---------- */
  const pour = $("[data-pour]"), drip = $("[data-drip]");
  const DR = [[40, 1], [120, .55], [210, .85], [300, .4], [390, 1], [470, .6], [560, .9], [650, .5], [740, .95], [830, .45], [920, .8], [1010, .6], [1100, 1], [1170, .5]];
  function drawDrip(p) {
    const base = 30;
    let d = `M0 0H1200V${base}`;
    for (let i = DR.length - 1; i >= 0; i--) {
      const [x, s] = DR[i], len = base + 4 + p * 170 * s, w = 22;
      d += `L${x + w} ${base}C${x + w} ${base + 10} ${x + 14} ${len - 18} ${x + 14} ${len - 10}A14 14 0 0 1 ${x - 14} ${len - 10}C${x - 14} ${len - 18} ${x - w} ${base + 10} ${x - w} ${base}`;
    }
    drip.setAttribute("d", d + "L0 " + base + "Z");
  }
  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const r = pour.getBoundingClientRect(), vh = innerHeight;
      drawDrip(MOTION ? Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.8))) : 1);
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  drawDrip(MOTION ? 0 : 1); onScroll();
})();
