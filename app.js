// Green Horizon: flat-rate job list, open-now status, area tabs, spirit-level scroll, floating call button.
{
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ---------- posted flat rates (from ghorizonservices.com) ---------- */
  const ITEMS = [
    { id: "tv1", t: "TV mount, 32–55 in", d: "On drywall. $90 for one, $60 each for 2 or more", price: (n) => (n === 1 ? 90 : 60 * n), unit: "TV" },
    { id: "tv2", t: "TV mount, 56–69 in", d: "On drywall. $90 per TV", price: (n) => 90 * n, unit: "TV" },
    { id: "tv3", t: "TV mount, 70–80 in", d: "On drywall. $120 per TV", price: (n) => 120 * n, unit: "TV" },
    { id: "tvd", t: "TV dismount", d: "$35 per TV", price: (n) => 35 * n, unit: "TV" },
    { id: "cab", t: "Cable covers", d: "Wire covers on the wall. $35 an hour, materials extra", price: (n) => 35 * n, unit: "hr" },
    { id: "dec", t: "Décor mounting", d: "Drapes, blinds, art, mirrors, shelves. $60/hr, 1.5 hr minimum", price: () => 90, hourly: true },
    { id: "fur", t: "Furniture assembly", d: "Indoor, outdoor, gym equipment. $60/hr, 1.5 hr minimum", price: () => 90, hourly: true },
    { id: "ele", t: "Minor electrical", d: "Fixtures, ceiling fans, new plugs. $60/hr, 1.5 hr minimum", price: () => 90, hourly: true },
    { id: "sec", t: "Smart home security", d: "Doorbells, cameras, smart locks. $60/hr, 1.5 hr minimum", price: () => 90, hourly: true },
    { id: "pnt", t: "Interior painting", d: "Rooms and accent walls. $60/hr, 2 hr minimum", price: () => 120, hourly: true }
  ];
  const qty = Object.fromEntries(ITEMS.map((i) => [i.id, 0]));
  const box = $("[data-items]"), list = $("[data-list]"), total = $("[data-total]"), sms = $("[data-sms]");
  box.innerHTML = ITEMS.map((i) => `
    <div class="item" data-id="${i.id}">
      <b>${esc(i.t)}</b>
      <div class="step" role="group" aria-label="${esc(i.t)}">
        <button type="button" data-d="-1" aria-label="Remove one">−</button>
        <output data-q aria-live="polite">0</output>
        <button type="button" data-d="1" aria-label="Add one">+</button>
      </div>
      <small>${esc(i.d)}</small>
    </div>`).join("");
  const money = (n) => "$" + n.toLocaleString("en-US");
  function render() {
    let sum = 0;
    const rows = [], lines = [];
    ITEMS.forEach((i) => {
      const n = qty[i.id], el = box.querySelector(`[data-id="${i.id}"]`);
      el.classList.toggle("on", n > 0);
      el.querySelector("[data-q]").textContent = n;
      if (!n) return;
      const p = i.hourly ? i.price() * n : i.price(n);
      sum += p;
      const label = i.hourly ? i.t : `${i.t} × ${n}${i.unit === "hr" ? " hr" : ""}`;
      rows.push(`<li><span>${esc(label)}</span><span>${money(p)}</span></li>`);
      lines.push(`- ${label}`);
    });
    list.innerHTML = rows.length ? rows.join("") : '<li class="t-empty">Add a task to start.</li>';
    total.textContent = money(sum);
    const msg = lines.length ? `Hi Green Horizon! I'd like a free estimate for:\n${lines.join("\n")}\n(Starting at about ${money(sum)} from your flat rates.)` : "Hi Green Horizon! I'd like a free estimate.";
    sms.href = `sms:+17708409060?&body=${encodeURIComponent(msg)}`;
  }
  box.addEventListener("click", (e) => {
    const b = e.target.closest("[data-d]");
    if (!b) return;
    const id = b.closest("[data-id]").dataset.id;
    const max = ITEMS.find((x) => x.id === id).hourly ? 1 : 9;
    qty[id] = Math.max(0, Math.min(max, qty[id] + +b.dataset.d));
    render();
  });
  $("[data-season]").addEventListener("click", () => {
    if (!qty.tv2) qty.tv2 = 1;
    if (!qty.cab) qty.cab = 1;
    render();
    $("#prices").scrollIntoView({ behavior: MOTION ? "smooth" : "auto" });
  });
  render();

  /* ---------- open now (Atlanta time; Mon–Sat 9–6 as listed on Google) ---------- */
  const openEl = $("[data-open]"), openT = $("[data-open-t]");
  function openNow() {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), h = +p.hour;
    const on = day > 0 && h >= 9 && h < 18;
    openEl.classList.toggle("on", on);
    openT.textContent = on ? "Open now · until 6 PM" : day === 6 && h >= 18 || day === 0 ? "Closed · opens Monday 9 AM" : h < 9 ? "Closed · opens today 9 AM" : "Closed · opens tomorrow 9 AM";
  }
  openNow(); setInterval(openNow, 60000);

  /* ---------- service areas (from their site) ---------- */
  const AREAS = {
    "North": ["Alpharetta", "Johns Creek", "Roswell", "Sandy Springs", "Dunwoody", "Milton", "Suwanee", "Duluth", "Norcross", "Peachtree Corners", "Buford", "Sugar Hill"],
    "South": ["College Park", "East Point", "Union City", "Fairburn", "Palmetto", "Riverdale", "Hapeville", "Forest Park", "Fayetteville", "Jonesboro", "Morrow", "Stockbridge"],
    "East": ["Decatur", "Stone Mountain", "Tucker", "Clarkston", "Avondale Estates", "Lithonia", "Conyers", "Snellville", "Loganville", "Covington", "Lilburn", "Chamblee"],
    "West": ["Marietta", "Smyrna", "Kennesaw", "Acworth", "Powder Springs", "Douglasville", "Lithia Springs", "Austell", "Hiram", "Villa Rica", "Dallas", "Mableton"]
  };
  const tabs = $("[data-tabs]"), towns = $("[data-towns]"), names = Object.keys(AREAS);
  tabs.innerHTML = names.map((n, i) => `<button type="button" role="tab" id="tab-${i}" aria-selected="${i === 0}" aria-controls="towns">${n} Atlanta</button>`).join("");
  towns.id = "towns";
  const show = (i) => {
    [...tabs.children].forEach((b, j) => b.setAttribute("aria-selected", String(i === j)));
    towns.setAttribute("aria-labelledby", `tab-${i}`);
    towns.innerHTML = AREAS[names[i]].map((t) => `<li>${esc(t)}</li>`).join("");
  };
  tabs.addEventListener("click", (e) => { const b = e.target.closest("[role=tab]"); if (b) show([...tabs.children].indexOf(b)); });
  tabs.addEventListener("keydown", (e) => {
    const i = [...tabs.children].indexOf(document.activeElement);
    if (i < 0 || !/Arrow(Left|Right)/.test(e.key)) return;
    const n = (i + (e.key === "ArrowRight" ? 1 : names.length - 1)) % names.length;
    tabs.children[n].focus(); show(n);
  });
  show(0);

  /* ---------- closing: the level's bubble settles in the middle as you scroll ---------- */
  const lv = $("[data-level]");
  let tick = false;
  const upd = () => {
    tick = false;
    const r = lv.getBoundingClientRect();
    const p = MOTION ? Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height * 0.9 + innerHeight * 0.25))) : 1;
    lv.style.setProperty("--p", p.toFixed(3));
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener("resize", upd);
  upd();

  /* ---------- floating call button hides near other call/book buttons ---------- */
  const fab = $(".fab"), on = new Set();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? on.add(e.target) : on.delete(e.target)));
    fab.classList.toggle("hide", on.size > 0);
  });
  [$(".hero .cta"), $(".t-act"), $(".card"), $(".close"), $(".foot")].forEach((el) => io.observe(el));
}
