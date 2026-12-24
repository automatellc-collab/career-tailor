// C.T. Services v2: pick a tag, stack a load in the trailer, text the ticket.
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PHONE = "+17065231710";
  const NS = "http://www.w3.org/2000/svg";
  // rough cubic-yard guesses per unit, labeled as guesses on the page
  const ITEMS = [
    { id: "couch", n: "Couch or chair", u: "each", yd: 1.5, c: "#7a5a3a" },
    { id: "mattress", n: "Mattress", u: "each", yd: 0.75, c: "#9b8f7a" },
    { id: "appliance", n: "Appliance", u: "fridge, washer", yd: 1, c: "#5f6b73" },
    { id: "bags", n: "Trash bags", u: "per 10", yd: 1, c: "#2f2f2f" },
    { id: "boxes", n: "Boxes", u: "per 10", yd: 1, c: "#b08a4e" },
    { id: "carpet", n: "Carpet", u: "per room", yd: 1, c: "#8c5f6b" },
    { id: "cabinets", n: "Kitchen cabinets", u: "a kitchen", yd: 3, c: "#a36a3c" },
    { id: "drywall", n: "Drywall or lumber", u: "per pickup load", yd: 2.5, c: "#cfc6b4" },
    { id: "shingles", n: "Roof shingles", u: "per 10 squares", yd: 3, c: "#454c52", heavy: true },
    { id: "brush", n: "Brush or limbs", u: "per pickup load", yd: 2.5, c: "#5b7a3a" }
  ];
  const count = Object.fromEntries(ITEMS.map((i) => [i.id, 0]));
  let chosen = null; // size the visitor picked on a tag, or null to let the load decide

  /* ---------- item list ---------- */
  const list = $("[data-items]");
  list.innerHTML = ITEMS.map((i) => `<li style="--c:${i.c}"><span class="i-n">${i.n}<small>${i.u}</small></span><span class="ctl"><button type="button" data-dec="${i.id}" aria-label="One less ${i.n.toLowerCase()}">−</button><output data-cnt="${i.id}">0</output><button type="button" data-inc="${i.id}" aria-label="One more ${i.n.toLowerCase()}">+</button></span></li>`).join("");
  list.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const id = b.dataset.inc || b.dataset.dec;
    count[id] = Math.max(0, Math.min(20, count[id] + (b.dataset.inc ? 1 : -1)));
    render();
  });

  /* ---------- tags ---------- */
  $$("[data-pick]").forEach((b) => b.addEventListener("click", () => {
    const s = +b.dataset.pick;
    chosen = chosen === s ? null : s;
    render();
  }));

  /* ---------- render ---------- */
  const stack = $("[data-stack]"), ydEl = $("[data-yd]"), capEl = $("[data-cap]"), msg = $("[data-msg]");
  const form = $("[data-form]"), preview = $("[data-preview]"), sms = $("[data-sms]");
  const TOP = 40, BOT = 226, H = BOT - TOP;
  const fmtDate = (d) => d ? new Date(d + "T12:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : "";
  const r1 = (n) => Math.round(n * 10) / 10;
  function render() {
    const used = ITEMS.filter((i) => count[i.id]);
    const total = used.reduce((s, i) => s + i.yd * count[i.id], 0);
    const size = chosen || (total > 14 ? 20 : 14);
    $$("[data-tag]").forEach((t) => {
      const on = chosen === +t.dataset.tag;
      t.classList.toggle("picked", on);
      $("[data-pick]", t).setAttribute("aria-pressed", on);
    });
    $$("[data-cnt]").forEach((o) => (o.textContent = count[o.dataset.cnt]));

    // stack layers from the floor up; space above the fill line shows overflow
    stack.innerHTML = "";
    let y = BOT;
    for (const i of used) {
      const h = (i.yd * count[i.id] / size) * H;
      y -= h;
      const r = document.createElementNS(NS, "rect");
      r.setAttribute("class", "layer"); r.setAttribute("x", 64); r.setAttribute("width", 512);
      r.setAttribute("y", y); r.setAttribute("height", h); r.setAttribute("fill", i.c);
      r.setAttribute("stroke", "#191714"); r.setAttribute("stroke-width", 1.5);
      stack.appendChild(r);
      if (h > 18) {
        const t = document.createElementNS(NS, "text");
        t.setAttribute("class", "lbl"); t.setAttribute("x", 80); t.setAttribute("y", y + h / 2 + 5);
        t.textContent = `${i.n} × ${count[i.id]}`;
        if (i.id === "drywall") t.setAttribute("fill", "#191714");
        stack.appendChild(t);
      }
    }
    if (y < TOP) {
      const o = document.createElementNS(NS, "rect");
      o.setAttribute("x", 64); o.setAttribute("width", 512); o.setAttribute("y", Math.max(0, y)); o.setAttribute("height", TOP - Math.max(0, y));
      o.setAttribute("fill", "rgba(211,38,31,.55)");
      stack.appendChild(o);
    }

    ydEl.textContent = r1(total); capEl.textContent = size;
    const heavy = used.some((i) => i.heavy);
    let m;
    if (!total) m = "Empty. Tap + on something to start.";
    else if (total > 20) m = "That's more than one 20 holds. Ask Jay about a swap or a second trip.";
    else if (total > size) m = `Over the line for the ${size}. Go with the 20.`;
    else if (total > size * 0.85) m = `About full. The ${size} works if you pack it tight.`;
    else m = `Fits in the ${size} with room to spare.`;
    if (heavy && total) m += " Shingles are heavy, so mention them when you book.";
    msg.textContent = m;
    msg.classList.toggle("over", total > size);

    // ticket
    const itemsTxt = used.map((i) => `${i.n.toLowerCase()} × ${count[i.id]}`).join(", ");
    $("[data-tk-size]").textContent = `${size} yard${chosen ? "" : " (suggested)"}`;
    $("[data-tk-items]").textContent = itemsTxt || "Nothing yet";
    $("[data-tk-yd]").textContent = `${r1(total)} yards, a rough guess`;
    const name = $("#p-name").value.trim(), where = $("#p-where").value.trim(), date = $("#p-date").value;
    const L = [`Hi Jay${name ? `, this is ${name}` : ""}! I'd like to rent the ${size}-yard dump trailer.`];
    if (itemsTxt) L.push(`Going in: ${itemsTxt}`);
    if (date) L.push(`Drop-off: ${fmtDate(date)}`);
    if (where) L.push(`Location: ${where}`);
    const text = L.join("\n");
    preview.textContent = text;
    sms.href = `sms:${PHONE}?&body=${encodeURIComponent(text)}`;
  }
  form.addEventListener("input", render);
  form.addEventListener("submit", (e) => e.preventDefault());

  /* copy fallback for computers that can't open a text app */
  const cp = $("[data-copy]");
  cp.addEventListener("click", async () => {
    const old = cp.dataset.label || (cp.dataset.label = cp.textContent);
    try { await navigator.clipboard.writeText(preview.textContent); cp.textContent = `Copied. Paste it into a text to ${cp.dataset.num}`; }
    catch { cp.textContent = `Couldn't copy. Text ${cp.dataset.num} instead`; }
    setTimeout(() => (cp.textContent = old), 3500);
  });
  render();

  /* ---------- floating call button ---------- */
  const fab = $(".fab"), on = new Set();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? on.add(e.target) : on.delete(e.target)));
    fab.classList.toggle("hide", on.size > 0);
  });
  [$(".strip"), $(".stub"), $(".foot")].forEach((el) => io.observe(el));
}
