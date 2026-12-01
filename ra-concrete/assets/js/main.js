/* R&A Concrete Construction LLC — site behaviour. No dependencies. */
(function () {
  "use strict";

  /**
   * Form delivery. Leave empty until a real endpoint exists (Formspree,
   * Netlify Forms, Basin, or your own API). While empty, a valid submission
   * opens the visitor's email app with the request pre-filled to the owner;
   * nothing is claimed as sent until the visitor presses send there.
   * The endpoint must accept a POST of FormData and return a 2xx on success.
   */
  var FORM_ENDPOINT = "";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Language ------------------------------------------------------- */
  var LANG = document.documentElement.lang === "es" ? "es" : "en";
  var STRINGS = {
    en: {
      nameMissing: "Name is missing",
      locationMissing: "Project location is missing",
      emailBad: "Email address looks incomplete",
      phoneBad: "Phone number looks incomplete",
      contactMissing: "Phone or email is needed",
      typeMissing: "Project type is not selected",
      descMissing: "Project description is missing",
      contactHintPhone: "Please enter a full phone number, including area code.",
      contactHint: "Please give us a phone number or an email so we can reach you.",
      fixOne: "Please fix 1 item below",
      fixMany: "Please fix {n} items below",
      mailTitle: "Almost done: press send in your email app",
      mailBody: "Your request is ready to send to alanconcrete97@gmail.com. It isn&rsquo;t delivered until you press send. If your email app didn&rsquo;t open, use the button below, or call or text <a href=\"tel:+14703920670\">(470) 392-0670</a>.",
      mailAgain: "Open email again",
      mailSubject: "Estimate request",
      mailLabels: ["Name", "Project location", "Phone", "Email", "Project type", "Project description"],
      okTitle: "Request received",
      okBody: "Thanks. Your project details were sent to R&amp;A Concrete, and we&rsquo;ll be in touch using the contact information you provided.",
      failTitle: "Your request didn&rsquo;t go through",
      failBody: "Something went wrong while sending. Your details are still in the form, so please try again in a moment, or call <a href=\"tel:+14703920670\">(470) 392-0670</a>."
    },
    es: {
      nameMissing: "Falta su nombre",
      locationMissing: "Falta la ubicación del proyecto",
      emailBad: "El correo electrónico parece incompleto",
      phoneBad: "El número de teléfono parece incompleto",
      contactMissing: "Se necesita un teléfono o un correo",
      typeMissing: "No ha elegido el tipo de proyecto",
      descMissing: "Falta la descripción del proyecto",
      contactHintPhone: "Escriba el número completo, con código de área.",
      contactHint: "Déjenos un teléfono o un correo electrónico para poder comunicarnos con usted.",
      fixOne: "Corrija 1 dato a continuación",
      fixMany: "Corrija {n} datos a continuación",
      mailTitle: "Casi listo: presione enviar en su correo",
      mailBody: "Su solicitud está lista para enviarse a alanconcrete97@gmail.com. No se entrega hasta que presione enviar. Si su correo no se abrió, use el botón de abajo, o llame o mande un mensaje al <a href=\"tel:+14703920670\">(470) 392-0670</a>.",
      mailAgain: "Abrir el correo otra vez",
      mailSubject: "Solicitud de estimado",
      mailLabels: ["Nombre", "Ubicación del proyecto", "Teléfono", "Correo electrónico", "Tipo de proyecto", "Descripción del proyecto"],
      okTitle: "Solicitud recibida",
      okBody: "Gracias. Los detalles de su proyecto se enviaron a R&amp;A Concrete y nos comunicaremos con usted por el medio de contacto que nos dejó.",
      failTitle: "Su solicitud no se envió",
      failBody: "Hubo un problema al enviar. Sus datos siguen en el formulario; inténtelo de nuevo en un momento o llame al <a href=\"tel:+14703920670\">(470) 392-0670</a>."
    }
  };
  var t = STRINGS[LANG];

  // Remember an explicit language choice for the next visit.
  document.querySelectorAll("[data-lang]").forEach(function (link) {
    link.addEventListener("click", function () {
      try { localStorage.setItem("ra-lang", link.getAttribute("data-lang")); } catch (e) {}
    });
  });

  /* ---- Header state ---------------------------------------------------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile navigation ---------------------------------------------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  var mq = window.matchMedia("(max-width: 960px)");

  // While the drawer is open, everything behind it is unreachable.
  var behindMenu = [document.getElementById("main"), document.querySelector(".site-footer"), document.getElementById("sticky-cta")];
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    behindMenu.forEach(function (el) { if (el) el.toggleAttribute("inert", open); });
    if (mq.matches) {
      // Keep the hidden drawer out of the tab order.
      nav.toggleAttribute("inert", !open);
      if (open) {
        var first = nav.querySelector("a");
        if (first) first.focus();
      }
    }
  }
  function syncNavForViewport() {
    if (mq.matches) {
      nav.toggleAttribute("inert", !nav.classList.contains("is-open"));
    } else {
      nav.removeAttribute("inert");
      setMenu(false);
    }
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  mq.addEventListener("change", syncNavForViewport);
  syncNavForViewport();

  /* ---- Reveal on scroll ---------------------------------------------- */
  var revealables = document.querySelectorAll(".reveal, [data-slab]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---- Mobile sticky estimate bar ------------------------------------ */
  var sticky = document.getElementById("sticky-cta");
  var hero = document.querySelector(".hero");
  var estimate = document.getElementById("estimate");
  if (sticky && "IntersectionObserver" in window) {
    var heroVisible = true;
    var estimateVisible = false;
    var update = function () {
      sticky.classList.toggle("is-visible", !heroVisible && !estimateVisible);
    };
    // Local pages have neither a hero nor the estimate form: show the bar from the start.
    if (hero) {
      new IntersectionObserver(function (e) {
        heroVisible = e[0].isIntersecting;
        update();
      }).observe(hero);
    } else {
      heroVisible = false;
      update();
    }
    if (estimate) {
      new IntersectionObserver(function (e) {
        estimateVisible = e[0].isIntersecting;
        update();
      }).observe(estimate);
    }
  }

  /* ---- Estimate form ------------------------------------------------- */
  var form = document.getElementById("estimate-form");
  var status = document.getElementById("form-status");
  var note = document.getElementById("form-note");
  if (!form) return;
  if (FORM_ENDPOINT && note) note.remove();

  var fields = {
    name: form.elements.name,
    location: form.elements.location,
    phone: form.elements.phone,
    email: form.elements.email,
    type: form.elements.type,
    description: form.elements.description
  };
  var attempted = false;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(input, errorId, on) {
    var field = document.getElementById(errorId).closest(".field");
    field.classList.toggle("has-error", on);
    if (input) input.setAttribute("aria-invalid", on ? "true" : "false");
  }

  function validate() {
    var problems = [];
    var v = function (el) { return el.value.trim(); };

    var nameBad = !v(fields.name);
    setError(fields.name, "e-name", nameBad);
    if (nameBad) problems.push({ id: "f-name", text: t.nameMissing });

    var locBad = !v(fields.location);
    setError(fields.location, "e-location", locBad);
    if (locBad) problems.push({ id: "f-location", text: t.locationMissing });

    var phone = v(fields.phone);
    var email = v(fields.email);
    var emailBad = !!email && !EMAIL_RE.test(email);
    setError(fields.email, "e-email", emailBad);
    if (emailBad) problems.push({ id: "f-email", text: t.emailBad });

    var phoneBad = !!phone && phone.replace(/\D/g, "").length < 10;
    var contactBad = (!phone && !email) || phoneBad;
    setError(null, "e-contact", contactBad);
    fields.phone.setAttribute("aria-invalid", contactBad ? "true" : "false");
    if (!email) fields.email.setAttribute("aria-invalid", contactBad ? "true" : String(emailBad));
    document.getElementById("e-contact").textContent = phoneBad
      ? t.contactHintPhone
      : t.contactHint;
    if (contactBad) problems.push({ id: "f-phone", text: phoneBad ? t.phoneBad : t.contactMissing });

    var typeBad = !fields.type.value;
    setError(fields.type, "e-type", typeBad);
    if (typeBad) problems.push({ id: "f-type", text: t.typeMissing });

    var descBad = v(fields.description).length < 5;
    setError(fields.description, "e-desc", descBad);
    if (descBad) problems.push({ id: "f-desc", text: t.descMissing });

    return problems;
  }

  // Pre-filled email to the owner, used while the form has no backend.
  var OWNER_EMAIL = "alanconcrete97@gmail.com";
  function mailtoHref() {
    var typeOpt = fields.type.options[fields.type.selectedIndex];
    var values = [
      fields.name.value, fields.location.value, fields.phone.value,
      fields.email.value, typeOpt ? typeOpt.text : "", fields.description.value
    ];
    var body = t.mailLabels.map(function (label, i) {
      return label + ": " + values[i].trim();
    }).join("\n");
    return "mailto:" + OWNER_EMAIL +
      "?subject=" + encodeURIComponent(t.mailSubject + " – " + (typeOpt ? typeOpt.text : "")) +
      "&body=" + encodeURIComponent(body);
  }

  function showStatus(state, html) {
    status.dataset.state = state;
    status.innerHTML = html;
    status.focus({ preventScroll: true });
    status.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  }

  function clearStatus() {
    status.innerHTML = "";
    delete status.dataset.state;
  }

  // Live re-validation once the person has tried to submit.
  form.addEventListener("input", function () {
    if (attempted) validate();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    attempted = true;
    var problems = validate();

    if (problems.length) {
      showStatus(
        "error",
        "<h3>" + (problems.length === 1 ? t.fixOne : t.fixMany.replace("{n}", problems.length)) + "</h3><ul>" +
          problems.map(function (p) { return '<li><a href="#' + p.id + '">' + p.text + "</a></li>"; }).join("") +
          "</ul>"
      );
      return;
    }

    if (!FORM_ENDPOINT) {
      var href = mailtoHref();
      showStatus(
        "demo",
        "<h3>" + t.mailTitle + "</h3><p>" + t.mailBody + "</p>" +
          '<p><a class="btn btn--dark mail-fallback" href="' + href + '">' + t.mailAgain + "</a></p>"
      );
      window.location.href = href;
      return;
    }

    var button = form.querySelector('[type="submit"]');
    button.setAttribute("aria-busy", "true");
    clearStatus();

    fetch(FORM_ENDPOINT, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.reset();
        attempted = false;
        showStatus(
          "success",
          "<h3>" + t.okTitle + "</h3><p>" + t.okBody + "</p>"
        );
      })
      .catch(function () {
        showStatus(
          "error",
          "<h3>" + t.failTitle + "</h3><p>" + t.failBody + "</p>"
        );
      })
      .finally(function () {
        button.removeAttribute("aria-busy");
      });
  });

  // Error-summary links: move focus to the field, not just scroll.
  status.addEventListener("click", function (e) {
    var a = e.target.closest("a[href^='#f-']");
    if (!a) return;
    e.preventDefault();
    var target = document.getElementById(a.getAttribute("href").slice(1));
    target.focus();
  });

  /* ---- Quote popup ----------------------------------------------------
   * A short lead-in (name, phone, project type) shown once per session.
   * Submitting it copies those values into the real estimate form above
   * and scrolls there, rather than duplicating that form's validation and
   * submit logic for a second, separate form.
   */
  (function () {
    var popup = document.getElementById("quote-popup");
    var popupForm = document.getElementById("quote-popup-form");
    if (!popup || !popupForm) return;

    var SEEN_KEY = "ra-quote-popup-seen";
    var seen = false;
    try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; } catch (e) {}

    var card = popup.querySelector(".quote-popup-card");
    var qpName = document.getElementById("qp-name");
    var qpPhone = document.getElementById("qp-phone");
    var qpType = document.getElementById("qp-type");
    var opener = null;

    function markSeen() {
      seen = true;
      try { sessionStorage.setItem(SEEN_KEY, "1"); } catch (e) {}
    }

    function openPopup() {
      if (seen) return;
      markSeen();
      opener = document.activeElement;
      popup.hidden = false;
      requestAnimationFrame(function () { popup.classList.add("is-open"); });
      document.documentElement.classList.add("popup-lock");
      qpName.focus();
      document.addEventListener("keydown", onKeydown);
    }

    function closePopup() {
      popup.classList.remove("is-open");
      document.documentElement.classList.remove("popup-lock");
      document.removeEventListener("keydown", onKeydown);
      window.setTimeout(function () { popup.hidden = true; }, reduceMotion ? 0 : 220);
      if (opener && typeof opener.focus === "function") opener.focus();
    }

    function onKeydown(e) {
      if (e.key === "Escape") closePopup();
    }

    popup.querySelectorAll("[data-popup-close]").forEach(function (el) {
      el.addEventListener("click", closePopup);
    });

    popupForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (fields.name) fields.name.value = qpName.value.trim();
      if (fields.phone) fields.phone.value = qpPhone.value.trim();
      if (fields.type) fields.type.selectedIndex = qpType.selectedIndex;
      closePopup();
      form.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      window.setTimeout(function () {
        var next = fields.location && !fields.location.value.trim() ? fields.location : fields.description;
        if (next) next.focus();
      }, reduceMotion ? 0 : 450);
    });

    // Don't interrupt someone already filling out the real form.
    function alreadyEngaged() {
      return Object.keys(fields).some(function (k) {
        var el = fields[k];
        return el && typeof el.value === "string" && el.value.trim();
      });
    }

    var triggered = false;
    function maybeOpen() {
      if (triggered || seen || alreadyEngaged()) return;
      triggered = true;
      openPopup();
    }

    window.setTimeout(maybeOpen, 8000);
    window.addEventListener("scroll", function () {
      var depth = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (depth > 0.4) maybeOpen();
    }, { passive: true });
  })();

  /* ---- Footer year ---------------------------------------------------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();

/* Build-scene sprite sheets (72 frames, 6x4 per sheet). AI illustration; copy into assets/ before launch. */
var SB_FRAMES = 72;
var SB_SHEETS_D = ["https://d2ol7oe51mr4n9.cloudfront.net/user_3GWGoVq9cQ93A6ZqLG4JkrqcG1f/4b7c17ba-7aa1-427c-87ae-b3d6fe284b1b.webp", "https://d2ol7oe51mr4n9.cloudfront.net/user_3GWGoVq9cQ93A6ZqLG4JkrqcG1f/f2bd3986-ffe0-45f5-abe4-08adc2e814d5.webp", "https://d2ol7oe51mr4n9.cloudfront.net/user_3GWGoVq9cQ93A6ZqLG4JkrqcG1f/a8cb8cdd-b664-4561-8a7e-cf21e19f2e59.webp"];
var SB_SHEETS_M = ["https://d2ol7oe51mr4n9.cloudfront.net/user_3GWGoVq9cQ93A6ZqLG4JkrqcG1f/b5eb9b0d-15a6-4e4e-aa17-bce327a33259.webp", "https://d2ol7oe51mr4n9.cloudfront.net/user_3GWGoVq9cQ93A6ZqLG4JkrqcG1f/1f01d20d-ab42-46f5-a07e-2a1139e23aed.webp", "https://d2ol7oe51mr4n9.cloudfront.net/user_3GWGoVq9cQ93A6ZqLG4JkrqcG1f/ad047f44-d519-4df5-9388-a4997a98443f.webp"];
/* How a slab is built: an AI-rendered build (bare clay -> forms and steel -> pour -> finished patio)
   scrubs frame by frame with scroll while the steps scroll over it. Frames are packed 6x4 per sprite sheet. */
(function () {
  var root = document.querySelector(".sb"), cv = root && root.querySelector("[data-scene]");
  if (!cv) return;
  var SHEETS = window.matchMedia("(min-width: 900px)").matches ? SB_SHEETS_D : SB_SHEETS_M;
  var COLS = 6, ROWS = 4, PER = COLS * ROWS, N = SB_FRAMES;
  var ctx = cv.getContext("2d"), imgs = [], fw = 0, fh = 0, cur = -1, queued = false;
  function load(i) {
    var im = new Image(); im.decoding = "async";
    im.onload = function () { if (!fw) { fw = im.naturalWidth / COLS; fh = im.naturalHeight / ROWS; } cur = -1; queue(); };
    im.src = SHEETS[i]; imgs[i] = im;
  }
  load(0);
  window.addEventListener("load", function () { for (var i = 1; i < SHEETS.length; i++) load(i); });
  function size() {
    var r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); cur = -1;
  }
  function draw(f) {
    var s = Math.floor(f / PER), im = imgs[s];
    while ((!im || !im.complete || !im.naturalWidth) && s > 0) { s--; im = imgs[s]; f = s * PER + PER - 1; }
    if (!im || !im.complete || !im.naturalWidth) return;
    var c = f % PER, sx = (c % COLS) * fw, sy = Math.floor(c / COLS) * fh;
    var k = Math.max(cv.width / fw, cv.height / fh), w = fw * k, h = fh * k;
    ctx.drawImage(im, sx, sy, fw, fh, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
  }
  function update() {
    queued = false;
    var r = root.getBoundingClientRect(), vh = window.innerHeight;
    var p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
    // The render spends more time on the pour and finish than on forms and steel, so map scroll to video time in steps
    var K = [[0, 0], [0.25, 0.15], [0.5, 0.33], [0.75, 0.58], [1, 1]], t = 1;
    for (var i = 1; i < K.length; i++) if (p <= K[i][0]) { t = K[i - 1][1] + (p - K[i - 1][0]) / (K[i][0] - K[i - 1][0]) * (K[i][1] - K[i - 1][1]); break; }
    var f = Math.round(t * (N - 1));
    if (f !== cur) { cur = f; draw(f); }
  }
  function queue() { if (!queued) { queued = true; window.requestAnimationFrame(update); } }
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", function () { size(); queue(); });
  size(); update();
})();

/* Job video behind the Instagram card: plays muted while on screen, never with reduced motion, and can be paused. */
(function () {
  var v = document.querySelector(".ig-card-video");
  var btn = document.querySelector(".ig-video-toggle");
  if (!v || !btn) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // poster only
  var paused = false;
  btn.hidden = false;
  function setLabel() {
    btn.setAttribute("aria-pressed", paused ? "true" : "false");
    var es = document.documentElement.lang === "es";
    btn.setAttribute("aria-label", paused ? (es ? "Reproducir el video del trabajo" : "Play the job video") : (es ? "Pausar el video del trabajo" : "Pause the job video"));
  }
  setLabel();
  btn.addEventListener("click", function () {
    paused = !paused; setLabel();
    if (paused) v.pause(); else { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  });
  if (!("IntersectionObserver" in window)) { v.preload = "auto"; v.play(); return; }
  new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && !paused) { if (v.preload !== "auto") { v.preload = "auto"; v.load(); } var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }, { threshold: 0.25 }).observe(v);
})();

/* Open-now status next to the hero buttons, in Atlanta time.
   Hours from R&A's Google Business Profile: Mon-Sat 8 AM-7 PM, closed Sunday. Update both here if they change. */
(function () {
  var el = document.querySelector("[data-open-status]");
  if (!el || !window.Intl) return;
  var es = document.documentElement.lang === "es";
  var OPEN = 8, CLOSE = 19; // 24h clock
  var DAYS = es ? ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"] : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function render() {
    var parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
    var get = function (t) { var p = parts.filter(function (x) { return x.type === t; })[0]; return p ? p.value : ""; };
    var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    var h = parseInt(get("hour"), 10) % 24, m = parseInt(get("minute"), 10);
    var mins = h * 60 + m, openDay = day !== 0;
    var isOpen = openDay && mins >= OPEN * 60 && mins < CLOSE * 60;
    var text;
    if (isOpen) text = es ? "Abierto ahora · hasta las 7 PM" : "Open now · until 7 PM";
    else {
      var next = day, sameDay = openDay && mins < OPEN * 60;
      if (!sameDay) { next = (day + 1) % 7; if (next === 0) next = 1; }
      var when = sameDay ? (es ? "hoy" : "today") : (next === (day + 1) % 7 ? (es ? "mañana" : "tomorrow") : DAYS[next]);
      text = es ? "Cerrado ahora · abre " + when + " a las 8 AM" : "Closed now · opens " + when + " at 8 AM";
    }
    el.textContent = text;
    el.dataset.state = isOpen ? "open" : "closed";
    el.hidden = false;
  }
  render();
  setInterval(render, 60000);
})();

/* Before / after toggle on the curved-patio job card */
(function () {
  [].slice.call(document.querySelectorAll("[data-compare]")).forEach(function (box) {
    var buttons = [].slice.call(box.querySelectorAll("[data-show]"));
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        box.dataset.showing = b.dataset.show;
        buttons.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      });
    });
  });
})();
