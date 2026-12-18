// BearFoot: ready-written text message, room counter, sample call, paw trail on scroll.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PHONE = "+17063746229";

  /* ---------- the text message ---------- */
  const form = $("[data-form]"), preview = $("[data-preview]"), sms = $("[data-sms]");
  const roomsBox = $("[data-rooms]"), countEl = $("[data-count]");
  let rooms = 2;
  const picked = () => $$('input[name="svc"]:checked', form).map((i) => i.value);
  function message() {
    const s = picked(), name = $("#f-name").value.trim(), where = $("#f-where").value.trim(), time = $("#f-time").value;
    const items = s.map((x) => (x === "Carpet" ? `carpet (${rooms} room${rooms === 1 ? "" : "s"})` : x.toLowerCase()));
    const list = items.length ? items.length > 1 ? items.slice(0, -1).join(", ") + " and " + items.at(-1) : items[0] : "some cleaning";
    const L = [`Hi BearFoot${name ? `, this is ${name}` : ""}! I'd like a price for ${list}.`];
    if (where) L.push(`I'm ${/^(off|on|in|near)\b/i.test(where) ? "" : "in "}${where}.`);
    L.push(time === "Any time" ? "Any time works." : `${time} work best.`);
    return L.join("\n");
  }
  function render() {
    roomsBox.hidden = !picked().includes("Carpet");
    countEl.textContent = rooms;
    const m = message();
    preview.textContent = m;
    sms.href = `sms:${PHONE}?&body=${encodeURIComponent(m)}`;
  }
  form.addEventListener("input", render);
  form.addEventListener("submit", (e) => { e.preventDefault(); sms.click(); });
  $$("[data-step]").forEach((b) => b.addEventListener("click", () => { rooms = Math.min(12, Math.max(1, rooms + +b.dataset.step)); render(); }));
  const goBook = () => $("#book").scrollIntoView({ behavior: MOTION ? "smooth" : "auto" });
  $$("[data-pick]").forEach((b) => b.addEventListener("click", () => {
    $$('input[name="svc"]', form).forEach((i) => (i.checked = i.value === b.dataset.pick));
    render(); goBook();
  }));
  $("[data-season]").addEventListener("click", (e) => {
    e.preventDefault();
    $$('input[name="svc"]', form).forEach((i) => (i.checked = i.value === "Carpet" || i.value === "Upholstery"));
    render(); goBook();
  });
  render();

  /* ---------- sample call ---------- */
  const au = $("[data-audio]");
  if (au) {
    const play = $("[data-play]"), icon = $("[data-icon]"), bar = $("[data-bar]"), box = $("[data-lines]"), rows = $$("li", box);
    const P = '<path d="M8 5v14l11-7z"/>', S = '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>';
    play.addEventListener("click", () => (au.paused ? au.play() : au.pause()));
    au.addEventListener("play", () => { icon.innerHTML = S; play.setAttribute("aria-label", "Pause sample call"); });
    au.addEventListener("pause", () => { icon.innerHTML = P; play.setAttribute("aria-label", "Play sample call"); });
    let last = -1;
    au.addEventListener("timeupdate", () => {
      const t = au.currentTime;
      bar.style.width = (au.duration ? (t / au.duration) * 100 : 0).toFixed(1) + "%";
      let on = -1; rows.forEach((r, i) => { if (t >= +r.dataset.t) on = i; });
      if (on === last) return;
      last = on; rows.forEach((r, i) => r.classList.toggle("on", i === on));
      if (on >= 0) box.scrollTo({ top: rows[on].offsetTop - box.offsetTop - 8, behavior: MOTION ? "smooth" : "auto" });
    });
    au.addEventListener("ended", () => { rows.forEach((r) => r.classList.remove("on")); bar.style.width = "0"; last = -1; });
  }

  /* ---------- paw trail: prints appear across the rug as you scroll ---------- */
  const trail = $("[data-trail]"), rug = $("[data-rug]");
  const N = 9;
  rug.innerHTML = Array.from({ length: N }, (_, i) => {
    const x = 4 + i * (90 / (N - 1)), y = i % 2 ? 22 : 74;
    return `<svg viewBox="0 0 100 92" style="left:${x}%;top:${y}px;transform:rotate(90deg)"><use href="#paw"/></svg>`;
  }).join("");
  const prints = $$("svg", rug);
  let tick = false;
  const upd = () => {
    tick = false;
    const r = trail.getBoundingClientRect();
    const p = MOTION ? Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight * 0.3))) : 1;
    const shown = Math.round(p * N);
    prints.forEach((s, i) => { s.style.opacity = i < shown ? 1 : 0; });
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener("resize", upd);
  upd();

  /* ---------- floating call button hides where it would cover a call button ---------- */
  const fab = $(".fab"), on = new Set();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? on.add(e.target) : on.delete(e.target)));
    fab.classList.toggle("hide", on.size > 0);
  });
  [$(".hero .cta"), $("#book"), $(".close"), $(".foot")].forEach((el) => io.observe(el));
})();
